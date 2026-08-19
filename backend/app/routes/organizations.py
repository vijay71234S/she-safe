from fastapi import APIRouter
from app.database import MOCK_ORGANIZATIONS

router = APIRouter(prefix="/organizations", tags=["Organizations"])

@router.get("/")
def get_organizations():
    return MOCK_ORGANIZATIONS

@router.post("/")
def register_organization(payload: dict):
    new_org = {
        "id": f"org-{len(MOCK_ORGANIZATIONS) + 1}",
        "name": payload.get("name", "New NGO Partner"),
        "description": payload.get("description", ""),
        "type": payload.get("type", "NGO"),
        "email": payload.get("email", ""),
        "verified": False
    }
    MOCK_ORGANIZATIONS.append(new_org)
    return {"status": "success", "organization": new_org}
