from datetime import datetime, timedelta, timezone

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.security import (
    create_access_token,
    create_refresh_token,
    hash_password,
    hash_refresh_token,
    verify_password,
)
from app.models.refresh_token import RefreshSession
from app.models.user import User, UserRole
from app.schemas.auth import LoginRequest, RegisterRequest

def register_user(
    user_data: RegisterRequest,
    db: Session
):

    normalized_email = user_data.email.strip().lower()

    existing_user = db.scalar(
        select(User).where(
            User.email == normalized_email
        )
    )

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )

    new_user = User(
        full_name=user_data.full_name.strip(),
        email=normalized_email,
        password_hash=hash_password(user_data.password),
        role=UserRole.STUDENT,
        is_active=True,
        is_verified=False
    )

    try:
        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        return new_user

    except Exception:
        db.rollback()
        raise


def login_user(
    credentials: LoginRequest,
    db: Session
):

    email = credentials.email.strip().lower()

    user = db.scalar(
        select(User).where(User.email == email)
    )

    if not user or not verify_password(
        credentials.password,
        user.password_hash
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account is inactive"
        )

    access_token = create_access_token(
        user_id=str(user.id),
        role=user.role.value
    )

    refresh_token = create_refresh_token()

    refresh_hash = hash_refresh_token(refresh_token)

    expires_at = datetime.now(timezone.utc) + timedelta(
        days=settings.REFRESH_TOKEN_EXPIRE_DAYS
    )

    session = RefreshSession(
        user_id=user.id,
        token_hash=refresh_hash,
        expires_at=expires_at
    )

    try:
        db.add(session)
        db.commit()

    except Exception:
        db.rollback()
        raise

    return {
        "user": user,
        "access_token": access_token,
        "refresh_token": refresh_token
    }

def refresh_user_session(
    raw_token: str,
    db: Session
):

    token_hash = hash_refresh_token(raw_token)

    session = db.scalar(
        select(RefreshSession)
        .where(RefreshSession.token_hash == token_hash)
        .with_for_update()
    )

    now = datetime.now(timezone.utc)

    if not session:
        raise HTTPException(
            status_code=401,
            detail="Invalid refresh token"
        )

    if session.revoked_at is not None:
        raise HTTPException(
            status_code=401,
            detail="Refresh session revoked"
        )

    if session.expires_at <= now:
        raise HTTPException(
            status_code=401,
            detail="Refresh token expired"
        )

    user = db.scalar(
        select(User).where(User.id == session.user_id)
    )

    if not user or not user.is_active:
        raise HTTPException(
            status_code=401,
            detail="User account unavailable"
        )

    new_refresh_token = create_refresh_token()

    new_session = RefreshSession(
        user_id=user.id,
        token_hash=hash_refresh_token(new_refresh_token),
        expires_at=now + timedelta(
            days=settings.REFRESH_TOKEN_EXPIRE_DAYS
        )
    )

    session.revoked_at = now

    try:
        db.add(new_session)
        db.flush()

        new_access_token = create_access_token(
            user_id=str(user.id),
            role=user.role.value
        )

        db.commit()

    except Exception:
        db.rollback()
        raise

    return {
        "access_token": new_access_token,
        "refresh_token": new_refresh_token,
        "user": user
    }

def logout_user(
    raw_token: str | None,
    db: Session
):

    if not raw_token:
        return

    token_hash = hash_refresh_token(raw_token)

    session = db.scalar(
        select(RefreshSession)
        .where(RefreshSession.token_hash == token_hash)
        .with_for_update()
    )

    if session and session.revoked_at is None:

        session.revoked_at = datetime.now(timezone.utc)

        try:
            db.commit()
        except Exception:
            db.rollback()
            raise