from fastapi import APIRouter, Header, Depends
from typing import Optional
from app.core.config import settings
from app.services.llm_service import LLMService

router = APIRouter(prefix="/health", tags=["Health & API Key"])

@router.get("/")
def health_check():
    return {
        "status": "online",
        "system": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "groq_configured": bool(settings.GROQ_API_KEY)
    }

@router.post("/validate-groq-key")
def validate_groq_key(x_groq_api_key: Optional[str] = Header(None)):
    if not x_groq_api_key:
        return {"valid": False, "message": "No Groq API Key provided in X-Groq-Api-Key header."}
    
    service = LLMService(api_key=x_groq_api_key)
    res = service.call_llm("Respond with JSON: {\"status\": \"ok\"}", model="gemma2-9b-it")
    if res:
        return {"valid": True, "message": "Groq API Key validated successfully using gemma2-9b-it model!"}
    else:
        return {"valid": False, "message": "Invalid API Key or Groq service error."}
