# SHE-SAFE Machine Learning Module

Python machine learning pipeline for risk prediction, safety score indexing, and automated incident classification.

## Folder Structure
- `data/`: Synthetic training and test datasets.
- `models/`: Serialized model artifacts (`.joblib`).
- `src/preprocessing.py`: Dataset generation & feature scaling.
- `src/feature_engineering.py`: Transformer for location and time features.
- `src/train.py`: Model training script using `RandomForestClassifier`.
- `src/predict.py`: Model inference module with rule-based fallback.
- `src/safety_score.py`: 0-100 Safety Index scoring engine.

## Usage & Model Training (Windows PowerShell)

```powershell
cd ml
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python src/train.py
```
