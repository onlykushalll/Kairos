"""
council.py — Council of Three Thinkers.

Activated on complex tasks only. Three independent models debate and harden the plan:

  Proposer  : GPT-4o (GitHub Models)          — proposes initial plan
  Critic 1  : DeepSeek R1 Distill 70B (Groq)  — chain-of-thought critique, native <think> tags
  Critic 2  : Mistral Large (Mistral AI)       — independent critique, different architecture
  Synthesis : GPT-4o                           — reads both critiques, hardens final plan

Research basis: "Improving Factuality and Reasoning in LLMs through Multiagent Debate"
Du et al., 2023 — multi-agent debate consistently outperforms single-model reasoning.

Simple tasks ("msg my mom") → skip council entirely, zero extra API calls.
Complex tasks (3+ steps, conditional logic, multi-service) → full deliberation.
"""

import json
import logging
import os
from typing import Optional
import httpx
from openai import OpenAI

from config import Config

logger = logging.getLogger(__name__)


# ─── Complexity Detection ─────────────────────────────────────────────────────

def needs_council(plan: dict, user_input: str) -> bool:
    """
    Decide if this task warrants council deliberation.
    Only active if enabled in config and contains complexity signals or explicit `/council` prefix.
    """
    from config import load_config
    try:
        cfg = load_config()
        if not getattr(cfg, "council_enabled", False):
            return False
    except Exception:
        return False

    # Check for explicit council trigger or complexity signals
    if user_input.strip().lower().startswith("/council"):
        return True
        
    steps = plan.get("steps", [])
    if len(steps) >= 3:
        # Check if there are complex multi-step tools or keywords
        keywords = ["reminder", "briefing", "search", "web", "email", "gmail"]
        if any(k in user_input.lower() for k in keywords):
            return True
    return False


# ─── Prompts ──────────────────────────────────────────────────────────────────

CRITIC_PROMPT = """You are a ruthless AI plan critic. You will be shown:
1. The list of available tools.
2. The user's request.
3. An execution plan another AI generated.

Find every flaw. Be specific and harsh. Do NOT validate the plan — break it.

Look for:
- Missing steps (using only the available tools)
- Wrong tool chosen from the available tools list
- Parameters that will be incorrect or empty
- Steps in wrong order
- Edge cases not handled
- Assumptions that may not hold

CRITICAL RULES:
- You must ONLY recommend using tools that exist in the provided "Available tools" list.
- Do NOT suggest using tools that are not in the list (e.g. do not suggest 'send_email' or 'validate_email' if they are not in the tools list).

Respond with ONLY valid JSON, no markdown:
{
  "flaws": ["specific flaw 1", "specific flaw 2"],
  "missing_steps": ["what step is missing and why, using available tools only"],
  "risky_assumptions": ["assumption that could fail"],
  "suggested_fixes": ["concrete fix 1 using available tools, or why a step is wrong"]
}"""


HARDENER_PROMPT = """You proposed an execution plan. Two independent expert critics have reviewed it.

Your job: produce a final hardened plan that addresses ALL valid critique points.
You will be given:
1. The list of available tools.
2. The user request.
3. Your original plan.
4. The critics' feedback.

Rules:
- Fix every real flaw identified.
- Add missing steps using ONLY available tools.
- Remove risky assumptions.
- If a critique is wrong, note it in reasoning and explain why.
- Every tool_name in the steps MUST exactly match a tool name from the available tools list. Never invent tool names.

Return ONLY valid JSON (no markdown):
{
  "type": "tool_use",
  "intent": "...",
  "reasoning": "what was fixed and why",
  "steps": [
    {
      "step_number": 1,
      "tool_name": "exact_tool_name_from_available_tools",
      "purpose": "what this achieves",
      "params_hint": {}
    }
  ]
}"""


# ─── Council ──────────────────────────────────────────────────────────────────

