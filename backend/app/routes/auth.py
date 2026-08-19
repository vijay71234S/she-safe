from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import Optional
import datetime

router = APIRouter(prefix="/auth", tags=["Auth"])

class RegisterPayload(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    password: str
    emergency_contact_name: Optional[str] = None
    emergency_contact_phone: Optional[str] = None

class LoginPayload(BaseModel):
    email: str
    password: str

@router.post("/register")
def register_user(payload: RegisterPayload):
    # Simulated auth register endpoint (or Supabase wrapper)
    return {
        "status": "success",
        "message": "User registered successfully",
        "user": {
            "id": "demo-user-123",
            "name": payload.name,
            "email": payload.email,
            "role": "user"
        },
        "token": "demo-jwt-token-shesafe-2026"
    }

@router.post("/login")
def login_user(payload: LoginPayload):
    # Admin quick test account check
    role = "user"
    if "admin" in payload.email.lower():
        role = "admin"
    elif "ngo" in payload.email.lower() or "org" in payload.email.lower():
        role = "organization"

    return {
        "status": "success",
        "user": {
            "id": "demo-user-123",
            "name": "Elena Rostova" if role == "user" else "Admin User",
            "email": payload.email,
            "role": role
        },
        "token": f"demo-jwt-token-{role}-2026"
    }
