from app.core.database import get_db

class CameraRepository:
    @staticmethod
    async def count_by_status(status: str) -> int:
        db = get_db()
        return await db.cameras.count_documents({"status": status})

    @staticmethod
    async def get_all():
        db = get_db()
        cursor = db.cameras.find()
        return await cursor.to_list(length=100)
