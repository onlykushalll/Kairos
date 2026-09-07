"""
client_manager.py
=================

KAIROS Unified Client Manager
-----------------------------

A production-ready, thread-safe, and async-compatible routing gateway for the
KAIROS assistant framework. It consolidates three responsibilities that were
previously scattered across thinker.py, actor.py, council.py, server.py,
pipeline.py, memory.py and doctor.py.
"""

from __future__ import annotations

import json
import logging
import os
import socket
import threading
import time
import urllib.request
import ssl
from contextlib import contextmanager
from dataclasses import dataclass, field
from typing import (
    Any,
    AsyncIterator,
    Awaitable,
    Callable,
    Dict,
    Generator,
    Iterator,
    List,
    Optional,
    Tuple,
    Union,
)

# --- OpenAI SDK (>=1.0) -----------------------------------------------------
try:
    import openai
    from openai import AsyncOpenAI, OpenAI
    from openai.types.chat import ChatCompletion, ChatCompletionChunk
except ImportError as exc:  # pragma: no cover
    raise ImportError(
        "client_manager requires the `openai` SDK (>=1.0). "
        "Install with: pip install openai"
    ) from exc

logger = logging.getLogger("kairos.client_manager")
if not logger.handlers:
    _h = logging.StreamHandler()
    _h.setFormatter(logging.Formatter(
        "%(asctime)s [%(levelname)s] %(name)s: %(message)s"
    ))
    logger.addHandler(_h)
    logger.setLevel(os.environ.get("KAIROS_LOG_LEVEL", "INFO").upper())


# ============================================================================
# Section 1 — Gemini DoH Resolver
# ============================================================================

class GeminiDoHResolver:
    """
    Resolve generativelanguage.googleapis.com via Google's public
    DNS-over-HTTPS endpoint and patch socket.getaddrinfo so that the
    real public IP is used for Gemini calls — bypassing any local
    /etc/hosts redirect to 127.0.0.1.
    """

    GEMINI_HOST = "generativelanguage.googleapis.com"
    DOH_URLS = (
        "https://dns.google/resolve?name=generativelanguage.googleapis.com&type=A",
        "https://cloudflare-dns.com/dns-query?name=generativelanguage.googleapis.com&type=A",
    )
    DOH_HEADERS = {
        "Accept": "application/dns-json",
        "User-Agent": "kairos/1.0",
    }
    FALLBACK_IP = "216.239.34.223"
    CACHE_TTL_SECONDS = 300  # 5 minutes
    DOH_TIMEOUT_SECONDS = 4.0

    def __init__(self, auto_install: bool = False) -> None:
        self._resolved_ip: Optional[str] = None
        self._last_resolution: float = 0.0
        self._lock = threading.RLock()
        self._original_getaddrinfo = socket.getaddrinfo
        self._active = False

        if auto_install:
            self.install_patch()

    def _fetch_ip_via_doh(self) -> Optional[str]:
        for url in self.DOH_URLS:
            ip = self._query_doh_endpoint(url)
            if ip:
                return ip
        return None

    def _query_doh_endpoint(self, url: str) -> Optional[str]:
        try:
            ctx = ssl._create_unverified_context()
            req = urllib.request.Request(url, headers=self.DOH_HEADERS)
            with urllib.request.urlopen(req, context=ctx, timeout=self.DOH_TIMEOUT_SECONDS) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            for answer in data.get("Answer", []):
                if answer.get("type") == 1:  # A record
                    ip = answer.get("data", "").strip()
                    if ip and self._is_valid_ipv4(ip):
                        return ip
        except Exception as exc:
            logger.warning("DoH lookup failed for %s: %s", url, exc)
        return None

    @staticmethod
    def _is_valid_ipv4(ip: str) -> bool:
        try:
            parts = ip.split(".")
            if len(parts) != 4:
                return False
            return all(0 <= int(p) <= 255 for p in parts)
        except (ValueError, AttributeError):
            return False

    def resolve(self, force_refresh: bool = False) -> str:
        now = time.time()
        with self._lock:
            if (
                not force_refresh
                and self._resolved_ip
                and now - self._last_resolution < self.CACHE_TTL_SECONDS
            ):
                return self._resolved_ip

            ip = self._fetch_ip_via_doh()
            if not ip:
                if self._resolved_ip:
                    logger.warning(
                        "DoH failed; reusing cached IP %s", self._resolved_ip
                    )
                    return self._resolved_ip
                ip = self.FALLBACK_IP
                logger.warning(
                    "DoH failed; using hardcoded fallback IP %s", ip
                )

            self._resolved_ip = ip
            self._last_resolution = now
            logger.info("Resolved %s -> %s", self.GEMINI_HOST, ip)
            return ip

    def install_patch(self) -> None:
        if self._active:
            return
        original = socket.getaddrinfo
        resolver = self
        gemini_host = self.GEMINI_HOST

        def patched_getaddrinfo(host, port, family=0, type=0, proto=0, flags=0):
            if host == gemini_host:
                ip = resolver.resolve()
                if port is None or port == "":
                    port_int = 443
                elif isinstance(port, int):
                    port_int = port
                else:
                    try:
                        port_int = int(port)
                    except (ValueError, TypeError):
                        port_int = 443
                return [
                    (socket.AF_INET, socket.SOCK_STREAM, 6, "", (ip, port_int)),
                ]
            return original(host, port, family, type, proto, flags)

        socket.getaddrinfo = patched_getaddrinfo
        self._original_getaddrinfo = original
        self._active = True
        logger.info("DoH socket patch installed for %s", gemini_host)

    def remove_patch(self) -> None:
        if not self._active:
            return
        socket.getaddrinfo = self._original_getaddrinfo
        self._active = False
        logger.info("DoH socket patch removed")

    @property
    def is_active(self) -> bool:
        return self._active

    @property
    def current_ip(self) -> Optional[str]:
        with self._lock:
            return self._resolved_ip

    @contextmanager
    def paused(self) -> Iterator[None]:
        was_active = self._active
        if was_active:
            self.remove_patch()
        try:
            yield
        finally:
            if was_active:
                self.install_patch()


