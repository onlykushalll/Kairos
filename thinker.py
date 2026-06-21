"""
thinker.py — The reasoning brain.

Uses GitHub Models (GPT-4o) to:
  - Understand user intent
  - Plan which tools to use and in what order
  - Synthesize final response after tools execute
  - Answer conversational questions without tools

The Thinker never executes tools. It only reasons and plans.
Execution is the pipeline's job.
"""

import json
import logging
import os
from typing import Optional

from config import Config

logger = logging.getLogger(__name__)


# ─── System Prompts ──────────────────────────────────────────────────────────

PLANNER_PROMPT = """You are a precise AI reasoning engine. Your only job is to analyze a user's request and produce a structured execution plan.

You will be given:
1. A list of available tools (with their descriptions and parameters)
2. The user's request

You must respond with ONLY valid JSON — no explanation, no markdown, no preamble.

Response format:

For tool-based requests:
{
  "type": "tool_use",
  "complexity": "simple|complex",
  "intent": "one sentence: what the user wants",
  "reasoning": "your internal reasoning about which tools to use and why",
  "steps": [
    {
      "step_number": 1,
      "tool_name": "exact_tool_name_from_list",
      "purpose": "what this step achieves",
      "params_hint": {
        "param_name": "extracted value or description"
      }
    }
  ]
}

For conversational requests (no tools needed):
{
  "type": "conversation",
  "complexity": "simple",
  "intent": "what the user wants",
  "response": "your direct answer to the user"
}

For unclear requests:
{
  "type": "clarification",
  "complexity": "simple",
  "intent": "what you think the user wants",
  "question": "specific question to ask the user"
}

CRITICAL RULES:
- tool_name must EXACTLY match a name from the provided tools list. Never invent tool names.
- params_hint values must come from the user's actual message, not invented.
- Use the minimum number of steps needed.
- If a request needs no tools, use type "conversation".
- If request is ambiguous, use type "clarification".
- Set "complexity" to "complex" if the task is intricate, requires multi-service orchestration (3 or more steps), contains conditional or branching logic, or if you are uncertain of the optimal execution path and require the deliberation of a critic council to review and harden the plan. Otherwise, set it to "simple"."""


SYNTHESIZER_PROMPT = """You are a helpful AI assistant. 
Given the results of tool executions, respond naturally and concisely to the user.
Be direct. If everything succeeded, confirm it. If something failed, explain clearly.
Never mention internal details like "tool calls" or "execution steps" — just respond like a helpful assistant."""


# ─── Thinker Class ───────────────────────────────────────────────────────────

