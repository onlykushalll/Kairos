"""
skills.py — Dynamic skill loader for KAIROS using Groq.

Uses a high-intelligence, high-speed model on Groq to classify the user query semantically
and determine which Layer 1 skills (system-automation, web-research) are active.
Falls back to safe mode (loading all skills) on API timeout or errors.
"""

import os
import json
import logging
import httpx
from openai import OpenAI

logger = logging.getLogger(__name__)

SKILLS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "skills")

# Layer 0 (Always Active)
LAYER_0_SKILLS = ["master-reasoning.md", "zero-refusal-cot.md", "brain-orchestrator.md", "memory-manager.md"]

# No Layer 2 Ambient Context loaded (removed)
LAYER_2_SKILLS = []

def get_active_skills_via_groq(user_query: str, config) -> list[str]:
    """Use Llama 3.3/3.1 on Groq to semantically classify the query."""
    active = list(LAYER_0_SKILLS)
    
    # Read classifier instructions
    classifier_path = os.path.join(SKILLS_DIR, "groq-classifier.md")
    classifier_prompt = ""
    if os.path.exists(classifier_path):
        try:
            with open(classifier_path, "r", encoding="utf-8") as f:
                classifier_prompt = f.read().strip()
        except Exception as e:
            logger.error(f"[Skills] Error reading groq-classifier.md: {e}")
            
    from client_manager import client
    groq_rotator = client.rotators.get("groq")
    if not classifier_prompt or (not groq_rotator or len(groq_rotator) == 0):
        logger.warning("[Skills] Groq keys missing or classifier prompt empty. Falling back to all skills.")
        return active + ["system-automation.md", "web-research.md"]

    try:
        logger.info("[Skills] Classifying query using client_manager with role 'semantic_router'")
        resp = client.chat.completions.create(
            role="semantic_router",
            messages=[
                {"role": "system", "content": classifier_prompt},
                {"role": "user", "content": f"User Request: {user_query}"}
            ],
            temperature=0.1,
            max_tokens=256,
            response_format={"type": "json_object"}
        )
        raw_output = resp.choices[0].message.content
        if not raw_output:
            raise RuntimeError("Groq models returned empty response")
            
        # Parse output JSON
        cleaned = raw_output.strip()
        # Strip markdown fences if the model output them anyway
        if cleaned.startswith("```"):
            lines = cleaned.splitlines()
            if lines[0].startswith("```"):
                lines = lines[1:]
            if lines and lines[-1].strip() == "```":
                lines = lines[:-1]
            cleaned = "\n".join(lines).strip()
            
        classification = json.loads(cleaned)
        logger.info(f"[Skills] Groq classification: {classification}")
        
        if classification.get("system-automation", False):
            active.append("system-automation.md")
        if classification.get("web-research", False):
            active.append("web-research.md")
            
    except Exception as e:
        logger.error(f"[Skills] Dynamic Groq classification failed: {e}. Falling back to safe mode (all skills enabled).")
        # Safe fallback: enable all Layer 1 skills so no capabilities are blocked
        active.append("system-automation.md")
        active.append("web-research.md")
        
    return active

def compile_active_skills(user_query: str, config) -> str:
    """Read and compile all dynamically matched skill prompts into a consolidated context block."""
    active_skills = get_active_skills_via_groq(user_query, config)
    compiled_parts = []
    
    for skill_file in active_skills:
        skill_path = os.path.join(SKILLS_DIR, skill_file)
        if os.path.exists(skill_path):
            try:
                with open(skill_path, "r", encoding="utf-8") as f:
                    content = f.read().strip()
                if content:
                    compiled_parts.append(f"=== SYSTEM SKILL: {os.path.splitext(skill_file)[0]} ===\n{content}")
            except Exception as e:
                logger.error(f"[Skills] Error reading skill file {skill_file}: {e}")
        else:
            logger.warning(f"[Skills] Skill file not found at path: {skill_path}")
            
    if compiled_parts:
        return "\n\n".join(compiled_parts)
    return ""
