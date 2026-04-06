from fastapi import APIRouter, HTTPException
from app.schemas.camera import AddCameraRequest
from app.repositories.camera_repo import get_all_cameras, insert_camera
from app.repositories.event_repo import get_camera_violations, get_camera_hourly_trend
from bson import ObjectId

router = APIRouter()

@router.get("")
async def list_cameras():
    cameras = await get_all_cameras()
    return {"data": cameras}

@router.post("")
async def add_camera(req: AddCameraRequest):
    cam_data = {
        "name": req.name,
        "rtsp_url": req.rtsp_url,
        "zone": req.zone,
        "model": req.model,
        "status": "active"
    }
    cam = await insert_camera(cam_data)
    return {"data": cam}

@router.get("/analytics")
async def all_camera_analytics():
    from app.repositories.camera_repo import get_all_cameras
    cameras = await get_all_cameras()
    results = []
    for cam in cameras:
        cam_oid = ObjectId(cam["_id"])
        violations = await get_camera_violations(cam_oid)
        hourly = await get_camera_hourly_trend(cam_oid)
        total = sum(violations.values())
        results.append({
            "camera": cam,
            "violations": violations,
            "total_violations": total,
            "hourly_trend": hourly
        })
    return {"data": results}

@router.get("/{camera_id}/analytics")
async def camera_analytics(camera_id: str):
    from app.core.database import get_db
    db = get_db()
    cam = await db.cameras.find_one({"_id": ObjectId(camera_id)})
    if not cam:
        raise HTTPException(status_code=404, detail="Camera not found")
    cam["_id"] = str(cam["_id"])
    violations = await get_camera_violations(ObjectId(camera_id))
    hourly = await get_camera_hourly_trend(ObjectId(camera_id))
    total = sum(violations.values())
    return {"data": {
        "camera": cam,
        "violations": violations,
        "total_violations": total,
        "hourly_trend": hourly
    }}
