from fastapi import APIRouter, HTTPException
from app.schemas.auth import LoginRequest, LoginResponse
from app.repositories.user_repo import find_user_by_email
from app.core.security import verify_password, create_access_token

router = APIRouter()

@router.post("/login", response_model=LoginResponse)
async def login(req: LoginRequest):
    user = await find_user_by_email(req.email)
    if not user or not verify_password(req.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_access_token({"sub": user["email"], "role": user.get("role", "operator")})
    return {
        "success": True,
        "user": {"name": user["name"], "email": user["email"], "role": user.get("role", "operator")},
        "token": token
    }
