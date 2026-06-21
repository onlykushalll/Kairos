"""
config.py — All configuration. One place, no surprises.
"""

import os
from dataclasses import dataclass, field
from dotenv import load_dotenv

load_dotenv()


@dataclass
class Config:
    # NVIDIA NIM configuration (Primary Unified Backend)
    nvidia_api_key: str  = field(default_factory=lambda: os.environ.get("NVIDIA_API_KEY", ""))
    nvidia_api_key_2: str = field(default_factory=lambda: os.environ.get("NVIDIA_API_KEY_2", os.environ.get("NVIDIA_API_KEY", "")))
    nvidia_endpoint: str = "https://integrate.api.nvidia.com/v1"
    
    # Unified Model Choices
    thinker_model: str   = "deepseek-ai/deepseek-v4-pro"
    actor_model: str     = "deepseek-ai/deepseek-v4-flash"
    critic1_model: str   = "google/gemini-3.5-flash"
    critic2_model: str   = "mistralai/mistral-large-3-675b-instruct-2512"
    vision_model: str    = "google/gemini-3.1-flash-lite"
    vision_fallback_model: str = "google/gemini-2.5-flash"

    # Archived fallbacks (read as optional)
    # github_token: str    = field(default_factory=lambda: os.environ.get("GITHUB_TOKEN", ""))
    # github_endpoint: str = "https://models.inference.ai.azure.com"
    # github_model: str    = "gpt-4o"
    groq_api_key: str    = field(default_factory=lambda: os.environ.get("GROQ_API_KEY", ""))
    mistral_api_key: str = field(default_factory=lambda: os.environ.get("MISTRAL_API_KEY", ""))
    ollama_endpoint: str = "http://localhost:11434"
    ollama_model: str    = "llama-tool-v2"

    # External web search & scraping keys (Free tiers supported)
    tavily_api_key: str   = field(default_factory=lambda: os.environ.get("TAVILY_API_KEY", ""))
    serper_api_key: str   = field(default_factory=lambda: os.environ.get("SERPER_API_KEY", ""))
    firecrawl_api_key: str = field(default_factory=lambda: os.environ.get("FIRECRAWL_API_KEY", ""))
    jina_api_key: str     = field(default_factory=lambda: os.environ.get("JINA_API_KEY", ""))

    # Pipeline behaviour
    max_steps: int       = 10
    actor_timeout: int   = 30
    min_free_ram_mb: float = 2000.0
    thinker_timeout: int = 60
    history_limit: int   = 20
    council_enabled: bool = field(default_factory=lambda: os.environ.get("COUNCIL_ENABLED", "false").lower() == "true")

    def validate(self):
        if not self.nvidia_api_key:
            raise ValueError(
                "NVIDIA_API_KEY is not set. "
                "Add it to your .env file: NVIDIA_API_KEY=your_key_here"
            )
        return self


def load_config() -> Config:
    return Config().validate()
