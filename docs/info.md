# AI Model Providers & Rate Limits Reference

This document provides a summary of the available models, rate limits, and best "thinker" models for the three providers configured in this project's environment (`.env`).

---

## 1. GitHub Models (GitHub Marketplace)
GitHub Models provides free, rate-limited access to popular models for prototyping and experimentation.

### Rate Limit Tiers
Limits are determined by the model's tier (**Low** vs **High**) and your GitHub Copilot subscription type:

| Model Tier | Metric | Copilot Free / Pro | Copilot Business | Copilot Enterprise |
| :--- | :--- | :--- | :--- | :--- |
| **Low-Tier** | Requests per minute (RPM) | 15 | 15 | 20 |
| | Requests per day (RPD) | 150 | 300 | 450 |
| **High-Tier** | Requests per minute (RPM) | 10 | 10 | 15 |
| | Requests per day (RPD) | 50 | 100 | 150 |

* **Token Limits:** Typically restricted to **8,000 input tokens** and **4,000 output tokens** per request.
* **429 Errors:** Often trigger `UserByModelByDay` (daily limit) or short-term minute limits. Look for `retry-after` and `x-ratelimit-type` headers.

### Available Models
* **Best Thinker (Reasoning):** `o1-mini`, `o1-preview`
  * *Strengths:* Natively perform chain-of-thought logic before answering. Ideal for deep planning and code logic.
* **Best Generalist / Planner:** `gpt-4o`
  * *Strengths:* Excellent structured output (JSON schema/mode support) and general tool orchestration.
* **Other Models:** `gpt-4o-mini`, `Llama-3-8b`, `Llama-3-70b`, `Phi-3-mini`, `Cohere Command R+`.

---

## 2. Groq Cloud
Groq hosts open-weights models optimized for high-speed inference on LPU (Language Processing Unit) architecture.

### Rate Limits (Free Tier)
Limits are enforced at the organization level:
* **Requests per Minute (RPM):** **30 RPM** (baseline across most models)
* **Requests per Day (RPD):** **14,400 RPD**
* **Tokens per Minute (TPM):** Typically **30,000 TPM** (varies per model)
* **Scaling:** Upgrading to the Developer Tier (adding a credit card with zero minimum spend) increases limits by up to 10x and unlocks the Batch API.

### Available Models
* **Best Thinker (Reasoning):** `deepseek-r1-distill-llama-70b`, `qwen-qwq-32b`
  * *Strengths:* Natively outputs chain-of-thought deliberation inside `<think>` tags at blistering speeds.
* **Generalist Chat & Tool Calling:** `llama-3.3-70b-versatile`, `llama-3.1-8b-instant`, `gemma2-9b-it`, `mixtral-8x7b-32768`
* **Audio Transcription:** `whisper-large-v3`, `whisper-large-v3-turbo`

---

## 3. Mistral AI (La Plateforme)
Mistral AI offers developer access to their models with configurable reasoning capabilities.

### Rate Limits (Free Plan)
* **Requests per Second (RPS):** **1 RPS** (hard limit, equivalent to max 60 RPM if evenly distributed)
* **Tokens per Minute (TPM):** Dynamically enforced (typically 50k to 100k TPM)
* **Monthly Token Cap:** Subject to a monthly consumption limit on the free tier (visible in the Mistral console dashboard).

### Available Models
* **Best Thinker (Reasoning):** `mistral-large-latest` (when passing `reasoning_effort="high"`)
  * *Strengths:* Flagship multimodal model with integrated chain-of-thought capability. Passing `reasoning_effort="high"` prompts detailed logic formulation.
* **Fast Thinker / Coding:** `mistral-small-latest` (or `mistral-small-4`), `codestral-latest`
* **Other Models:** `pixtral-large-latest` (vision), `ministral-8b-latest`, `ministral-3b-latest`
