from pydantic import BaseModel
from typing import Optional

class AddCameraRequest(BaseModel):
    name: str
    rtsp_url: str
    zone: str
    model: str

class CameraOut(BaseModel):
    _id: str
    name: str
    zone: str
    status: str
    rtsp_url: Optional[str] = None
    model: Optional[str] = None