# ============================================================================
# Section 2 — Thread-Safe Key Rotator
# ============================================================================

@dataclass
class KeyState:
    key: str
    last_used: float = 0.0
    cooldown_until: float = 0.0
    consecutive_429s: int = 0
    blacklisted: bool = False
    blacklist_reason: str = ""
    success_count: int = 0
    error_count: int = 0


class KeyRotator:
    """
    Thread-safe per-provider key pool with LRU rotation, backoff, and blacklisting.
    """

    INITIAL_COOLDOWN = 2.0
    MAX_COOLDOWN = 300.0
    BACKOFF_BASE = 2.0

    def __init__(self, keys: List[str]) -> None:
        self._lock = threading.RLock()
        self._states: Dict[str, KeyState] = {}

        seen = set()
        for k in keys:
            if not k:
                continue
            k = k.strip()
            if not k or k in seen:
                continue
            seen.add(k)
            self._states[k] = KeyState(key=k)

    def get_key(self, exclude: Optional[set] = None) -> Optional[str]:
        exclude = exclude or set()
        with self._lock:
            now = time.time()
            ready = [
                s for s in self._states.values()
                if not s.blacklisted
                and s.cooldown_until <= now
                and s.key not in exclude
            ]
            if ready:
                chosen = min(ready, key=lambda s: s.last_used)
            else:
                cooling = [
                    s for s in self._states.values()
                    if not s.blacklisted and s.key not in exclude
                ]
                if not cooling:
                    return None
                chosen = min(cooling, key=lambda s: s.cooldown_until)

            chosen.last_used = now
            return chosen.key

    def mark_429(self, key: str) -> None:
        with self._lock:
            s = self._states.get(key)
            if not s:
                return
            s.consecutive_429s += 1
            s.error_count += 1
            backoff = min(
                self.INITIAL_COOLDOWN * (self.BACKOFF_BASE ** (s.consecutive_429s - 1)),
                self.MAX_COOLDOWN,
            )
            s.cooldown_until = time.time() + backoff
            logger.warning(
                "Key %s*** 429 (streak=%d) — cooldown %.1fs",
                key[-4:], s.consecutive_429s, backoff,
            )

    def mark_401_403(self, key: str, status_code: int = 401) -> None:
        with self._lock:
            s = self._states.get(key)
            if not s:
                return
            s.blacklisted = True
            s.blacklist_reason = f"HTTP {status_code}"
            s.error_count += 1
            logger.error(
                "Key %s*** BLACKLISTED (%s)",
                key[-4:], s.blacklist_reason,
            )

    def mark_success(self, key: str) -> None:
        with self._lock:
            s = self._states.get(key)
            if not s:
                return
            s.consecutive_429s = 0
            s.cooldown_until = 0.0
            s.success_count += 1

    def stats(self) -> Dict[str, Any]:
        with self._lock:
            now = time.time()
            total = len(self._states)
            available = sum(
                1 for s in self._states.values()
                if not s.blacklisted and s.cooldown_until <= now
            )
            cooling = sum(
                1 for s in self._states.values()
                if not s.blacklisted and s.cooldown_until > now
            )
            blacklisted = sum(1 for s in self._states.values() if s.blacklisted)
            return {
                "total": total,
                "available": available,
                "cooling_down": cooling,
                "blacklisted": blacklisted,
                "successes": sum(s.success_count for s in self._states.values()),
                "errors": sum(s.error_count for s in self._states.values()),
            }

    def __len__(self) -> int:
        with self._lock:
            return len(self._states)

    def __repr__(self) -> str:
        s = self.stats()
        return (
            f"<KeyRotator total={s['total']} available={s['available']} "
            f"cooling={s['cooling_down']} blacklisted={s['blacklisted']}>"
        )


# ============================================================================
# Section 3 — KAIROS Router
# ============================================================================

