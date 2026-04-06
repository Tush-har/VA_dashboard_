"""
Seed script — populates MongoDB with cameras, users, and historical events.
Run: python -m app.seed.seeder
"""
import asyncio
import random
from datetime import datetime, timedelta
from motor.motor_asyncio import AsyncIOMotorClient
from app.core.config import settings
from app.core.security import hash_password

ZONES = ["Entrance A", "Entrance B", "Parking Lot", "Warehouse", "Production Floor",
         "Loading Dock", "Lobby", "Server Room", "Rooftop", "Gate 1"]

MODELS = ["ppe-detection", "person-detection", "vehicle-detection", "face-recognition"]

VIOLATION_TYPES = ["helmet_ng", "shoes_ng", "gloves_ng", "vest_ng"]

async def seed():
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = client[settings.DB_NAME]

    # Clear existing data
    await db.users.delete_many({})
    await db.cameras.delete_many({})
    await db.events.delete_many({})

    # Seed users
    users = [
        {"name": "Tushar Admin", "email": "admin@trident.com", "password_hash": hash_password("admin123"), "role": "admin"},
        {"name": "Operator One", "email": "operator@trident.com", "password_hash": hash_password("operator123"), "role": "operator"},
    ]
    await db.users.insert_many(users)
    print(f"✓ Seeded {len(users)} users")

    # Seed cameras
    cameras = []
    for i in range(25):
        cam = {
            "name": f"Camera {str(i + 1).zfill(2)}",
            "zone": ZONES[i % len(ZONES)],
            "status": "offline" if i in [4, 9, 17, 22] else "active",
            "rtsp_url": f"rtsp://192.168.1.{100 + i}:554/stream{i + 1}",
            "model": MODELS[i % len(MODELS)],
        }
        cameras.append(cam)
    result = await db.cameras.insert_many(cameras)
    camera_ids = result.inserted_ids
    print(f"✓ Seeded {len(cameras)} cameras")

    # Seed events (30 days of data)
    events = []
    now = datetime.utcnow()
    active_camera_ids = [camera_ids[i] for i in range(25) if i not in [4, 9, 17, 22]]

    for day_offset in range(30):
        date = now - timedelta(days=day_offset)
        # More events on weekdays
        daily_count = random.randint(200, 400) if date.weekday() < 5 else random.randint(80, 150)

        for _ in range(daily_count):
            cam_id = random.choice(active_camera_ids)
            hour = random.choices(range(24), weights=[
                1, 1, 1, 1, 2, 3, 5, 8, 10, 12, 12, 11,
                10, 9, 10, 11, 10, 8, 6, 4, 3, 2, 1, 1
            ])[0]
            timestamp = date.replace(
                hour=hour,
                minute=random.randint(0, 59),
                second=random.randint(0, 59),
                microsecond=0
            )
            is_violation = random.random() < 0.35
            event = {
                "camera_id": cam_id,
                "timestamp": timestamp,
                "event_type": "violation" if is_violation else "detection",
                "engagement_score": random.randint(0, 100),
            }
            if is_violation:
                event["violation_type"] = random.choice(VIOLATION_TYPES)
            events.append(event)

    # Batch insert
    batch_size = 1000
    for i in range(0, len(events), batch_size):
        await db.events.insert_many(events[i:i + batch_size])
    print(f"✓ Seeded {len(events)} events")

    # Create indexes
    await db.cameras.create_index("status")
    await db.cameras.create_index("zone")
    await db.events.create_index("timestamp")
    await db.events.create_index("camera_id")
    await db.events.create_index([("camera_id", 1), ("timestamp", -1)])
    await db.events.create_index("event_type")
    await db.events.create_index("engagement_score")
    print("✓ Indexes created")

    client.close()
    print("\n✅ Database seeded successfully!")

if __name__ == "__main__":
    asyncio.run(seed())
