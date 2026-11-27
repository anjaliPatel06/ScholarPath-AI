from fastapi import APIRouter, Depends

from app.core.dependencies import require_roles
from app.models.user import User, UserRole

router = APIRouter(
    prefix="/api/v1/admin",
    tags=["Admin"]
)


@router.get("/dashboard")
def admin_dashboard(
    current_user: User = Depends(require_roles(UserRole.ADMIN))
):
    """Test endpoint accessible only to authenticated active ADMIN users."""
    return {
        "message": "Welcome to the Admin Dashboard",
        "user_id": str(current_user.id),
        "role": current_user.role.value,
    }
