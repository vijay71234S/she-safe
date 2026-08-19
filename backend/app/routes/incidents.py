from fastapi import APIRouter
from app.schemas.schemas import IncidentCreate, IncidentResponse
from app.database import MOCK_INCIDENTS
import uuid
import datetime

router = APIRouter(prefix="/incidents", tags=["Incidents"])

@router.get("/")
def get_incidents():
    return MOCK_INCIDENTS

@router.post("/", response_model=IncidentResponse)
def submit_incident(payload: IncidentCreate):
    new_id = f"inc-{uuid.uuid4().hex[:6]}"
    now_str = datetime.datetime.utcnow().isoformat()
    
    incident = {
        "id": new_id,
        "category": payload.category,
        "description": payload.description,
        "latitude": payload.latitude,
        "longitude": payload.longitude,
        "status": "pending",
        "severity": payload.severity or "medium",
        "is_public": payload.is_public,
        "is_anonymous": payload.is_anonymous,
        "created_at": now_str
    }
    MOCK_INCIDENTS.append(incident)
    
    return IncidentResponse(
        id=new_id,
        category=payload.category,
        description=payload.description,
        latitude=payload.latitude,
        longitude=payload.longitude,
        status="pending",
        severity=payload.severity or "medium",
        created_at=now_str
    )

@router.get("/{incident_id}")
def get_incident(incident_id: str):
    for inc in MOCK_INCIDENTS:
        if inc["id"] == incident_id:
            return inc
    return MOCK_INCIDENTS[0]
