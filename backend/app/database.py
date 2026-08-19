import os
import logging

logger = logging.getLogger(__name__)

# Mock / In-memory data store for fallback development when Supabase DB is unconfigured
MOCK_SAFETY_LOCATIONS = [
    {
        "id": "loc-1",
        "name": "Central Transit Hub & Plaza",
        "latitude": 40.7128,
        "longitude": -74.0060,
        "safety_score": 88,
        "incident_count": 2,
        "lighting_score": 9,
        "crowd_score": 9,
        "police_distance": 0.4,
        "location_type": "safe_zone"
    },
    {
        "id": "loc-2",
        "name": "North District Commerce St",
        "latitude": 40.7200,
        "longitude": -74.0100,
        "safety_score": 65,
        "incident_count": 8,
        "lighting_score": 6,
        "crowd_score": 7,
        "police_distance": 1.2,
        "location_type": "moderate_risk"
    },
    {
        "id": "loc-3",
        "name": "West Park Walkway",
        "latitude": 40.7080,
        "longitude": -74.0150,
        "safety_score": 42,
        "incident_count": 15,
        "lighting_score": 3,
        "crowd_score": 3,
        "police_distance": 2.5,
        "location_type": "high_risk"
    }
]

MOCK_INCIDENTS = [
    {
        "id": "inc-101",
        "category": "unsafe_area",
        "description": "Streetlights off along North walkway between 8PM and 11PM.",
        "latitude": 40.7080,
        "longitude": -74.0150,
        "incident_time": "2026-08-18T20:30:00Z",
        "status": "verified",
        "severity": "medium",
        "is_public": True
    },
    {
        "id": "inc-102",
        "category": "harassment",
        "description": "Verbal harassment reported near commercial complex bus stop.",
        "latitude": 40.7200,
        "longitude": -74.0100,
        "incident_time": "2026-08-19T14:15:00Z",
        "status": "verified",
        "severity": "high",
        "is_public": True
    }
]

MOCK_JOBS = [
    {
        "id": "job-1",
        "title": "Junior Software Developer",
        "company": "EmpowerTech Corp",
        "description": "Full-time remote entry level software engineering role tailored for women in tech graduates.",
        "location": "Remote / New York",
        "employment_type": "Full-time",
        "salary_range": "$75,000 - $90,000",
        "application_url": "https://example.com/jobs/dev-1"
    },
    {
        "id": "job-2",
        "title": "Cybersecurity Analyst Apprentice",
        "company": "SecureHer Solutions",
        "description": "Apprenticeship program providing mentorship and hands-on SOC training.",
        "location": "Hybrid / Chicago",
        "employment_type": "Full-time",
        "salary_range": "$65,000 - $80,000",
        "application_url": "https://example.com/jobs/cyber-2"
    }
]

MOCK_COURSES = [
    {
        "id": "course-1",
        "title": "Digital Safety & Online Privacy Mastery",
        "description": "Learn how to secure personal devices, encrypt communications, and prevent cyber stalking.",
        "provider": "SHE-SAFE Learning Academy",
        "level": "Beginner",
        "duration": "4 hours",
        "course_url": "https://example.com/courses/digital-safety"
    },
    {
        "id": "course-2",
        "title": "Financial Literacy for Independent Women",
        "description": "Comprehensive guide to budgeting, investing, saving, and financial independence.",
        "provider": "Global Women Fund",
        "level": "Beginner",
        "duration": "6 hours",
        "course_url": "https://example.com/courses/financial-literacy"
    }
]

MOCK_ORGANIZATIONS = [
    {
        "id": "org-1",
        "name": "Grace Hope Foundation",
        "description": "Providing emergency shelter, counseling, and legal support for survivors of domestic violence.",
        "type": "NGO Shelter",
        "phone": "+1-800-555-SAFE",
        "email": "contact@gracehope.org",
        "website": "https://gracehope.org",
        "location": "New York, NY",
        "verified": True
    },
    {
        "id": "org-2",
        "name": "Women Safety & Rights Legal Collective",
        "description": "Pro-bono legal counseling and legal rights education for women.",
        "type": "Legal Aid",
        "phone": "+1-800-555-LEGAL",
        "email": "help@womensrightslaw.org",
        "website": "https://womensrightslaw.org",
        "location": "Washington, DC",
        "verified": True
    }
]

MOCK_COMMUNITY_POSTS = [
    {
        "id": "post-1",
        "title": "Tip: Best safety apps and location check-in habits",
        "content": "Always share live tracking with at least 2 trusted contacts when riding late-night rideshares. Stay vigilant!",
        "category": "Advice",
        "status": "approved",
        "created_at": "2026-08-19T10:00:00Z",
        "comments_count": 3
    },
    {
        "id": "post-2",
        "title": "Unlit street lights on 4th Ave sub-station",
        "content": "Heads up to everyone commuting late near 4th Ave sub-station: street lights are currently out.",
        "category": "Safety Alert",
        "status": "approved",
        "created_at": "2026-08-19T12:30:00Z",
        "comments_count": 1
    }
]