class Council:
    def __init__(self, config: Config):
        self.config = config
        
        # Track active chains for the three roles
        # Critic 1 (Syntax/Security Audit): gemini-3.5-flash -> qwen3.5-397b -> nemotron-3-super -> llama-3.3-70b
        self.critic1_chain = [
            "google/gemini-3.5-flash",
            "qwen/qwen3.5-397b-a17b",
            "nvidia/nemotron-3-super-120b-a12b",
            "llama-3.3-70b-versatile"
        ]
        
        # Critic 2 (Instruction Check): mistral-large-3 -> minimax-m3 -> gpt-oss-120b
        self.critic2_chain = [
            "mistralai/mistral-large-3-675b-instruct-2512",
            "minimaxai/minimax-m3",
            "openai/gpt-oss-120b"
        ]
        
        # The Proposer/Hardener: kimi-k2.6 -> deepseek-v4-pro -> gpt-oss-120b
        self.hardener_chain = [
            "moonshotai/kimi-k2.6",
            "deepseek-ai/deepseek-v4-pro",
            "openai/gpt-oss-120b"
        ]

    async def _query_role_async(self, role: str, system_prompt: str, user_content: str) -> Optional[dict]:
        """Asynchronously query a specific role from client_manager with DoH routing and JSON parsing."""
        from client_manager import client
        try:
            logger.info(f"[Council] Querying role '{role}' via client_manager...")
            resp = await client.chat.completions.create_async(
                role=role,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_content}
                ],
                temperature=0.3,
                max_tokens=1024,
                response_format={"type": "json_object"}
            )
            raw = resp.choices[0].message.content
            if "</think>" in raw:
                raw = raw.split("</think>")[-1].strip()
            return self._parse_json(raw, role)
        except Exception as e:
            logger.warning(f"[Council] Role {role} query failed: {e}")
            return None

    def deliberate(self, initial_plan: dict, user_input: str, available_tools: list[dict], personal_context: Optional[str] = None) -> dict:
        """
        Full council deliberation on a complex plan.
        Returns hardened plan, or original if council is unavailable.
        """
        logger.info("[Council] ⚖️ Convening council of three thinkers...")
        plan_json = json.dumps(initial_plan, indent=2)
        tools_json = json.dumps(available_tools, indent=2)
        critiques = []

        import asyncio

        # Critic 1 async runner
        async def run_critic1():
            system_prompt = CRITIC_PROMPT
            if personal_context:
                system_prompt += f"\n\nUser Personal Context:\n{personal_context}"
            user_content = f"Available tools:\n{tools_json}\n\nUser request: {user_input}\n\nPlan to critique:\n{plan_json}"
            res = await self._query_role_async("council_critic_1", system_prompt, user_content)
            if res:
                return {"source": "Critic-1", "critique": res}
            return None

        # Critic 2 async runner
        async def run_critic2():
            system_prompt = CRITIC_PROMPT
            if personal_context:
                system_prompt += f"\n\nUser Personal Context:\n{personal_context}"
            user_content = f"Available tools:\n{tools_json}\n\nUser request: {user_input}\n\nPlan to critique:\n{plan_json}"
            res = await self._query_role_async("council_critic_2", system_prompt, user_content)
            if res:
                return {"source": "Critic-2", "critique": res}
            return None

        async def get_both_critiques():
            return await asyncio.gather(run_critic1(), run_critic2())

        # Deliberate within active event loop
        try:
            loop = asyncio.get_running_loop()
        except RuntimeError:
            loop = None

        if loop and loop.is_running():
            future = asyncio.run_coroutine_threadsafe(get_both_critiques(), loop)
            try:
                c1_res, c2_res = future.result(timeout=60)
            except Exception as thread_err:
                logger.error(f"[Council] Deliberation thread failed: {thread_err}")
                c1_res, c2_res = None, None
        else:
            c1_res, c2_res = asyncio.run(get_both_critiques())

        if c1_res:
            critiques.append(c1_res)
            logger.info(f"[Council] Critic 1 succeeded: {c1_res['source']}")
        if c2_res:
            critiques.append(c2_res)
            logger.info(f"[Council] Critic 2 succeeded: {c2_res['source']}")

        if not critiques:
            logger.warning("[Council] No critics responded — returning original plan")
            return initial_plan

        # Synthesize final hardened plan
        hardened = self._harden_sync(initial_plan, critiques, user_input, tools_json, personal_context)
        logger.info("[Council] ✅ Plan hardened and ready")
        return hardened

    def _harden_sync(
        self,
        original_plan: dict,
        critiques: list[dict],
        user_input: str,
        tools_json: str,
        personal_context: Optional[str] = None,
    ) -> dict:
        """Proposer reads critiques and produces a hardened plan, calling hardener role."""
        system_prompt = HARDENER_PROMPT
        if personal_context:
            system_prompt += f"\n\nUser Personal Context:\n{personal_context}"
        
        user_content = (
            f"Available tools:\n{tools_json}\n\n"
            f"User request: {user_input}\n\n"
            f"Your original plan:\n{json.dumps(original_plan, indent=2)}\n\n"
            f"Critiques from {len(critiques)} reviewers:\n"
            f"{json.dumps(critiques, indent=2)}\n\n"
            f"Produce the hardened final plan."
        )

        import asyncio

        async def run_harden():
            res = await self._query_role_async("council_proposer", system_prompt, user_content)
            if res:
                return res
            return None

        try:
            loop = asyncio.get_running_loop()
        except RuntimeError:
            loop = None

        hardened = None
        if loop and loop.is_running():
            future = asyncio.run_coroutine_threadsafe(run_harden(), loop)
            try:
                hardened = future.result(timeout=45)
            except Exception as thread_err:
                logger.error(f"[Council] Hardener execution failed: {thread_err}")
        else:
            hardened = asyncio.run(run_harden())

        if hardened:
            return hardened

        logger.warning("[Council] Hardening failed completely. Returning original plan.")
        return original_plan

    @staticmethod
    def _parse_json(raw: str, source: str) -> Optional[dict]:
        """Strip markdown fences and parse JSON."""
        if not raw:
            return None
        raw_clean = raw.strip()
        if raw_clean.startswith("```"):
            lines = raw_clean.splitlines()
            if lines[0].startswith("```"):
                lines = lines[1:]
            if lines and lines[-1].strip() == "```":
                lines = lines[:-1]
            raw_clean = "\n".join(lines).strip()
        try:
            return json.loads(raw_clean, strict=False)
        except json.JSONDecodeError as e:
            logger.warning(f"[Council] {source} JSON parse failed: {e} | Raw: {raw[:200]}")
            return None