class KAIROSRouter:
    """
    Resolves logical model names and KAIROS roles to ordered chains of providers.
    """

    PROVIDER_BASE_URLS: Dict[str, str] = {
        "cerebras":   "https://api.cerebras.ai/v1",
        "groq":       "https://api.groq.com/openai/v1",
        "nim":        "https://integrate.api.nvidia.com/v1",
        "openrouter": "https://openrouter.ai/api/v1",
        "gemini":     "https://generativelanguage.googleapis.com/v1beta/openai",
        "sambanova":  "https://api.sambanova.ai/v1",
        "mistral":    "https://api.mistral.ai/v1",
        "deepseek":   "https://api.deepseek.com/v1",
        "zai":        "https://open.bigmodel.cn/api/paas/v4",
    }

    PROVIDER_TIMEOUTS: Dict[str, float] = {
        "cerebras":   60.0,
        "groq":       60.0,
        "nim":        120.0,
        "openrouter": 120.0,
        "gemini":     120.0,
        "sambanova":  120.0,
        "mistral":    120.0,
        "deepseek":   120.0,
        "zai":        120.0,
    }

    PROVIDER_QUOTA_TIERS: Dict[str, int] = {
        "groq":       14000,
        "deepseek":    5000,
        "zai":         3000,
        "gemini":      1500,
        "nim":         1000,
        "mistral":      800,
        "openrouter":   500,
        "cerebras":       50,
        "sambanova":      20,
    }

    MODEL_CHAINS: Dict[str, List[Tuple[str, str]]] = {
        "openai/gpt-oss-120b": [
            ("cerebras",   "openai/gpt-oss-120b"),
            ("groq",       "openai/gpt-oss-120b"),
            ("openrouter", "openai/gpt-oss-120b"),
        ],
        "openai/gpt-oss-20b": [
            ("cerebras", "openai/gpt-oss-20b"),
            ("groq",     "openai/gpt-oss-20b"),
        ],
        "google/gemini-2.5-flash":        [("gemini", "gemini-2.5-flash")],
        "google/gemini-3.5-flash":        [("gemini", "gemini-3.5-flash")],
        "google/gemini-3.1-flash-lite":   [("gemini", "gemini-3.1-flash-lite")],
        "deepseek-ai/deepseek-v4-pro":             [("nim", "deepseek-ai/deepseek-v4-pro")],
        "deepseek-ai/deepseek-v4-flash":           [("nim", "deepseek-ai/deepseek-v4-flash")],
        "moonshotai/kimi-k2.6":                    [("nim", "moonshotai/kimi-k2.6")],
        "minimaxai/minimax-m3":                    [("nim", "minimaxai/minimax-m3")],
        "mistralai/mistral-large-3-675b-instruct-2512": [("nim", "mistralai/mistral-large-3-675b-instruct-2512")],
        "mistralai/ministral-14b-instruct-2512":   [("nim", "mistralai/ministral-14b-instruct-2512")],
        "qwen/qwen3.5-397b-a17b":                  [("nim", "qwen/qwen3.5-397b-a17b")],
        "nvidia/nemotron-3-super-120b-a12b":       [("nim", "nvidia/nemotron-3-super-120b-a12b")],
        "meta-llama/llama-3.3-70b-instruct": [
            ("groq",     "meta-llama/llama-3.3-70b-instruct"),
            ("cerebras", "meta-llama/llama-3.3-70b-instruct"),
        ],
        "llama-3.3-70b-versatile": [("groq", "llama-3.3-70b-versatile")],
        "llama-3.1-8b-instant":    [("groq", "llama-3.1-8b-instant")],
        "zai-glm-4.7": [
            ("cerebras", "zai-glm-4.7"),
            ("zai",      "glm-4.7"),
        ],
        # BTW Selectable Models
        "mistral-large-latest":         [("mistral", "mistral-large-latest")],
        "DeepSeek-V3.1":                [("deepseek", "deepseek-chat")],
        "poolside/laguna-xs.2":         [("openrouter", "poolside/laguna-xs.2")],
        "poolside/laguna-xs.2:free":    [("openrouter", "poolside/laguna-xs.2:free"), ("openrouter", "poolside/laguna-xs.2")],
        "poolside/laguna-m.1":          [("openrouter", "poolside/laguna-m.1")],
        "poolside/laguna-m.1:free":     [("openrouter", "poolside/laguna-m.1:free"), ("openrouter", "poolside/laguna-m.1")],
        "nvidia/nemotron-3-super-120b-a12b:free": [("openrouter", "nvidia/nemotron-3-super-120b-a12b:free"), ("nim", "nvidia/nemotron-3-super-120b-a12b")],
        "nvidia/nemotron-3-ultra-550b-a55b":       [("openrouter", "nvidia/nemotron-3-ultra-550b-a55b"), ("nim", "nvidia/nemotron-3-ultra-550b-a55b")],
    }

    ROLE_CHAINS: Dict[str, List[str]] = {
        "semantic_router": [
            "groq/openai/gpt-oss-120b",
            "groq/llama-3.3-70b-versatile",
            "groq/llama-3.1-8b-instant",
        ],
        "thinker": [
            "nim/deepseek-ai/deepseek-v4-pro",
            "nim/moonshotai/kimi-k2.6",
            "nim/minimaxai/minimax-m3",
            "nim/mistralai/mistral-large-3-675b-instruct-2512",
        ],
        "actor": [
            "nim/deepseek-ai/deepseek-v4-flash",
            "nim/mistralai/mistral-large-3-675b-instruct-2512",
            "gemini/google/gemini-3.1-flash-lite",
            "nim/mistralai/ministral-14b-instruct-2512",
        ],
        "memory_extraction": [
            "cerebras/openai/gpt-oss-120b",
            "cerebras/zai-glm-4.7",
            "groq/meta-llama/llama-3.3-70b-instruct",
        ],
        "council_critic_1": [
            "gemini/google/gemini-3.5-flash",
            "nim/qwen/qwen3.5-397b-a17b",
            "nim/nvidia/nemotron-3-super-120b-a12b",
            "groq/meta-llama/llama-3.3-70b-instruct",
        ],
        "council_critic_2": [
            "nim/mistralai/mistral-large-3-675b-instruct-2512",
            "nim/minimaxai/minimax-m3",
            "cerebras/openai/gpt-oss-120b",
        ],
        "council_proposer": [
            "nim/moonshotai/kimi-k2.6",
            "nim/deepseek-ai/deepseek-v4-pro",
            "cerebras/openai/gpt-oss-120b",
        ],
        "vision_copilot": [
            "gemini/google/gemini-3.1-flash-lite",
            "gemini/google/gemini-2.5-flash",
            "gemini/google/gemini-3.5-flash",
        ],
        "journal_auditor": [
            "gemini/google/gemini-3.5-flash",
            "gemini/google/gemini-2.5-flash",
            "cerebras/openai/gpt-oss-120b",
        ],
        "conversation_naming": [
            "groq/llama-3.3-70b-versatile",
            "groq/llama-3.1-8b-instant",
            "cerebras/openai/gpt-oss-120b",
        ],
        "morning_briefing": [
            "gemini/google/gemini-2.5-flash",
            "cerebras/openai/gpt-oss-120b",
        ],
        "health_ping": [
            "groq/llama-3.1-8b-instant",
            "cerebras/openai/gpt-oss-20b",
            "cerebras/openai/gpt-oss-120b",
        ],
    }

    ROLE_ALIASES: Dict[str, str] = {
        "role_1":  "semantic_router",
        "role_2":  "thinker",
        "role_3":  "actor",
        "role_4":  "memory_extraction",
        "role_5a": "council_critic_1",
        "role_5b": "council_critic_2",
        "role_5c": "council_proposer",
        "role_6":  "vision_copilot",
        "role_7":  "journal_auditor",
        "role_8":  "conversation_naming",
        "role_9":  "morning_briefing",
        "role_11": "health_ping",
        "thinker":        "thinker",
        "actor":          "actor",
        "memory":         "memory_extraction",
        "audn":           "memory_extraction",
        "naming":         "conversation_naming",
        "briefing":       "morning_briefing",
        "ping":           "health_ping",
        "vision":         "vision_copilot",
        "journal":        "journal_auditor",
        "semantic":       "semantic_router",
        "router":         "semantic_router",
        "critic_1":       "council_critic_1",
        "critic_2":       "council_critic_2",
        "proposer":       "council_proposer",
        "hardener":       "council_proposer",
    }

    @staticmethod
    def _parse_route(route_str: str) -> Tuple[str, str]:
        parts = route_str.split("/", 1)
        if len(parts) != 2:
            raise ValueError(f"Invalid route format (need '<provider>/<model>'): {route_str!r}")
        provider, rest = parts
        provider = provider.strip()
        rest = rest.strip()
        if provider == "gemini" and rest.startswith("google/"):
            rest = rest[len("google/"):]
        return provider, rest

    def resolve(
        self,
        model: Optional[str] = None,
        role: Optional[str] = None,
        sort_by_quota: bool = True,
    ) -> List[Tuple[str, str]]:
        if role:
            canonical = self.ROLE_ALIASES.get(role, role)
            routes = self.ROLE_CHAINS.get(canonical)
            if not routes:
                raise ValueError(
                    f"Unknown role: {role!r}. "
                    f"Known roles: {sorted(self.ROLE_CHAINS.keys())}"
                )
            return [self._parse_route(r) for r in routes]

        if model:
            chain = self.MODEL_CHAINS.get(model)
            if chain:
                return self._maybe_sort_by_quota(chain) if sort_by_quota else list(chain)
            try:
                provider, model_name = self._parse_route(model)
            except ValueError:
                raise ValueError(
                    f"Unknown model: {model!r}. "
                    f"Known models: {sorted(self.MODEL_CHAINS.keys())}"
                )
            if provider not in self.PROVIDER_BASE_URLS:
                raise ValueError(
                    f"Unknown model: {model!r} "
                    f"(unknown provider prefix {provider!r}). "
                    f"Known models: {sorted(self.MODEL_CHAINS.keys())}; "
                    f"known providers: {sorted(self.PROVIDER_BASE_URLS.keys())}"
                )
            return [(provider, model_name)]

        raise ValueError("Either `model` or `role` must be specified")

    def _maybe_sort_by_quota(
        self, chain: List[Tuple[str, str]]
    ) -> List[Tuple[str, str]]:
        return sorted(
            chain,
            key=lambda pair: self.PROVIDER_QUOTA_TIERS.get(pair[0], 0),
            reverse=True,
        )

    def base_url_for(self, provider: str) -> str:
        url = self.PROVIDER_BASE_URLS.get(provider)
        if not url:
            raise ValueError(f"Unknown provider: {provider!r}")
        return url

    def timeout_for(self, provider: str) -> float:
        return self.PROVIDER_TIMEOUTS.get(provider, 120.0)

    def known_roles(self) -> List[str]:
        return sorted(self.ROLE_CHAINS.keys())

    def known_models(self) -> List[str]:
        return sorted(self.MODEL_CHAINS.keys())


