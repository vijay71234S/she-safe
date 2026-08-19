from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class EmergencyTriggerRequest(BaseModel):
    user_id: Optional[str] = None
    latitude: float
    longitude: float

class EmergencyTriggerResponse(BaseModel):
    event_id: str
    status: str
    message: str
    contacts_notified_count: int
    timestamp: str

class IncidentCreate(BaseModel):
    category: str
    description: str
    latitude: float
    longitude: float
    severity: Optional[str] = "medium"
    is_public: Optional[bool] = True
    is_anonymous: Optional[bool] = False
    evidence_url: Optional[str] = None

class IncidentResponse(BaseModel):
    id: str
    category: str
    description: str
    latitude: float
    longitude: float
    status: str
    severity: str
    created_at: str

class SafetyScoreQuery(BaseModel):
    latitude: float
    longitude: float
    time_of_day: Optional[int] = 20 # 0-23 hour
    lighting_score: Optional[int] = 7 # 1-10
    crowd_score: Optional[int] = 6 # 1-10

class SafetyScoreResponse(BaseModel):
    score: int
    risk_level: str # 'Low Risk', 'Moderate Risk', 'High Risk'
    recommendations: List[str]
    police_distance_km: float

class RouteRequest(BaseModel):
    start_lat: float
    start_lng: float
    dest_lat: float
    dest_lng: float

class AIClassifyRequest(BaseModel):
    description: str

class AIClassifyResponse(BaseModel):
    category: str
    severity: str
    confidence: float
    suggested_actions: List[str]

class AISafetyAssistantRequest(BaseModel):
    message: str

class AISafetyAssistantResponse(BaseModel):
    reply: str
    resources: List[str]
    disclaimer: str
