from fastapi import APIRouter
from app.repositories.camera_repo import count_cameras_by_status, count_total_cameras
from app.repositories.event_repo import (
    count_violations_today, get_views_trend, get_engagement_distribution,
    get_zone_analytics, get_deep_analytics
)

router = APIRouter()

@router.get("/summary")
async def summary():
    active = await count_cameras_by_status("active")
    total = await count_total_cameras()
    violations = await count_violations_today()
    return {"data": {"active_cameras": active, "total_cameras": total, "total_violations_today": violations}}

@router.get("/views-trend")
async def views_trend():
    data = await get_views_trend()
    return {"data": data}

@router.get("/engagement-distribution")
async def engagement():
    data = await get_engagement_distribution()
    return {"data": data}

@router.get("/zone-analytics")
async def zone_analytics():
    data = await get_zone_analytics()
    return {"data": data}

@router.get("/deep-analytics")
async def deep_analytics():
    data = await get_deep_analytics()
    return {"data": data}