# ============================================================================
# Section 4 — Unified OpenAI-Compatible Client
# ============================================================================

class CircuitBreaker:
    """
    Per-provider circuit breaker to skip dead providers immediately.
    """

    def __init__(
        self,
        failure_threshold: int = 3,
        window_seconds: float = 60.0,
        cooldown_seconds: float = 30.0,
        max_cooldown: float = 600.0,
    ) -> None:
        self.failure_threshold = failure_threshold
        self.window_seconds = window_seconds
        self.cooldown_seconds = cooldown_seconds
        self.max_cooldown = max_cooldown

        self._lock = threading.RLock()
        self._failures: List[float] = []
        self._state: str = "closed"
        self._opened_at: float = 0.0
        self._current_cooldown: float = cooldown_seconds

    def is_open(self) -> bool:
        with self._lock:
            if self._state == "open":
                if time.time() - self._opened_at >= self._current_cooldown:
                    self._state = "half_open"
                    logger.info(
                        "CircuitBreaker transitioning open -> half_open "
                        "(probe allowed)"
                    )
                    return False
                return True
            return False

    def record_success(self) -> None:
        with self._lock:
            self._failures.clear()
            if self._state != "closed":
                logger.info("CircuitBreaker closing (probe succeeded)")
            self._state = "closed"
            self._current_cooldown = self.cooldown_seconds

    def record_failure(self) -> None:
        with self._lock:
            now = time.time()
            self._failures.append(now)
            cutoff = now - self.window_seconds
            self._failures = [t for t in self._failures if t >= cutoff]

            if self._state == "half_open":
                self._current_cooldown = min(
                    self._current_cooldown * 2, self.max_cooldown
                )
                self._state = "open"
                self._opened_at = now
                logger.warning(
                    "CircuitBreaker half_open -> open (probe failed, "
                    "cooldown=%.1fs)", self._current_cooldown,
                )
                return

            if len(self._failures) >= self.failure_threshold:
                self._state = "open"
                self._opened_at = now
                logger.warning(
                    "CircuitBreaker OPEN after %d failures in %.0fs window "
                    "(cooldown=%.1fs)",
                    len(self._failures), self.window_seconds,
                    self._current_cooldown,
                )

    @property
    def state(self) -> str:
        with self._lock:
            return self._state

    def reset(self) -> None:
        with self._lock:
            self._failures.clear()
            self._state = "closed"
            self._current_cooldown = self.cooldown_seconds
            self._opened_at = 0.0

    def stats(self) -> Dict[str, Any]:
        with self._lock:
            return {
                "state": self._state,
                "failures_in_window": len(self._failures),
                "failure_threshold": self.failure_threshold,
                "window_seconds": self.window_seconds,
                "current_cooldown": self._current_cooldown,
                "opened_at": self._opened_at,
            }


