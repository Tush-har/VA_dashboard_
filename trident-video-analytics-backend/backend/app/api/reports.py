from fastapi import APIRouter
from app.schemas.report import ReportRequest, ReportResponse
from app.repositories.event_repo import get_report_data
import uuid

router = APIRouter()

@router.post("/generate", response_model=ReportResponse)
async def generate_report(req: ReportRequest):
    summary = await get_report_data(req.start_date, req.end_date)
    return {
        "report_id": str(uuid.uuid4()),
        "status": "completed",
        "summary": summary
    }
