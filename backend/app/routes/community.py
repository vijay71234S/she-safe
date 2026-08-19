from fastapi import APIRouter
from app.database import MOCK_COMMUNITY_POSTS
import uuid
import datetime

router = APIRouter(prefix="/community", tags=["Community Forum"])

@router.get("/posts")
def get_posts():
    return MOCK_COMMUNITY_POSTS

@router.post("/posts")
def create_post(payload: dict):
    new_post = {
        "id": f"post-{uuid.uuid4().hex[:6]}",
        "title": payload.get("title", "Community Update"),
        "content": payload.get("content", ""),
        "category": payload.get("category", "General"),
        "status": "approved",
        "created_at": datetime.datetime.utcnow().isoformat(),
        "comments_count": 0
    }
    MOCK_COMMUNITY_POSTS.append(new_post)
    return new_post

@router.post("/posts/{post_id}/comments")
def add_comment(post_id: str, payload: dict):
    return {
        "id": f"comment-{uuid.uuid4().hex[:6]}",
        "post_id": post_id,
        "content": payload.get("content", ""),
        "created_at": datetime.datetime.utcnow().isoformat()
    }
