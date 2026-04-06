from pydantic import BaseModel
from typing import List, Optional

class DashboardSummary(BaseModel):
    active_cameras: int
    total_violations_today: int

class ViewsTrendItem(BaseModel):
    date: str
    views: int

class EngagementDistribution(BaseModel):
    high: int
    medium: int
    low: int
    inactive: int

class ZoneAnalyticsItem(BaseModel):
    zone: str
    count: int

class DeepAnalytics(BaseModel):
    avg_session_time: str
    returning_users: str
    active_cameras: int

class APIResponse(BaseModel):
    status: str = "success"
    data: dict | list | None = None
    message: str = ""
