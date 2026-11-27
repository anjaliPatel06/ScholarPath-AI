import argparse
import getpass
import sys

from sqlalchemy import select

from app.core.security import hash_password
from app.db.database import SessionLocal
from app.models.user import User, UserRole


def create_or_promote_admin(
    *,
    email: str,
    full_name: str | None = None,
    password: str | None = None,
    promote: bool = False,
) -> None:
    """Create a new ADMIN user or promote an existing user to ADMIN securely."""
    normalized_email = email.strip().lower()
    if not normalized_email or "@" not in normalized_email:
        raise ValueError("Please provide a valid email address.")

    db = SessionLocal()
    try:
        existing_user = db.scalar(
            select(User).where(User.email == normalized_email)
        )

        if existing_user:
            if not promote:
                raise ValueError(
                    f"User '{normalized_email}' already exists (role={existing_user.role.value}). "
                    "Pass --promote to upgrade this account to admin."
                )
            existing_user.role = UserRole.ADMIN
            existing_user.is_active = True
            existing_user.is_verified = True
            db.commit()
            print(f"Promoted existing user '{normalized_email}' to ADMIN.")
            return

        if promote:
            raise ValueError(
                f"No existing user found with email '{normalized_email}'."
            )

        clean_name = (full_name or "").strip()
        if len(clean_name) < 3:
            raise ValueError("Full name must be at least 3 characters long.")
        if not password or len(password) < 8:
            raise ValueError("Password must be at least 8 characters long.")

        admin_user = User(
            full_name=clean_name,
            email=normalized_email,
            password_hash=hash_password(password),
            role=UserRole.ADMIN,
            is_active=True,
            is_verified=True,
        )
        db.add(admin_user)
        db.commit()
        print(f"Created ADMIN account for '{normalized_email}'.")
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Securely create an Admin account or promote an existing user."
    )
    parser.add_argument(
        "--email",
        help="Admin email address (prompts interactively if omitted)",
    )
    parser.add_argument(
        "--name",
        help="Admin full name (prompts interactively if creating a new user)",
    )
    parser.add_argument(
        "--promote",
        action="store_true",
        help="Promote an existing registered user to the ADMIN role",
    )
    args = parser.parse_args()

    email = args.email or input("Admin email: ").strip()

    if args.promote:
        try:
            create_or_promote_admin(email=email, promote=True)
            return 0
        except Exception as exc:
            print(f"Error: {exc}", file=sys.stderr)
            return 1

    full_name = args.name or input("Admin full name: ").strip()
    password = getpass.getpass("Admin password (min 8 chars): ")
    confirm_password = getpass.getpass("Confirm password: ")

    if password != confirm_password:
        print("Error: Passwords do not match.", file=sys.stderr)
        return 1

    try:
        create_or_promote_admin(
            email=email,
            full_name=full_name,
            password=password,
            promote=False,
        )
        return 0
    except Exception as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
