from pydantic import BaseModel

class ReportRequest(BaseModel):
    start_date: str
    end_date: str

class ReportSummary(BaseModel):
    total_violations: int
    total_events: int
    cameras_covered: int
    date_range: str

class ReportResponse(BaseModel):
    report_id: str
    status: str
    summary: ReportSummary
