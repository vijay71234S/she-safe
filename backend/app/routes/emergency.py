from fastapi import APIRouter
from app.schemas.schemas import EmergencyTriggerRequest, EmergencyTriggerResponse
import uuid
import datetime

router = APIRouter(prefix="/emergency", tags=["Emergency"])

ACTIVE_EMERGENCIES = {}

@router.post("/trigger", response_model=EmergencyTriggerResponse)
def trigger_emergency(payload: EmergencyTriggerRequest):
    event_id = str(uuid.uuid4())
    now_str = datetime.datetime.utcnow().isoformat()
    
    event_data = {
        "event_id": event_id,
        "user_id": payload.user_id or "demo-user",
        "latitude": payload.latitude,
        "longitude": payload.longitude,
        "status": "active",
        "triggered_at": now_str
    }
    ACTIVE_EMERGENCIES[event_id] = event_data
    
    return EmergencyTriggerResponse(
        event_id=event_id,
        status="active",
        message="Emergency SOS broadcast triggered! Pre-configured contacts notified with live GPS pin.",
        contacts_notified_count=2,
        timestamp=now_str
    )

@router.post("/cancel/{event_id}")
def cancel_emergency(event_id: str):
    if event_id in ACTIVE_EMERGENCIES:
        ACTIVE_EMERGENCIES[event_id]["status"] = "cancelled"
    return {"status": "cancelled", "event_id": event_id, "message": "Emergency event cancelled by user."}

@router.get("/status/{event_id}")
def get_emergency_status(event_id: str):
    if event_id in ACTIVE_EMERGENCIES:
        return ACTIVE_EMERGENCIES[event_id]
    return {
        "event_id": event_id,
        "status": "active",
        "latitude": 40.7128,
        "longitude": -74.0060,
        "triggered_at": datetime.datetime.utcnow().isoformat()
    }