class AllProvidersExhausted(RuntimeError):
    def __init__(self, message: str, *, last_error: Optional[Exception] = None,
                 attempted: Optional[List[Dict[str, Any]]] = None) -> None:
        super().__init__(message)
        self.last_error = last_error
        self.attempted = attempted or []


class _ChatCompletions:
    def __init__(self, client_ref: "UnifiedClient") -> None:
        self._client = client_ref

    def create(
        self,
        model: Optional[str] = None,
        messages: Optional[list] = None,
        role: Optional[str] = None,
        stream: bool = False,
        tools: Optional[list] = None,
        tool_choice: Optional[str] = None,
        temperature: float = 0.7,
        **kwargs: Any,
    ) -> Union[ChatCompletion, Iterator[ChatCompletionChunk]]:
        return self._client._create_sync(
            model=model,
            messages=messages,
            role=role,
            stream=stream,
            tools=tools,
            tool_choice=tool_choice,
            temperature=temperature,
            **kwargs,
        )

    async def create_async(
        self,
        model: Optional[str] = None,
        messages: Optional[list] = None,
        role: Optional[str] = None,
        stream: bool = False,
        tools: Optional[list] = None,
        tool_choice: Optional[str] = None,
        temperature: float = 0.7,
        **kwargs: Any,
    ) -> Union[ChatCompletion, AsyncIterator[ChatCompletionChunk]]:
        return await self._client._create_async(
            model=model,
            messages=messages,
            role=role,
            stream=stream,
            tools=tools,
            tool_choice=tool_choice,
            temperature=temperature,
            **kwargs,
        )

    acreate = create_async


class _Chat:
    def __init__(self, client_ref: "UnifiedClient") -> None:
        self.completions = _ChatCompletions(client_ref)


