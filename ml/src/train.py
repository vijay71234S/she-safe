import os
import joblib
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
from preprocessing import generate_synthetic_dataset, preprocess_features

def train_safety_model(save_path: str = "../models/safety_model.joblib"):
    print("Generating synthetic safety training dataset...")
    df = generate_synthetic_dataset(num_samples=1000)
    
    X_scaled, scaler, feature_cols = preprocess_features(df)
    y = df['risk_label']
    
    X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42)
    
    print("Training RandomForestClassifier...")
    clf = RandomForestClassifier(n_estimators=100, max_depth=8, random_state=42)
    clf.fit(X_train, y_train)
    
    y_pred = clf.predict(X_test)
    print("\nModel Evaluation Summary:")
    print(classification_report(y_test, y_pred, target_names=['High Risk', 'Moderate Risk', 'Low Risk']))
    
    os.makedirs(os.path.dirname(save_path), exist_ok=True)
    model_payload = {
        'model': clf,
        'scaler': scaler,
        'feature_cols': feature_cols
    }
    joblib.dump(model_payload, save_path)
    print(f"Successfully saved trained model pipeline to {save_path}")

if __name__ == "__main__":
    train_safety_model()
