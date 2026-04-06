from fastapi import APIRouter
from app.services.dashboard_service import DashboardService
from app.schemas.dashboard import APIResponse

router = APIRouter()

@router.get("/summary")
async def dashboard_summary():
    data = await DashboardService.get_summary()
    return APIResponse(data=data)

@router.get("/views-trend")
async def views_trend(days: int = 7):
    data = await DashboardService.get_views_trend(days)
    return APIResponse(data=data)

@router.get("/engagement-distribution")
async def engagement_distribution():
    data = await DashboardService.get_engagement_distribution()
    return APIResponse(data=data)

@router.get("/zone-analytics")
async def zone_analytics():
    data = await DashboardService.get_zone_analytics()
    return APIResponse(data=data)

@router.get("/deep-analytics")
async def deep_analytics():
    data = await DashboardService.get_deep_analytics()
    return APIResponse(data=data)
