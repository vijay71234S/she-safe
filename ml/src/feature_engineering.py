import pandas as pd
import numpy as np

def extract_safety_features(raw_data: dict) -> pd.DataFrame:
    """
    Transforms raw location & environmental inputs into formatted feature vectors for ML model inference.
    """
    incident_count = raw_data.get('incident_count', 5)
    recent_incidents = raw_data.get('recent_incidents', 1)
    lighting_score = raw_data.get('lighting_score', 7)
    crowd_score = raw_data.get('crowd_score', 6)
    police_distance_km = raw_data.get('police_distance_km', 1.0)
    time_hour = raw_data.get('time_hour', 20)

    features = pd.DataFrame([{
        'incident_count': incident_count,
        'recent_incidents': recent_incidents,
        'lighting_score': lighting_score,
        'crowd_score': crowd_score,
        'police_distance_km': police_distance_km,
        'time_hour': time_hour
    }])

    return features
