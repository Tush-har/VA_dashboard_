from app.core.database import get_db
from bson import ObjectId

async def get_all_cameras():
    db = get_db()
    cameras = []
    async for cam in db.cameras.find():
        cam["_id"] = str(cam["_id"])
        cameras.append(cam)
    return cameras

async def insert_camera(data: dict):
    db = get_db()
    result = await db.cameras.insert_one(data)
    data["_id"] = str(result.inserted_id)
    return data

async def count_cameras_by_status(status: str):
    db = get_db()
    return await db.cameras.count_documents({"status": status})

async def count_total_cameras():
    db = get_db()
    return await db.cameras.count_documents({})
