from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field
from bson import ObjectId

class CameraModel:
    """MongoDB camera document structure"""
    COLLECTION = "cameras"

    @staticmethod
    def schema():
        return {
            "name": str,
            "zone": str,
            "rtsp_url": str,
            "status": str,  # "active" | "offline"
            "ai_model": str,
            "created_at": datetime,
        }
