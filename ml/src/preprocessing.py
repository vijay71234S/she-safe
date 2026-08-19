import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler

def generate_synthetic_dataset(num_samples: int = 500) -> pd.DataFrame:
    """
    Generates a synthetic demo safety dataset for training initial ML models.
    Clearly marked as synthetic demo data for development purposes.
    """
    np.random.seed(42)
    
    incident_count = np.random.randint(0, 30, num_samples)
    recent_incidents = np.random.randint(0, 10, num_samples)
    lighting_score = np.random.randint(1, 11, num_samples) # 1-10
    crowd_score = np.random.randint(1, 11, num_samples) # 1-10
    police_distance_km = np.random.uniform(0.1, 5.0, num_samples)
    time_hour = np.random.randint(0, 24, num_samples)
    
    time_bonus = np.where((time_hour >= 6) & (time_hour <= 19), 10.0, -10.0)
    
    # Calculate synthetic target label: 0=High Risk, 1=Moderate Risk, 2=Low Risk
    risk_raw = (
        (lighting_score * 3.0) +
        (crowd_score * 2.0) -
        (incident_count * 1.5) -
        (recent_incidents * 2.5) -
        (police_distance_km * 4.0) +
        time_bonus
    )
    
    # Map to classes
    target = np.zeros(num_samples, dtype=int)
    target[risk_raw > 15] = 2  # Low Risk
    target[(risk_raw >= -10) & (risk_raw <= 15)] = 1  # Moderate Risk
    target[risk_raw < -10] = 0  # High Risk
    
    df = pd.DataFrame({
        'incident_count': incident_count,
        'recent_incidents': recent_incidents,
        'lighting_score': lighting_score,
        'crowd_score': crowd_score,
        'police_distance_km': police_distance_km,
        'time_hour': time_hour,
        'risk_label': target
    })
    
    return df

def preprocess_features(df: pd.DataFrame, scaler=None):
    feature_cols = ['incident_count', 'recent_incidents', 'lighting_score', 'crowd_score', 'police_distance_km', 'time_hour']
    X = df[feature_cols].copy()
    
    if scaler is None:
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
    else:
        X_scaled = scaler.transform(X)
        
    return X_scaled, scaler, feature_cols
