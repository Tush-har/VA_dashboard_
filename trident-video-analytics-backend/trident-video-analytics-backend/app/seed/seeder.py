"""
Run: python -m app.seed.seeder
"""
import asyncio
import random
from datetime import datetime, timedelta
from motor.motor_asyncio import AsyncIOMotorClient
from bson import ObjectId
from app.core.config import settings

ZONES = ["Entrance", "Parking", "Lobby", "Warehouse", "Production Floor"]
AI_MODELS = ["Person Detection", "PPE Compliance", "Intrusion Detection", "Fire Detection"]

async def seed():
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = client[settings.DATABASE_NAME]

    # Clear existing
    await db.cameras.delete_many({})
    await db.events.delete_many({})

    # Seed cameras
    cameras = []
    for i in range(1, 26):
        cam = {
            "_id": ObjectId(),
            "name": f"Camera {i:02d}",
            "zone": random.choice(ZONES),
            "rtsp_url": f"rtsp://admin:pass@192.168.1.{i}:554/stream",
            "status": "active" if random.random() > 0.15 else "offline",
            "ai_model": random.choice(AI_MODELS),
            "created_at": datetime.utcnow() - timedelta(days=random.randint(10, 90)),
        }
        cameras.append(cam)

    await db.cameras.insert_many(cameras)
    print(f"Inserted {len(cameras)} cameras")

    # Seed events (30 days)
    events = []
    now = datetime.utcnow()
    for day_offset in range(30):
        day = now - timedelta(days=day_offset)
        for cam in cameras:
            if cam["status"] == "offline":
                continue
            # 5-15 events per camera per day
            for _ in range(random.randint(5, 15)):
                ts = day.replace(
                    hour=random.randint(6, 22),
                    minute=random.randint(0, 59),
                    second=random.randint(0, 59),
                )
                event_type = random.choices(["view", "violation"], weights=[0.7, 0.3])[0]
                event = {
                    "camera_id": cam["_id"],
                    "timestamp": ts,
                    "event_type": event_type,
                    "violations": {
                        "helmet_ng": random.randint(0, 5) if event_type == "violation" else 0,
                        "shoes_ng": random.randint(0, 3) if event_type == "violation" else 0,
                        "gloves_ng": random.randint(0, 2) if event_type == "violation" else 0,
                        "vest_ng": random.randint(0, 2) if event_type == "violation" else 0,
                    },
                    "engagement_score": round(random.uniform(0, 10), 2),
                }
                events.append(event)

    # Batch insert
    batch_size = 1000
    for i in range(0, len(events), batch_size):
        await db.events.insert_many(events[i:i+batch_size])
    print(f"Inserted {len(events)} events")

    # Create indexes
    await db.cameras.create_index("status")
    await db.cameras.create_index("zone")
    await db.events.create_index("timestamp")
    await db.events.create_index([("camera_id", 1), ("timestamp", 1)])
    print("Indexes created")

    client.close()
    print("Seeding complete!")

if __name__ == "__main__":
    asyncio.run(seed())