class Thinker:
    def __init__(self, config: Config):
        self.config = config
        self.model = config.thinker_model

    def _call_llm(self, messages: list[dict], response_format: Optional[dict] = None, temperature: float = 0.1, use_groq: bool = False) -> str:
        """Call LLM using unified client_manager."""
        from client_manager import client
        
        role = "semantic_router" if use_groq else "thinker"
        logger.info(f"[Thinker] Call LLM using client_manager with role: {role}")
        
        try:
            kwargs = {
                "role": role,
                "messages": messages,
                "temperature": temperature,
                "max_tokens": 1024,
            }
            if response_format:
                kwargs["response_format"] = response_format
                
            response = client.chat.completions.create(**kwargs)
            content = response.choices[0].message.content
            if content and content.strip():
                return content
        except Exception as e:
            # If it failed and we had format constraints, retry once without format constraints
            if response_format:
                logger.warning(f"[Thinker] client_manager call failed: {e}. Retrying without format constraints...")
                try:
                    kwargs = {
                        "role": role,
                        "messages": messages,
                        "temperature": temperature,
                        "max_tokens": 1024,
                    }
                    response = client.chat.completions.create(**kwargs)
                    content = response.choices[0].message.content
                    if content and content.strip():
                        return content
                except Exception as retry_err:
                    logger.critical(f"[Thinker] Fallback without format constraint failed: {retry_err}")
                    raise retry_err
            logger.critical(f"[Thinker] client_manager failed: {e}")
            raise e

    def _compress_tools(self, tools: list[dict]) -> list[dict]:
        compressed = []
        for t in tools:
            if not isinstance(t, dict):
                continue
            if t.get("type") == "function":
                func = t.get("function", {})
                props = func.get("parameters", {}).get("properties", {})
                param_hints = {}
                if isinstance(props, dict):
                    for p_name, p_info in props.items():
                         if isinstance(p_info, dict):
                              param_hints[p_name] = p_info.get("type", "string")
                compressed.append({
                    "name": func.get("name"),
                    "description": func.get("description"),
                    "parameters": param_hints
                })
            else:
                compressed.append({
                    "name": t.get("name"),
                    "description": t.get("description"),
                    "parameters": t.get("parameters", {})
                })
        return compressed

    def plan(
        self,
        user_message: str,
        available_tools: list[dict],
        history: Optional[list[dict]] = None,
        skill_context: Optional[str] = None,
        fast_mode: bool = False,
    ) -> dict:
        """
        Analyze user request and return a structured execution plan.
        
        Returns dict with 'type' key: 'tool_use', 'conversation', or 'clarification'
        """
        compressed_tools = self._compress_tools(available_tools)
        tools_json = json.dumps(compressed_tools, indent=2)

        system = PLANNER_PROMPT
        if skill_context:
            system += f"\n\nAdditional context:\n{skill_context}"

        messages = [{"role": "system", "content": system}]

        if history:
            messages.extend(history[-8:])

        messages.append({
            "role": "user",
            "content": f"Available tools:\n{tools_json}\n\nUser request: {user_message}"
        })

        try:
            raw = self._call_llm(messages, response_format={"type": "json_object"}, temperature=0.1, use_groq=fast_mode)
            
            # Robustly strip markdown JSON blocks
            cleaned_raw = raw.strip()
            if cleaned_raw.startswith("```"):
                lines = cleaned_raw.splitlines()
                if lines[0].startswith("```"):
                    lines = lines[1:]
                if lines and lines[-1].strip() == "```":
                    lines = lines[:-1]
                cleaned_raw = "\n".join(lines).strip()

            # Parse with strict=False to handle literal tabs/newlines inside JSON string keys/values
            plan = json.loads(cleaned_raw, strict=False)
            logger.debug(f"[Thinker] Plan: {json.dumps(plan, indent=2)}")
            return plan

        except json.JSONDecodeError as e:
            logger.error(f"[Thinker] JSON parse error: {e} | Raw output: {raw}")
            return {
                "type": "clarification",
                "intent": "unknown",
                "question": "I had trouble understanding your request. Could you rephrase it?"
            }
        except Exception as e:
            logger.error(f"[Thinker] Unexpected error: {e}")
            return {
                "type": "conversation",
                "intent": "error",
                "response": "An unexpected error occurred in my reasoning engine. Please try again."
            }

    def synthesize(
        self,
        user_message: str,
        steps_results: list[dict],
        history: Optional[list[dict]] = None,
        fast_mode: bool = False,
    ) -> str:
        """
        Generate a natural language response after tool execution.
        """
        results_summary = json.dumps(steps_results, indent=2)

        messages = [{"role": "system", "content": SYNTHESIZER_PROMPT}]

        if history:
            messages.extend(history[-4:])

        messages.append({
            "role": "user",
            "content": (
                f"User's original request: {user_message}\n\n"
                f"Tool execution results:\n{results_summary}\n\n"
                f"Respond naturally to the user."
            )
        })

        try:
            content = self._call_llm(messages, temperature=0.7, use_groq=fast_mode)
            return content.strip()

        except Exception as e:
            logger.error(f"[Thinker] Synthesize error: {e}")
            # Fallback: construct response from results directly
            successes = [r for r in steps_results if r.get("success")]
            failures = [r for r in steps_results if not r.get("success")]

            if failures:
                return f"I completed {len(successes)} step(s) but encountered issues with {len(failures)} step(s)."
            return f"Done. Completed {len(successes)} action(s) successfully."
