from fastapi import APIRouter, Depends

from app.core.dependencies import require_roles
from app.models.user import User, UserRole

router = APIRouter(
    prefix="/api/v1/student",
    tags=["Student"]
)


@router.get("/dashboard")
def student_dashboard(
    current_user: User = Depends(require_roles(UserRole.STUDENT))
):
    """Test endpoint accessible only to authenticated active STUDENT users."""
    return {
        "message": "Welcome to the Student Dashboard",
        "user_id": str(current_user.id),
        "role": current_user.role.value,
    }
