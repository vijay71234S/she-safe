def compute_safety_score(
    incident_count: int,
    recent_incidents: int,
    lighting_score: int,
    crowd_score: int,
    police_distance_km: float,
    time_hour: int
) -> dict:
    """
    Computes a 0 to 100 Safety Index score based on environmental factors.
    0 - 39: High Risk
    40 - 69: Moderate Risk
    70 - 100: Low Risk
    """
    base_score = 70
    
    # Lighting bonus/penalty (1 to 10)
    lighting_impact = (lighting_score - 5) * 4.0
    
    # Crowd bonus/penalty (1 to 10)
    crowd_impact = (crowd_score - 5) * 3.0
    
    # Incident penalties
    incident_penalty = (incident_count * 1.5) + (recent_incidents * 3.0)
    
    # Distance penalty
    distance_penalty = police_distance_km * 4.0
    
    # Time factor
    time_penalty = 12.0 if (22 <= time_hour or time_hour <= 5) else 0.0
    
    raw_score = base_score + lighting_impact + crowd_impact - incident_penalty - distance_penalty - time_penalty
    final_score = int(max(0, min(100, round(raw_score))))
    
    if final_score >= 70:
        level = "Low Risk"
    elif final_score >= 40:
        level = "Moderate Risk"
    else:
        level = "High Risk"
        
    return {
        "score": final_score,
        "level": level,
        "factors": {
            "lighting_impact": lighting_impact,
            "crowd_impact": crowd_impact,
            "incident_penalty": incident_penalty,
            "distance_penalty": distance_penalty,
            "time_penalty": time_penalty
        }
    }
