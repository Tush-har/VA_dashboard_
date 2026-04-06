# seed/seed_people_counter.py
# Run from project root:  python -m seed.seed_people_counter

import asyncio
import random
from datetime import datetime, timedelta, timezone

from motor.motor_asyncio import AsyncIOMotorClient
from app.core.config import settings


async def seed():
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = client[settings.DB_NAME]
    col = db["people_counter"]

    # Clear existing test data
    deleted = await col.delete_many({})
    print(f"Cleared {deleted.deleted_count} existing documents")

    # Generate 50 docs with 15-second intervals, random-walk count
    docs = []
    now   = datetime.now(timezone.utc)
    count = random.randint(3, 8)

    for i in range(50):
        count = max(0, count + random.randint(-1, 1))
        docs.append({
            "count":     count,
            "timestamp": now - timedelta(seconds=(50 - i) * 15),
            "camera_id": "CAM-01",
        })

    await col.insert_many(docs)
    print(f"Inserted {len(docs)} documents into 'people_counter'")

    # Sanity check
    latest = await col.find_one({}, sort=[("timestamp", -1)])
    print(f"Latest → count={latest['count']}  ts={latest['timestamp'].isoformat()}")

    client.close()


if __name__ == "__main__":
    asyncio.run(seed())
