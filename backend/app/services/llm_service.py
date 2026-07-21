import os
import json
import logging
from typing import Dict, Any, Optional
from groq import Groq
from app.core.config import settings

logger = logging.getLogger(__name__)

class LLMService:
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or os.getenv("GROQ_API_KEY") or settings.GROQ_API_KEY
        self.client = None
        if self.api_key:
            try:
                self.client = Groq(api_key=self.api_key)
            except Exception as e:
                logger.warning(f"Failed to initialize Groq client: {e}")

    def call_llm(self, prompt: str, model: str = "gemma2-9b-it", response_json: bool = True) -> str:
        """Invokes Groq LLM model (`gemma2-9b-it` or `llama-3.3-70b-versatile`)."""
        if self.client:
            try:
                kwargs = {
                    "model": model,
                    "messages": [
                        {"role": "system", "content": "You are an expert Pharmaceutical Quality Assurance (QA) and QMS Regulatory Compliance AI Agent specialized in 21 CFR Part 211, EU GMP Chapter 8, and ICH Q9 Risk Management. Respond accurately."},
                        {"role": "user", "content": prompt}
                    ],
                    "temperature": 0.2,
                }
                if response_json:
                    kwargs["response_format"] = {"type": "json_object"}

                response = self.client.chat.completions.create(**kwargs)
                return response.choices[0].message.content
            except Exception as e:
                logger.error(f"Groq LLM call failed ({model}): {e}. Falling back to heuristic parsing.")
        
        return "" # Will trigger heuristic fallback in agent nodes

llm_service = LLMService()
