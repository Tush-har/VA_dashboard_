from datetime import datetime
from app.core.database import get_db

class EventRepository:
    @staticmethod
    async def aggregate(pipeline: list) -> list:
        db = get_db()
        cursor = db.events.aggregate(pipeline)
        return await cursor.to_list(length=1000)

    @staticmethod
    async def sum_violations_today() -> dict:
        db = get_db()
        today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
        pipeline = [
            {"$match": {"event_type": "violation", "timestamp": {"$gte": today_start}}},
            {"$group": {
                "_id": None,
                "helmet": {"$sum": "$violations.helmet_ng"},
                "shoes": {"$sum": "$violations.shoes_ng"},
                "gloves": {"$sum": "$violations.gloves_ng"},
                "vest": {"$sum": "$violations.vest_ng"},
            }}
        ]
        results = await db.events.aggregate(pipeline).to_list(length=1)
        if results:
            r = results[0]
            return {"total": r["helmet"] + r["shoes"] + r["gloves"] + r["vest"], "breakdown": r}
        return {"total": 0, "breakdown": {}}

    @staticmethod
    async def views_trend(days: int = 7) -> list:
        from datetime import timedelta
        db = get_db()
        start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0) - timedelta(days=days)
        pipeline = [
            {"$match": {"event_type": "view", "timestamp": {"$gte": start}}},
            {"$group": {
                "_id": {"$dateToString": {"format": "%Y-%m-%d", "date": "$timestamp"}},
                "views": {"$sum": 1}
            }},
            {"$sort": {"_id": 1}},
            {"$project": {"date": "$_id", "views": 1, "_id": 0}}
        ]
        return await db.events.aggregate(pipeline).to_list(length=100)

    @staticmethod
    async def engagement_distribution() -> dict:
        db = get_db()
        pipeline = [
            {"$match": {"engagement_score": {"$exists": True}}},
            {"$bucket": {
                "groupBy": "$engagement_score",
                "boundaries": [0, 0.1, 4, 7, 10.1],
                "default": "other",
                "output": {"count": {"$sum": 1}}
            }}
        ]
        results = await db.events.aggregate(pipeline).to_list(length=10)
        dist = {"inactive": 0, "low": 0, "medium": 0, "high": 0}
        for r in results:
            b = r["_id"]
            if b == 0:
                dist["inactive"] = r["count"]
            elif b == 0.1:
                dist["low"] = r["count"]
            elif b == 4:
                dist["medium"] = r["count"]
            elif b == 7:
                dist["high"] = r["count"]
        return dist

    @staticmethod
    async def zone_analytics() -> list:
        db = get_db()
        pipeline = [
            {"$lookup": {
                "from": "cameras",
                "localField": "camera_id",
                "foreignField": "_id",
                "as": "camera"
            }},
            {"$unwind": "$camera"},
            {"$group": {"_id": "$camera.zone", "count": {"$sum": 1}}},
            {"$project": {"zone": "$_id", "count": 1, "_id": 0}},
            {"$sort": {"count": -1}}
        ]
        return await db.events.aggregate(pipeline).to_list(length=50)
