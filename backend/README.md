# SHE-SAFE Backend API

FastAPI Python backend powering the SHE-SAFE Women Safety & Empowerment Platform.

## Features
- **SOS Emergency API**: Live location emergency broadcasts and state management.
- **AI Safety Engine**: Rule-based & ML-ready incident classifier (`/api/ai/classify-incident`) and natural language AI safety assistant (`/api/ai/safety-assistant`).
- **Safety Score Calculator**: Multi-variable safety index engine and safe route generator.
- **Incident & Empowerment Endpoints**: REST endpoints for community reports, jobs, courses, legal aid, and NGO directory.

## Installation & Running Locally (Windows PowerShell)

```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Access Interactive API Documentation at: `http://localhost:8000/docs`