class UnifiedClient:
    """
    Unified OpenAI-compatible gateway with DoH resolver, key rotation, and breaker failovers.
    """

    def __init__(self, install_doh_patch: bool = True) -> None:
        self._doh = GeminiDoHResolver(auto_install=install_doh_patch)
        self._router = KAIROSRouter()

        self._client_cache: Dict[Tuple[str, str, bool], Any] = {}
        self._client_cache_lock = threading.Lock()

        self._breakers: Dict[str, CircuitBreaker] = {
            p: CircuitBreaker() for p in self._router.PROVIDER_BASE_URLS
        }

        self.chat = _Chat(self)

        self._total_calls = 0
        self._total_successes = 0
        self._total_failovers = 0
        self._total_errors = 0
        self._per_provider_stats: Dict[str, Dict[str, int]] = {
            p: {"success": 0, "rate_limited": 0, "auth_error": 0,
                "conn_error": 0, "other_error": 0, "calls": 0}
            for p in self._router.PROVIDER_BASE_URLS
        }
        self._stats_lock = threading.Lock()

        # Build dynamic rotators using robust key loading loops
        self._rotators: Dict[str, KeyRotator] = {}
        self.reload_keys()

    def reload_keys(self) -> None:
        """Dynamically load and merge all keys from env exactly like doctor.py."""
        providers = ["cerebras", "groq", "nim", "openrouter", "gemini", "sambanova", "mistral", "deepseek", "zai"]
        for p in providers:
            keys = self._load_provider_keys_from_env(p)
            self._rotators[p] = KeyRotator(keys)

    def _load_provider_keys_from_env(self, provider: str) -> List[str]:
        keys = []
        if provider == "nim":
            nvidia_key = os.environ.get("NVIDIA_API_KEY", "").strip()
            if nvidia_key:
                keys.append(nvidia_key)
            nvidia_key_2 = os.environ.get("NVIDIA_API_KEY_2", "").strip()
            if nvidia_key_2:
                keys.append(nvidia_key_2)
            env_nvidia = os.environ.get("NVIDIA_KEYS", "").strip()
            if env_nvidia:
                for k in env_nvidia.split(","):
                    k = k.strip()
                    if k and k not in keys:
                        keys.append(k)
        elif provider == "gemini":
            g_key = os.environ.get("GEMINI_API_KEY", "").strip()
            if g_key:
                keys.append(g_key)
            env_gemini = os.environ.get("GEMINI_KEYS", "").strip()
            if env_gemini:
                for k in env_gemini.split(","):
                    k = k.strip()
                    if k and k not in keys:
                        keys.append(k)
            env_google = os.environ.get("GOOGLE_KEYS", "").strip()
            if env_google:
                for k in env_google.split(","):
                    k = k.strip()
                    if k and k not in keys:
                        keys.append(k)
        elif provider == "groq":
            env_groq = os.environ.get("GROQ_KEYS", "").strip()
            if env_groq:
                for k in env_groq.split(","):
                    k = k.strip()
                    if k and k not in keys:
                        keys.append(k)
            for g_var in ["GROQ_API_KEY", "GROQ_ROUTING_KEY", "GROQ_CHAT_KEY"]:
                val = os.environ.get(g_var, "").strip()
                if val and val not in keys:
                    keys.append(val)
        elif provider == "cerebras":
            c_key = os.environ.get("CEREBRAS_API_KEY", "").strip()
            if c_key:
                keys.append(c_key)
            env_cerebras = os.environ.get("CEREBRAS_KEYS", "").strip()
            if env_cerebras:
                for k in env_cerebras.split(","):
                    k = k.strip()
                    if k and k not in keys:
                        keys.append(k)
        elif provider == "sambanova":
            s_key = os.environ.get("SAMBANOVA_API_KEY", "").strip()
            if s_key:
                keys.append(s_key)
            env_samba = os.environ.get("SAMBANOVA_KEYS", "").strip()
            if env_samba:
                for k in env_samba.split(","):
                    k = k.strip()
                    if k and k not in keys:
                        keys.append(k)
        elif provider == "openrouter":
            or_key = os.environ.get("OPENROUTER_API_KEY", "").strip()
            if or_key:
                keys.append(or_key)
            env_or = os.environ.get("OPENROUTER_KEYS", "").strip()
            if env_or:
                for k in env_or.split(","):
                    k = k.strip()
                    if k and k not in keys:
                        keys.append(k)
        elif provider == "mistral":
            m_key = os.environ.get("MISTRAL_API_KEY", "").strip()
            if m_key:
                keys.append(m_key)
            env_mistral = os.environ.get("MISTRAL_KEYS", "").strip()
            if env_mistral:
                for k in env_mistral.split(","):
                    k = k.strip()
                    if k and k not in keys:
                        keys.append(k)
        elif provider == "deepseek":
            ds_key = os.environ.get("DEEPSEEK_API_KEY", "").strip()
            if ds_key:
                keys.append(ds_key)
            env_ds = os.environ.get("DEEPSEEK_KEYS", "").strip()
            if env_ds:
                for k in env_ds.split(","):
                    k = k.strip()
                    if k and k not in keys:
                        keys.append(k)
        elif provider == "zai":
            z_key = os.environ.get("ZAI_API_KEY", "").strip()
            if z_key:
                keys.append(z_key)
            env_zai = os.environ.get("ZAI_KEYS", "").strip()
            if env_zai:
                for k in env_zai.split(","):
                    k = k.strip()
                    if k and k not in keys:
                        keys.append(k)
        return keys

    @property
    def router(self) -> KAIROSRouter:
        return self._router

    @property
    def doh(self) -> GeminiDoHResolver:
        return self._doh

    @property
    def rotators(self) -> Dict[str, KeyRotator]:
        return self._rotators

    def _get_sdk_client(
        self,
        provider: str,
        api_key: str,
        async_mode: bool,
    ) -> Any:
        try:
            import asyncio
            loop = asyncio.get_running_loop()
        except RuntimeError:
            loop = None
        cache_key = (provider, api_key, async_mode, loop)
        with self._client_cache_lock:
            cached = self._client_cache.get(cache_key)
            if cached is not None:
                return cached

            base_url = self._router.base_url_for(provider)
            timeout = self._router.timeout_for(provider)
            if async_mode:
                sdk = AsyncOpenAI(
                    base_url=base_url,
                    api_key=api_key,
                    timeout=timeout,
                    max_retries=0,
                )
            else:
                sdk = OpenAI(
                    base_url=base_url,
                    api_key=api_key,
                    timeout=timeout,
                    max_retries=0,
                )
            self._client_cache[cache_key] = sdk
            return sdk

    def _bump_stat(self, attr: str, delta: int = 1) -> None:
        with self._stats_lock:
            setattr(self, attr, getattr(self, attr) + delta)

    def _bump_provider_stat(self, provider: str, key: str, delta: int = 1) -> None:
        with self._stats_lock:
            if provider in self._per_provider_stats:
                self._per_provider_stats[provider][key] += delta

    def _create_sync(
        self,
        model: Optional[str],
        messages: Optional[list],
        role: Optional[str],
        stream: bool,
        tools: Optional[list],
        tool_choice: Optional[str],
        temperature: float,
        **kwargs: Any,
    ) -> Union[ChatCompletion, Iterator[ChatCompletionChunk]]:
        chain = self._router.resolve(model=model, role=role)
        self._bump_stat("_total_calls")

        last_error: Optional[Exception] = None
        attempted: List[Dict[str, Any]] = []

        for provider, model_name in chain:
            breaker = self._breakers.get(provider)
            if breaker and breaker.is_open():
                logger.warning("CircuitBreaker is OPEN for provider %r — skipping", provider)
                attempted.append({
                    "provider": provider, "model": model_name,
                    "outcome": "circuit_breaker_open",
                })
                continue

            rotator = self._rotators.get(provider)
            if rotator is None or len(rotator) == 0:
                logger.warning(
                    "Provider %r has no keys configured — skipping", provider
                )
                attempted.append({
                    "provider": provider, "model": model_name,
                    "outcome": "no_keys",
                })
                continue

            tried_keys: set = set()
            while True:
                api_key = rotator.get_key(exclude=tried_keys)
                if api_key is None:
                    attempted.append({
                        "provider": provider, "model": model_name,
                        "outcome": "keys_exhausted",
                    })
                    break
                tried_keys.add(api_key)

                sdk = self._get_sdk_client(provider, api_key, async_mode=False)
                self._bump_provider_stat(provider, "calls")
                try:
                    api_kwargs = {
                        "model": model_name,
                        "messages": messages,
                        "stream": stream,
                        "temperature": temperature,
                    }
                    if tools is not None:
                        api_kwargs["tools"] = tools
                    if tool_choice is not None:
                        api_kwargs["tool_choice"] = tool_choice
                    api_kwargs.update(kwargs)

                    response = sdk.chat.completions.create(**api_kwargs)
                    rotator.mark_success(api_key)
                    if breaker:
                        breaker.record_success()
                    self._bump_stat("_total_successes")
                    self._bump_provider_stat(provider, "success")
                    logger.info(
                        "OK  provider=%s model=%s key=%s***",
                        provider, model_name, api_key[-4:],
                    )

                    if stream:
                        return self._wrap_stream_sync(
                            response, provider, api_key, model_name
                        )
                    return response

                except openai.RateLimitError as exc:
                    rotator.mark_429(api_key)
                    last_error = exc
                    attempted.append({
                        "provider": provider, "model": model_name,
                        "key": api_key[-4:], "outcome": "429",
                    })
                    self._bump_stat("_total_failovers")
                    self._bump_provider_stat(provider, "rate_limited")
                    continue

                except (openai.AuthenticationError, openai.PermissionDeniedError) as exc:
                    status = getattr(exc, "status_code", None) or 401
                    rotator.mark_401_403(api_key, status)
                    last_error = exc
                    attempted.append({
                        "provider": provider, "model": model_name,
                        "key": api_key[-4:], "outcome": f"auth_{status}",
                    })
                    self._bump_stat("_total_failovers")
                    self._bump_provider_stat(provider, "auth_error")
                    continue

                except (
                    openai.APIConnectionError,
                    openai.APITimeoutError,
                    openai.InternalServerError,
                ) as exc:
                    last_error = exc
                    attempted.append({
                        "provider": provider, "model": model_name,
                        "key": api_key[-4:], "outcome": "conn_err",
                    })
                    if breaker:
                        breaker.record_failure()
                    self._bump_stat("_total_failovers")
                    self._bump_provider_stat(provider, "conn_error")
                    break

                except openai.APIStatusError as exc:
                    last_error = exc
                    status = getattr(exc, "status_code", None)
                    attempted.append({
                        "provider": provider, "model": model_name,
                        "key": api_key[-4:], "outcome": f"http_{status}",
                    })
                    if breaker:
                        breaker.record_failure()
                    self._bump_stat("_total_failovers")
                    self._bump_provider_stat(provider, "other_error")
                    if status and 400 <= status < 500 and status not in (408, 429):
                        break
                    continue

        self._bump_stat("_total_errors")
        raise AllProvidersExhausted(
            f"All providers exhausted for model={model!r} role={role!r}; "
            f"attempted={attempted}",
            last_error=last_error,
            attempted=attempted,
        )

    def _wrap_stream_sync(
        self,
        stream: Iterator[ChatCompletionChunk],
        provider: str,
        api_key: str,
        model_name: str,
    ) -> Iterator[ChatCompletionChunk]:
        rotator = self._rotators[provider]
        try:
            for chunk in stream:
                yield chunk
            rotator.mark_success(api_key)
            self._bump_stat("_total_successes")
            self._bump_provider_stat(provider, "success")
        except openai.RateLimitError:
            rotator.mark_429(api_key)
            self._bump_stat("_total_errors")
            self._bump_provider_stat(provider, "rate_limited")
            raise
        except (openai.AuthenticationError, openai.PermissionDeniedError) as exc:
            status = getattr(exc, "status_code", None) or 401
            rotator.mark_401_403(api_key, status)
            self._bump_stat("_total_errors")
            self._bump_provider_stat(provider, "auth_error")
            raise
        except Exception:
            self._bump_stat("_total_errors")
            self._bump_provider_stat(provider, "other_error")
            raise

    async def _create_async(
        self,
        model: Optional[str],
        messages: Optional[list],
        role: Optional[str],
        stream: bool,
        tools: Optional[list],
        tool_choice: Optional[str],
        temperature: float,
        **kwargs: Any,
    ) -> Union[ChatCompletion, AsyncIterator[ChatCompletionChunk]]:
        chain = self._router.resolve(model=model, role=role)
        self._bump_stat("_total_calls")

        last_error: Optional[Exception] = None
        attempted: List[Dict[str, Any]] = []

        for provider, model_name in chain:
            breaker = self._breakers.get(provider)
            if breaker and breaker.is_open():
                logger.warning("CircuitBreaker is OPEN for provider %r — skipping", provider)
                attempted.append({
                    "provider": provider, "model": model_name,
                    "outcome": "circuit_breaker_open",
                })
                continue

            rotator = self._rotators.get(provider)
            if rotator is None or len(rotator) == 0:
                logger.warning(
                    "Provider %r has no keys configured — skipping", provider
                )
                attempted.append({
                    "provider": provider, "model": model_name,
                    "outcome": "no_keys",
                })
                continue

            tried_keys: set = set()
            while True:
                api_key = rotator.get_key(exclude=tried_keys)
                if api_key is None:
                    attempted.append({
                        "provider": provider, "model": model_name,
                        "outcome": "keys_exhausted",
                    })
                    break
                tried_keys.add(api_key)

                sdk = self._get_sdk_client(provider, api_key, async_mode=True)
                self._bump_provider_stat(provider, "calls")
                try:
                    api_kwargs = {
                        "model": model_name,
                        "messages": messages,
                        "stream": stream,
                        "temperature": temperature,
                    }
                    if tools is not None:
                        api_kwargs["tools"] = tools
                    if tool_choice is not None:
                        api_kwargs["tool_choice"] = tool_choice
                    api_kwargs.update(kwargs)

                    response = await sdk.chat.completions.create(**api_kwargs)
                    rotator.mark_success(api_key)
                    if breaker:
                        breaker.record_success()
                    self._bump_stat("_total_successes")
                    self._bump_provider_stat(provider, "success")
                    logger.info(
                        "OK  provider=%s model=%s key=%s*** (async)",
                        provider, model_name, api_key[-4:],
                    )

                    if stream:
                        return self._wrap_stream_async(
                            response, provider, api_key, model_name
                        )
                    return response

                except openai.RateLimitError as exc:
                    rotator.mark_429(api_key)
                    last_error = exc
                    attempted.append({
                        "provider": provider, "model": model_name,
                        "key": api_key[-4:], "outcome": "429",
                    })
                    self._bump_stat("_total_failovers")
                    self._bump_provider_stat(provider, "rate_limited")
                    continue

                except (openai.AuthenticationError, openai.PermissionDeniedError) as exc:
                    status = getattr(exc, "status_code", None) or 401
                    rotator.mark_401_403(api_key, status)
                    last_error = exc
                    attempted.append({
                        "provider": provider, "model": model_name,
                        "key": api_key[-4:], "outcome": f"auth_{status}",
                    })
                    self._bump_stat("_total_failovers")
                    self._bump_provider_stat(provider, "auth_error")
                    continue

                except (
                    openai.APIConnectionError,
                    openai.APITimeoutError,
                    openai.InternalServerError,
                ) as exc:
                    last_error = exc
                    attempted.append({
                        "provider": provider, "model": model_name,
                        "key": api_key[-4:], "outcome": "conn_err",
                    })
                    if breaker:
                        breaker.record_failure()
                    self._bump_stat("_total_failovers")
                    self._bump_provider_stat(provider, "conn_error")
                    break

                except openai.APIStatusError as exc:
                    last_error = exc
                    status = getattr(exc, "status_code", None)
                    attempted.append({
                        "provider": provider, "model": model_name,
                        "key": api_key[-4:], "outcome": f"http_{status}",
                    })
                    if breaker:
                        breaker.record_failure()
                    self._bump_stat("_total_failovers")
                    self._bump_provider_stat(provider, "other_error")
                    if status and 400 <= status < 500 and status not in (408, 429):
                        break
                    continue

        self._bump_stat("_total_errors")
        raise AllProvidersExhausted(
            f"All providers exhausted for model={model!r} role={role!r}; "
            f"attempted={attempted}",
            last_error=last_error,
            attempted=attempted,
        )

    async def _wrap_stream_async(
        self,
        stream: AsyncIterator[ChatCompletionChunk],
        provider: str,
        api_key: str,
        model_name: str,
    ) -> AsyncIterator[ChatCompletionChunk]:
        rotator = self._rotators[provider]
        try:
            async for chunk in stream:
                yield chunk
            rotator.mark_success(api_key)
            self._bump_stat("_total_successes")
            self._bump_provider_stat(provider, "success")
        except openai.RateLimitError:
            rotator.mark_429(api_key)
            self._bump_stat("_total_errors")
            self._bump_provider_stat(provider, "rate_limited")
            raise
        except (openai.AuthenticationError, openai.PermissionDeniedError) as exc:
            status = getattr(exc, "status_code", None) or 401
            rotator.mark_401_403(api_key, status)
            self._bump_stat("_total_errors")
            self._bump_provider_stat(provider, "auth_error")
            raise
        except Exception:
            self._bump_stat("_total_errors")
            self._bump_provider_stat(provider, "other_error")
            raise

    def diagnostics(self) -> Dict[str, Any]:
        return {
            "totals": {
                "calls": self._total_calls,
                "successes": self._total_successes,
                "failovers": self._total_failovers,
                "errors": self._total_errors,
            },
            "doh": {
                "active": self._doh.is_active,
                "current_ip": self._doh.current_ip,
                "gemini_host": self._doh.GEMINI_HOST,
            },
            "breakers": {
                p: b.stats() for p, b in self._breakers.items()
            },
            "providers": {
                p: {
                    "rotator": repr(rot),
                    "stats": rot.stats(),
                    "calls": self._per_provider_stats[p],
                }
                for p, rot in self._rotators.items()
            },
        }


# The module-level singleton instance
client = UnifiedClient(install_doh_patch=True)


def get_client() -> UnifiedClient:
    """Return the module-level singleton client."""
    return client


def reload_keys_from_env() -> None:
    """Reload and refresh rotators with latest env variables."""
    client.reload_keys()
    logger.info("Reloaded keys from environment for all providers")
