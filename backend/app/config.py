import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "SHE-SAFE Backend API"
    VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"
    
    SUPABASE_URL: str = os.getenv("SUPABASE_URL", "https://demo.supabase.co")
    SUPABASE_SERVICE_ROLE_KEY: str = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "demo-key")
    JWT_SECRET: str = os.getenv("JWT_SECRET", "shesafe-secret-key-change-in-prod")
    CORS_ORIGINS: str = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000,*")

    class Config:
        case_sensitive = True

settings = Settings()
