from app.core.database import get_db
from datetime import datetime, timedelta

async def count_violations_today():
    db = get_db()
    today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    return await db.events.count_documents({
        "event_type": "violation",
        "timestamp": {"$gte": today_start}
    })

async def get_views_trend(days: int = 7):
    db = get_db()
    start = datetime.utcnow() - timedelta(days=days)
    pipeline = [
        {"$match": {"timestamp": {"$gte": start}}},
        {"$group": {
            "_id": {"$dateToString": {"format": "%Y-%m-%d", "date": "$timestamp"}},
            "views": {"$sum": 1}
        }},
        {"$sort": {"_id": 1}},
        {"$project": {"date": "$_id", "views": 1, "_id": 0}}
    ]
    return await db.events.aggregate(pipeline).to_list(100)

async def get_engagement_distribution():
    db = get_db()
    pipeline = [
        {"$bucket": {
            "groupBy": "$engagement_score",
            "boundaries": [0, 25, 50, 75, 101],
            "default": "other",
            "output": {"count": {"$sum": 1}}
        }}
    ]
    results = await db.events.aggregate(pipeline).to_list(10)
    dist = {"inactive": 0, "low": 0, "medium": 0, "high": 0}
    for r in results:
        bid = r["_id"]
        if bid == 0: dist["inactive"] = r["count"]
        elif bid == 25: dist["low"] = r["count"]
        elif bid == 50: dist["medium"] = r["count"]
        elif bid == 75: dist["high"] = r["count"]
    return dist

async def get_zone_analytics():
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
    return await db.events.aggregate(pipeline).to_list(50)

async def get_deep_analytics():
    db = get_db()
    total_events = await db.events.count_documents({})
    active_cams = await db.cameras.count_documents({"status": "active"})
    avg_session = round(total_events / max(active_cams, 1) * 0.45, 1)
    seven_days_ago = datetime.utcnow() - timedelta(days=7)
    returning = await db.events.distinct("camera_id", {"timestamp": {"$gte": seven_days_ago}})
    return {
        "avg_session_time": f"{avg_session}m",
        "returning_users": str(len(returning)),
        "active_cameras": active_cams
    }

async def get_camera_violations(camera_id):
    db = get_db()
    today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    pipeline = [
        {"$match": {"camera_id": camera_id, "event_type": "violation", "timestamp": {"$gte": today_start}}},
        {"$group": {"_id": "$violation_type", "count": {"$sum": 1}}}
    ]
    results = await db.events.aggregate(pipeline).to_list(10)
    violations = {"helmet_ng": 0, "shoes_ng": 0, "gloves_ng": 0, "vest_ng": 0}
    for r in results:
        if r["_id"] in violations:
            violations[r["_id"]] = r["count"]
    return violations

async def get_camera_hourly_trend(camera_id):
    db = get_db()
    today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    pipeline = [
        {"$match": {"camera_id": camera_id, "timestamp": {"$gte": today_start}}},
        {"$group": {
            "_id": {"$dateToString": {"format": "%H:00", "date": "$timestamp"}},
            "count": {"$sum": 1}
        }},
        {"$sort": {"_id": 1}},
        {"$project": {"hour": "$_id", "count": 1, "_id": 0}}
    ]
    results = await db.events.aggregate(pipeline).to_list(24)
    # Fill missing hours
    hour_map = {r["hour"]: r["count"] for r in results}
    return [{"hour": f"{str(h).zfill(2)}:00", "count": hour_map.get(f"{str(h).zfill(2)}:00", 0)} for h in range(24)]

async def get_report_data(start_date: str, end_date: str):
    db = get_db()
    start = datetime.strptime(start_date, "%Y-%m-%d")
    end = datetime.strptime(end_date, "%Y-%m-%d").replace(hour=23, minute=59, second=59)
    total_events = await db.events.count_documents({"timestamp": {"$gte": start, "$lte": end}})
    total_violations = await db.events.count_documents({"timestamp": {"$gte": start, "$lte": end}, "event_type": "violation"})
    cameras = await db.events.distinct("camera_id", {"timestamp": {"$gte": start, "$lte": end}})
    return {
        "total_violations": total_violations,
        "total_events": total_events,
        "cameras_covered": len(cameras),
        "date_range": f"{start_date} to {end_date}"
    }
