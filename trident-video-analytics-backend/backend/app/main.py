from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import connect_db, close_db
from app.api import auth, dashboard, cameras, reports

from app.api import auth, dashboard, cameras, reports, people_counter  # add people_counter

# add this line after the other include_router calls:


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

app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["Dashboard"])
app.include_router(cameras.router, prefix="/api/cameras", tags=["Cameras"])
app.include_router(reports.router, prefix="/api/reports", tags=["Reports"])
app.include_router(people_counter.router, prefix="/api/people-counter", tags=["People Counter"])

@app.get("/")
async def root():
    return {"message": "Trident Video Analytics API", "version": "1.0.0"}
