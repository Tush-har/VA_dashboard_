from motor.motor_asyncio import AsyncIOMotorClient
from app.core.config import settings

client: AsyncIOMotorClient = None
db = None

async def connect_db():
    global client, db
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = client[settings.DATABASE_NAME]
    # Create indexes
    await db.cameras.create_index("status")
    await db.cameras.create_index("zone")
    await db.events.create_index("timestamp")
    await db.events.create_index([("camera_id", 1), ("timestamp", 1)])
    print(f"Connected to MongoDB: {settings.DATABASE_NAME}")

async def close_db():
    global client
    if client:
        client.close()

def get_db():
    return db
