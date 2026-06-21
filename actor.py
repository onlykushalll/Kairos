"""
actor.py — The execution formatter.

Uses GLM 5.1 hosted on NVIDIA NIM to translate user intents into precise, structured JSON tool calls.
"""

import json
import logging
from typing import Optional
from openai import OpenAI

from config import Config

logger = logging.getLogger(__name__)


class Actor:
    def __init__(self, config: Config):
        self.model = config.actor_model
        self.config = config
        self.ollama_client = OpenAI(
            base_url=config.ollama_endpoint + "/v1",
            api_key="ollama",
            timeout=config.actor_timeout,
        )
        self.ollama_model = config.ollama_model

    def is_ollama_available(self) -> bool:
        """Check if local Ollama is running and has the model loaded."""
        try:
            import httpx
            resp = httpx.get(f"{self.config.ollama_endpoint}/api/tags", timeout=1.0)
            if resp.status_code == 200:
                models = [m["name"] for m in resp.json().get("models", [])]
                return any(self.ollama_model in m for m in models)
        except Exception:
            pass
        return False

    def is_available(self, force_recheck: bool = False) -> bool:
        """Actor is available if unified client manager has NIM keys loaded or local Ollama is online."""
        from client_manager import client
        nim_rotator = client.rotators.get("nim")
        has_nim_keys = nim_rotator and len(nim_rotator) > 0
        return has_nim_keys or self.is_ollama_available()

    def call(
        self,
        user_message: str,
        tools: list[dict],
        params_hint: Optional[dict] = None,
    ) -> Optional[dict]:
        """
        Query through unified client_manager with role 'actor' to format a structured tool call.
        """
        if not tools:
            logger.error("[Actor] No tools provided.")
            return None

        content = user_message
        if params_hint:
            hint_str = "\n".join(f"- {k}: {v}" for k, v in params_hint.items())
            content = (
                f"Overall Goal: {user_message}\n\n"
                f"CRITICAL: For this specific step, you must format the tool call using these parameters:\n"
                f"{hint_str}"
            )

        messages = [
            {
                "role": "system",
                "content": (
                    "You are a strict function calling formatter. Format the user request into a single precise JSON tool call matching the schema.\n"
                    "CRITICAL: You MUST select a tool name that is explicitly defined in the provided tools list. Do NOT use or invent any other tool name."
                )
            },
            {"role": "user", "content": content}
        ]

        from client_manager import client
        import json

        logger.info("[Actor] Attempting tool formatting using client_manager with role 'actor'")
        try:
            response = client.chat.completions.create(
                role="actor",
                messages=messages,
                tools=tools,
                tool_choice="auto",
                temperature=0.1,
            )
            
            choice = response.choices[0]
            tool_calls = getattr(choice.message, "tool_calls", None)
            if not tool_calls:
                text = choice.message.content or ""
                parsed = self._parse_json_fallback(text, tools)
                if parsed:
                    return parsed
                logger.warning(f"[Actor] No tool_calls found in response: {text[:200]}")
            else:
                tc = tool_calls[0]
                valid_names = {t.get("function", {}).get("name") for t in tools if t.get("type") == "function"}
                if tc.function.name not in valid_names:
                    logger.warning(f"[Actor] Hallucinated function name '{tc.function.name}' not in allowed list {valid_names}")
                    text = choice.message.content or ""
                    parsed = self._parse_json_fallback(text, tools)
                    if parsed:
                        return parsed
                else:
                    arguments = tc.function.arguments
                    if isinstance(arguments, str):
                        arguments = json.loads(arguments, strict=False)

                    logger.info(f"[Actor] formatted via client_manager: {tc.function.name} with args: {arguments}")
                    return {
                        "function": {
                            "name": tc.function.name,
                            "arguments": arguments
                        }
                    }
        except Exception as e:
            logger.error(f"[Actor] Failed calling unified client manager: {e}")

        # Fallback to local Ollama if everything in client_manager fails
        if self.is_ollama_available():
            logger.warning("[Actor] Unified client failed or exhausted. Routing to local Ollama fallback...")
            try:
                response = self.ollama_client.chat.completions.create(
                    model=self.ollama_model,
                    messages=messages,
                    tools=tools,
                    tool_choice="auto",
                    temperature=0.1,
                )
                choice = response.choices[0]
                tool_calls = getattr(choice.message, "tool_calls", None)
                if tool_calls:
                    tc = tool_calls[0]
                    arguments = tc.function.arguments
                    if isinstance(arguments, str):
                        arguments = json.loads(arguments, strict=False)
                    logger.info(f"[Actor] formatted via Ollama: {tc.function.name} with args: {arguments}")
                    return {
                        "function": {
                            "name": tc.function.name,
                            "arguments": arguments
                        }
                    }
                else:
                    text = choice.message.content or ""
                    parsed = self._parse_json_fallback(text, tools)
                    if parsed:
                        return parsed
            except Exception as ollama_err:
                logger.error(f"[Actor] Local Ollama fallback call failed: {ollama_err}")

        return None

    def _parse_json_fallback(self, text: str, tools: list[dict]) -> Optional[dict]:
        """Helper to parse JSON blocks when model responds with plain text."""
        try:
            valid_names = {t.get("function", {}).get("name") for t in tools if t.get("type") == "function"}
            if "```json" in text:
                text = text.split("```json")[1].split("```")[0].strip()
            elif "```" in text:
                text = text.split("```")[1].split("```")[0].strip()
            parsed = json.loads(text.strip(), strict=False)
            if "function" in parsed and parsed["function"].get("name") in valid_names:
                return parsed
            elif "name" in parsed and parsed["name"] in valid_names:
                return {"function": {"name": parsed["name"], "arguments": parsed.get("arguments", {})}}
        except Exception:
            pass
        return None
