from fastapi import APIRouter
from app.schemas.schemas import (
    AIClassifyRequest, AIClassifyResponse,
    AISafetyAssistantRequest, AISafetyAssistantResponse
)

router = APIRouter(prefix="/ai", tags=["AI Safety Engine"])

@router.post("/classify-incident", response_model=AIClassifyResponse)
def classify_incident(payload: AIClassifyRequest):
    desc = payload.description.lower()
    
    # Rule-based / Modular keyword classifier baseline
    if any(w in desc for w in ["storing", "following", "shadow", "behind me", "stalk"]):
        category = "stalking"
        severity = "high"
        confidence = 0.89
    elif any(w in desc for w in ["yelling", "catcall", "shouting", "harass", "uncomfortable"]):
        category = "harassment"
        severity = "medium"
        confidence = 0.85
    elif any(w in desc for w in ["light", "dark", "alley", "isolated", "deserted", "broken"]):
        category = "unsafe_area"
        severity = "medium"
        confidence = 0.92
    elif any(w in desc for w in ["online", "hacked", "message", "threat", "photo", "social media"]):
        category = "cybercrime"
        severity = "medium"
        confidence = 0.88
    elif any(w in desc for w in ["partner", "home", "domestic", "hit", "abuse"]):
        category = "domestic_violence"
        severity = "high"
        confidence = 0.95
    else:
        category = "other"
        severity = "low"
        confidence = 0.70

    suggested_actions = [
        "Flag report for verified safety map update",
        "Offer immediate access to emergency contact broadcast",
        "Provide relevant legal support resources for " + category
    ]

    return AIClassifyResponse(
        category=category,
        severity=severity,
        confidence=confidence,
        suggested_actions=suggested_actions
    )

@router.post("/safety-assistant", response_model=AISafetyAssistantResponse)
def safety_assistant(payload: AISafetyAssistantRequest):
    query = payload.message.lower()
    
    if "alone" in query or "travelling" in query or "walk" in query:
        reply = (
            "When traveling alone:\n"
            "1. Share your live location with trusted contacts.\n"
            "2. Keep your head up, stay alert, and avoid wearing noise-canceling headphones in unlit areas.\n"
            "3. Walk along main, well-lit roads with active businesses open."
        )
        resources = ["Live Location Sharing", "Safe Route Planner", "Self-Defense Awareness Tips"]
    elif "follow" in query or "stalking" in query or "behind" in query:
        reply = (
            "If you suspect someone is following you:\n"
            "1. Cross the street or enter an open store, cafe, or crowded venue immediately.\n"
            "2. Do NOT go directly to your home.\n"
            "3. Call a trusted contact or tap the SHE-SAFE Emergency SOS button."
        )
        resources = ["Emergency SOS Broadcast", "Police Helpline (911/112)", "Legal Stalking Protection Guide"]
    elif "cyber" in query or "online" in query or "hacked" in query:
        reply = (
            "For cyber harassment or online threats:\n"
            "1. Take screenshots of all messages, timestamps, and usernames as evidence.\n"
            "2. Block offender accounts and update passwords with 2-Factor Authentication.\n"
            "3. File an anonymous report on SHE-SAFE Cybercrime portal."
        )
        resources = ["Cybercrime Legal Rights", "Digital Privacy Guide", "NGO Cyber Support"]
    else:
        reply = (
            "SHE-SAFE AI Assistant is here to help you navigate personal safety, legal rights, emergency assistance, and empowerment resources.\n"
            "How can I support your safety today?"
        )
        resources = ["Emergency Helpline", "Legal Resource Center", "Community Support"]

    disclaimer = (
        "SHE-SAFE AI Assistant provides general guidance for awareness and does not replace emergency dispatchers (911/112), licensed legal professionals, or medical experts."
    )

    return AISafetyAssistantResponse(
        reply=reply,
        resources=resources,
        disclaimer=disclaimer
    )
