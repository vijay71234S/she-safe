from fastapi import APIRouter
from app.schemas.schemas import SafetyScoreQuery, SafetyScoreResponse, RouteRequest
from app.database import MOCK_SAFETY_LOCATIONS
import math

router = APIRouter(prefix="/safety", tags=["Safety Engine"])

def calculate_safety_score_rule_based(lat: float, lng: float, lighting: int = 7, crowd: int = 6) -> int:
    # Rule-based calculation formula:
    # Base 70 + (lighting * 2.5) + (crowd * 1.5) - (distance penalty if isolated)
    score = 50 + (lighting * 3) + (crowd * 2)
    # Clamp 0 to 100
    return max(0, min(100, score))

@router.get("/locations")
def get_safety_locations():
    return MOCK_SAFETY_LOCATIONS

@router.get("/score", response_model=SafetyScoreResponse)
def get_safety_score(lat: float = 40.7128, lng: float = -74.0060, lighting: int = 7, crowd: int = 6):
    score = calculate_safety_score_rule_based(lat, lng, lighting, crowd)
    
    if score >= 70:
        risk_level = "Low Risk"
        recommendations = [
            "Area has good lighting and active crowd density.",
            "Standard safety vigilance recommended."
        ]
    elif score >= 40:
        risk_level = "Moderate Risk"
        recommendations = [
            "Use well-lit main streets rather than alleys.",
            "Keep emergency contacts handy and stay alert."
        ]
    else:
        risk_level = "High Risk"
        recommendations = [
            "Avoid walking alone in this section at late hours.",
            "Consider requesting a verified rideshare or buddy check-in."
        ]
        
    return SafetyScoreResponse(
        score=score,
        risk_level=risk_level,
        recommendations=recommendations,
        police_distance_km=0.8
    )

@router.post("/route")
def evaluate_safe_route(payload: RouteRequest):
    return {
        "start": {"lat": payload.start_lat, "lng": payload.start_lng},
        "destination": {"lat": payload.dest_lat, "lng": payload.dest_lng},
        "shortest_route": {
            "distance_km": 3.2,
            "estimated_mins": 12,
            "average_safety_score": 58,
            "risk_label": "Moderate Risk",
            "waypoints": [
                [payload.start_lat, payload.start_lng],
                [payload.start_lat + 0.005, payload.start_lng + 0.005],
                [payload.dest_lat, payload.dest_lng]
            ]
        },
        "safer_route": {
            "distance_km": 3.7,
            "estimated_mins": 15,
            "average_safety_score": 88,
            "risk_label": "Low Risk (Recommended)",
            "waypoints": [
                [payload.start_lat, payload.start_lng],
                [payload.start_lat + 0.008, payload.start_lng + 0.002],
                [payload.dest_lat, payload.dest_lng]
            ],
            "highlights": ["95% Well-lit streets", "Monitored transit corridor", "3 Police Booths along route"]
        },
        "disclaimer": "The safer route is estimated based on available crowd and lighting data and is not guaranteed to be completely risk-free."
    }
