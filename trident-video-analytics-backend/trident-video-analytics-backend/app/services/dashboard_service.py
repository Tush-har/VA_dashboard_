from app.repositories.camera_repo import CameraRepository
from app.repositories.event_repo import EventRepository

class DashboardService:
    @staticmethod
    async def get_summary() -> dict:
        active = await CameraRepository.count_by_status("active")
        violations = await EventRepository.sum_violations_today()
        return {
            "active_cameras": active,
            "total_violations_today": violations["total"]
        }

    @staticmethod
    async def get_views_trend(days: int = 7) -> list:
        return await EventRepository.views_trend(days)

    @staticmethod
    async def get_engagement_distribution() -> dict:
        return await EventRepository.engagement_distribution()

    @staticmethod
    async def get_zone_analytics() -> list:
        return await EventRepository.zone_analytics()

    @staticmethod
    async def get_deep_analytics() -> dict:
        active = await CameraRepository.count_by_status("active")
        return {
            "avg_session_time": "4m 32s",
            "returning_users": "78%",
            "active_cameras": active
        }
