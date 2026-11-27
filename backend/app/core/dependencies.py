import uuid
from collections.abc import Callable

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jose import JWTError
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import decode_access_token
from app.db.database import get_db
from app.models.user import User, UserRole

bearer_scheme = HTTPBearer(auto_error=False)


def _credentials_exception() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )


def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
    db: Session = Depends(get_db),
) -> User:
    """Authenticate the caller from a Bearer access token and return the DB user."""
    if (
        credentials is None
        or credentials.scheme.lower() != "bearer"
        or not credentials.credentials
    ):
        raise _credentials_exception()

    try:
        payload = decode_access_token(credentials.credentials)
    except JWTError as exc:
        raise _credentials_exception() from exc

    if payload.get("type") != "access":
        raise _credentials_exception()

    subject = payload.get("sub")
    if not isinstance(subject, str) or not subject:
        raise _credentials_exception()

    try:
        user_id = uuid.UUID(subject)
    except (ValueError, TypeError, AttributeError) as exc:
        raise _credentials_exception() from exc

    user = db.scalar(select(User).where(User.id == user_id))
    if user is None:
        raise _credentials_exception()

    return user


def get_current_active_user(
    current_user: User = Depends(get_current_user),
) -> User:
    """Verify the authenticated user account is active."""
    if not current_user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account is inactive",
        )
    return current_user


def require_roles(*roles: UserRole) -> Callable[[User], User]:
    """Build a FastAPI dependency requiring the active DB user to hold one of roles."""
    if not roles:
        raise ValueError("At least one role must be specified")

    allowed_roles = frozenset(roles)

    def role_checker(
        current_user: User = Depends(get_current_active_user),
    ) -> User:
        # Use database role as the authoritative source, never JWT role claim.
        if current_user.role not in allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Insufficient permissions",
            )
        return current_user

    return role_checker
