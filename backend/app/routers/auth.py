from fastapi import APIRouter, Depends, status, Response, Cookie, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.schemas.auth import (
    RegisterRequest,
    UserResponse,
    LoginRequest,
    LoginResponse
)
from app.services.auth_service import (
    register_user,
    login_user,
    refresh_user_session,
    logout_user
)

from app.core.config import settings
from app.core.dependencies import get_current_active_user
from app.models.user import User

router = APIRouter(
    prefix="/api/v1/auth",
    tags=["Authentication"]
)


def _to_user_response(user: User) -> UserResponse:
    """Serialize a User ORM model into UserResponse without exposing secrets."""
    return UserResponse(
        id=str(user.id),
        full_name=user.full_name,
        email=user.email,
        role=user.role.value,
        is_active=user.is_active,
        is_verified=user.is_verified,
    )


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
def register(
    user_data: RegisterRequest,
    db: Session = Depends(get_db)
):

    user = register_user(user_data, db)

    return _to_user_response(user)

@router.post(
    "/login",
    response_model=LoginResponse
)
def login(
    credentials: LoginRequest,
    response: Response,
    db: Session = Depends(get_db)
):

    result = login_user(credentials, db)

    refresh_token = result["refresh_token"]

    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=False,  # Local HTTP development only
        samesite="lax",
        max_age=settings.REFRESH_TOKEN_EXPIRE_DAYS * 24 * 60 * 60,
        path="/api/v1/auth"
    )

    user = result["user"]

    return LoginResponse(
        access_token=result["access_token"],
        expires_in=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        user=_to_user_response(user),
    )
@router.post("/refresh", response_model=LoginResponse)
def refresh_token(
    response: Response,
    refresh_token: str | None = Cookie(default=None),
    db: Session = Depends(get_db)
):

    if not refresh_token:
        raise HTTPException(
            status_code=401,
            detail="Refresh token missing"
        )

    result = refresh_user_session(
        refresh_token,
        db
    )

    response.set_cookie(
        key="refresh_token",
        value=result["refresh_token"],
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=settings.REFRESH_TOKEN_EXPIRE_DAYS * 86400,
        path="/api/v1/auth"
    )

    user = result["user"]

    return LoginResponse(
        access_token=result["access_token"],
        expires_in=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        user=_to_user_response(user),
    )
@router.post("/logout")
def logout(
    response: Response,
    refresh_token: str | None = Cookie(default=None),
    db: Session = Depends(get_db)
):

    logout_user(refresh_token, db)

    response.delete_cookie(
        key="refresh_token",
        path="/api/v1/auth",
        secure=False,
        httponly=True,
        samesite="lax"
    )

    return {
        "message": "Logged out successfully"
    }


@router.get(
    "/me",
    response_model=UserResponse
)
def get_me(
    current_user: User = Depends(get_current_active_user)
):
    """Return the currently authenticated active user's profile."""
    return _to_user_response(current_user)