from datetime import datetime

class EventModel:
    """MongoDB event document structure"""
    COLLECTION = "events"

    @staticmethod
    def schema():
        return {
            "camera_id": "ObjectId",
            "timestamp": datetime,
            "event_type": str,  # "violation" | "view"
            "violations": {
                "helmet_ng": int,
                "shoes_ng": int,
                "gloves_ng": int,
                "vest_ng": int,
            },
            "engagement_score": float,
        }
