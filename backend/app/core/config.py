import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "Pharma QMS AI Customer Complaint System"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api"
    
    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./pharma_qms.db")
    
    # Groq API Configuration
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")
    PRIMARY_MODEL: str = os.getenv("PRIMARY_MODEL", "gemma2-9b-it")
    VERSATILE_MODEL: str = os.getenv("VERSATILE_MODEL", "llama-3.3-70b-versatile")
    
    class Config:
        case_sensitive = True

settings = Settings()
