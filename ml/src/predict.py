import os
import joblib
import numpy as np
from feature_engineering import extract_safety_features

def predict_safety_risk(input_data: dict, model_path: str = "../models/safety_model.joblib") -> dict:
    features_df = extract_safety_features(input_data)
    
    if os.path.exists(model_path):
        payload = joblib.load(model_path)
        clf = payload['model']
        scaler = payload['scaler']
        
        X_scaled = scaler.transform(features_df)
        pred_class = clf.predict(X_scaled)[0]
        probs = clf.predict_proba(X_scaled)[0]
        
        class_map = {0: 'High Risk', 1: 'Moderate Risk', 2: 'Low Risk'}
        confidence = float(np.max(probs))
        
        return {
            'predicted_risk_level': class_map.get(pred_class, 'Moderate Risk'),
            'confidence': round(confidence, 2),
            'source': 'Trained RandomForest ML Model'
        }
    else:
        # Fallback rule-based predictor if model artifact is not yet trained
        lighting = input_data.get('lighting_score', 7)
        crowd = input_data.get('crowd_score', 6)
        incidents = input_data.get('incident_count', 5)
        
        score = 50 + (lighting * 3) + (crowd * 2) - (incidents * 2)
        if score >= 70:
            risk = 'Low Risk'
        elif score >= 40:
            risk = 'Moderate Risk'
        else:
            risk = 'High Risk'
            
        return {
            'predicted_risk_level': risk,
            'confidence': 0.85,
            'source': 'Rule-Based Fallback Engine'
        }

if __name__ == "__main__":
    sample_input = {
        'incident_count': 12,
        'recent_incidents': 4,
        'lighting_score': 3,
        'crowd_score': 2,
        'police_distance_km': 2.8,
        'time_hour': 23
    }
    result = predict_safety_risk(sample_input)
    print("Inference Result:", result)
