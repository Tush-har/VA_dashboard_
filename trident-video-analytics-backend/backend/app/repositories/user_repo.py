from app.core.database import get_db

async def find_user_by_email(email: str):
    db = get_db()
    return await db.users.find_one({"email": email})
