# app/api/people_counter.py

from fastapi import APIRouter
from pymongo import DESCENDING
from datetime import datetime, timezone
from app.core.database import get_db

router = APIRouter()


@router.get("/get_count")
async def get_count():
    """
    Returns the latest people-count entry from the people_counter collection.

    Response:
    {
        "count":     5,
        "timestamp": "2026-04-06T12:00:00+00:00",
        "camera_id": "CAM-01"
    }
    """
    db = get_db()
    doc = await db.people_counter.find_one(
        {},
        sort=[("timestamp", DESCENDING)],
    )

    if doc is None:
        return {
            "count":     0,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "camera_id": "CAM-01",
        }

    return {
        "count":     doc["count"],
        "timestamp": doc["timestamp"].isoformat(),
        "camera_id": doc.get("camera_id", "CAM-01"),
    }
