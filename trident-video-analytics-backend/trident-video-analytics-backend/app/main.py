from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import connect_db, close_db
from app.api.dashboard import router as dashboard_router

app = FastAPI(title="Trident Video Analytics API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    await connect_db()

@app.on_event("shutdown")
async def shutdown():
    await close_db()

app.include_router(dashboard_router, prefix="/api/dashboard", tags=["Dashboard"])

@app.get("/health")
async def health():
    return {"status": "ok"}
