from fastapi import APIRouter
from app.database import MOCK_JOBS, MOCK_COURSES

router = APIRouter(tags=["Empowerment Hub"])

@router.get("/jobs")
def get_jobs():
    return MOCK_JOBS

@router.post("/jobs")
def create_job(payload: dict):
    return {"status": "success", "message": "Job created", "job": payload}

@router.get("/courses")
def get_courses():
    return MOCK_COURSES

@router.post("/courses")
def create_course(payload: dict):
    return {"status": "success", "message": "Course created", "course": payload}
