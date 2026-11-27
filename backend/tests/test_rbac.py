import json
import pathlib
import socket
import subprocess
import time
import unittest
import urllib.error
import urllib.request
import uuid
from datetime import datetime, timedelta, timezone

from jose import jwt
from sqlalchemy import delete

from app.core.config import settings
from app.core.security import create_access_token, create_refresh_token, hash_password
from app.db.database import SessionLocal, engine
from app.models.user import User, UserRole

BACKEND_DIR = pathlib.Path(__file__).resolve().parents[1]
PYTHON_EXE = BACKEND_DIR / "venv" / "Scripts" / "python.exe"


def _find_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(("127.0.0.1", 0))
        return int(sock.getsockname()[1])


def _request(
    base_url: str,
    method: str,
    path: str,
    token: str | None = None,
    payload: dict | None = None,
) -> tuple[int, dict]:
    headers: dict[str, str] = {}
    data: bytes | None = None
    if token is not None:
        headers["Authorization"] = f"Bearer {token}"
    if payload is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(payload).encode("utf-8")

    req = urllib.request.Request(
        f"{base_url}{path}",
        data=data,
        headers=headers,
        method=method,
    )
    try:
        with urllib.request.urlopen(req, timeout=5) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8")
        code = exc.code
        exc.close()
        return code, json.loads(body) if body else {}


class Phase4RBACTests(unittest.TestCase):
    base_url: str
    server_proc: subprocess.Popen
    student_email: str
    admin_email: str
    inactive_email: str
    student_id: str
    admin_id: str
    inactive_id: str

    @classmethod
    def setUpClass(cls) -> None:
        cls.student_email = "__rbac_student__@example.com"
        cls.admin_email = "__rbac_admin__@example.com"
        cls.inactive_email = "__rbac_inactive__@example.com"
        cls._cleanup_users()

        db = SessionLocal()
        try:
            student = User(
                full_name="RBAC Student",
                email=cls.student_email,
                password_hash=hash_password("StudentPass123!"),
                role=UserRole.STUDENT,
                is_active=True,
                is_verified=False,
            )
            admin = User(
                full_name="RBAC Admin",
                email=cls.admin_email,
                password_hash=hash_password("AdminPass123!"),
                role=UserRole.ADMIN,
                is_active=True,
                is_verified=True,
            )
            inactive = User(
                full_name="RBAC Inactive",
                email=cls.inactive_email,
                password_hash=hash_password("InactivePass123!"),
                role=UserRole.STUDENT,
                is_active=False,
                is_verified=False,
            )
            db.add_all([student, admin, inactive])
            db.commit()
            db.refresh(student)
            db.refresh(admin)
            db.refresh(inactive)
            cls.student_id = str(student.id)
            cls.admin_id = str(admin.id)
            cls.inactive_id = str(inactive.id)
        finally:
            db.close()

        port = _find_free_port()
        cls.base_url = f"http://127.0.0.1:{port}"
        cls.server_proc = subprocess.Popen(
            [
                str(PYTHON_EXE),
                "-m",
                "uvicorn",
                "app.main:app",
                "--host",
                "127.0.0.1",
                "--port",
                str(port),
            ],
            cwd=str(BACKEND_DIR),
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

        deadline = time.time() + 10
        while time.time() < deadline:
            try:
                status, _ = _request(cls.base_url, "GET", "/")
                if status == 200:
                    return
            except Exception:
                time.sleep(0.2)
        cls.tearDownClass()
        raise RuntimeError("Test server failed to start")

    @classmethod
    def tearDownClass(cls) -> None:
        if hasattr(cls, "server_proc") and cls.server_proc.poll() is None:
            cls.server_proc.terminate()
            cls.server_proc.wait(timeout=5)
        cls._cleanup_users()
        engine.dispose()

    @classmethod
    def _cleanup_users(cls) -> None:
        db = SessionLocal()
        try:
            db.execute(
                delete(User).where(
                    User.email.in_(
                        [cls.student_email, cls.admin_email, cls.inactive_email]
                    )
                )
            )
            db.commit()
        finally:
            db.close()

    def _login_token(self, email: str, password: str) -> str:
        status, body = _request(
            self.base_url,
            "POST",
            "/api/v1/auth/login",
            payload={"email": email, "password": password},
        )
        self.assertEqual(status, 200)
        return body["access_token"]

    def test_01_no_access_token_returns_401(self) -> None:
        for path in ("/api/v1/auth/me", "/api/v1/student/dashboard", "/api/v1/admin/dashboard"):
            status, _ = _request(self.base_url, "GET", path)
            self.assertEqual(status, 401, path)

    def test_02_invalid_access_token_returns_401(self) -> None:
        status, _ = _request(
            self.base_url,
            "GET",
            "/api/v1/auth/me",
            token="not.a.valid.jwt",
        )
        self.assertEqual(status, 401)

    def test_03_expired_access_token_returns_401(self) -> None:
        past = datetime.now(timezone.utc) - timedelta(minutes=5)
        expired_jwt = jwt.encode(
            {
                "sub": self.student_id,
                "role": UserRole.STUDENT.value,
                "type": "access",
                "iat": past - timedelta(minutes=15),
                "exp": past,
            },
            settings.JWT_SECRET_KEY,
            algorithm=settings.JWT_ALGORITHM,
        )
        status, _ = _request(
            self.base_url,
            "GET",
            "/api/v1/auth/me",
            token=expired_jwt,
        )
        self.assertEqual(status, 401)

    def test_04_refresh_token_as_access_token_returns_401(self) -> None:
        opaque_refresh = create_refresh_token()
        status_opaque, _ = _request(
            self.base_url,
            "GET",
            "/api/v1/auth/me",
            token=opaque_refresh,
        )
        self.assertEqual(status_opaque, 401)

        now = datetime.now(timezone.utc)
        refresh_typed_jwt = jwt.encode(
            {
                "sub": self.student_id,
                "role": UserRole.STUDENT.value,
                "type": "refresh",
                "iat": now,
                "exp": now + timedelta(minutes=15),
            },
            settings.JWT_SECRET_KEY,
            algorithm=settings.JWT_ALGORITHM,
        )
        status_jwt, _ = _request(
            self.base_url,
            "GET",
            "/api/v1/auth/me",
            token=refresh_typed_jwt,
        )
        self.assertEqual(status_jwt, 401)

    def test_05_malformed_and_unknown_sub_return_401(self) -> None:
        bad_uuid_token = create_access_token(user_id="not-a-uuid", role="student")
        status_bad, _ = _request(
            self.base_url,
            "GET",
            "/api/v1/auth/me",
            token=bad_uuid_token,
        )
        self.assertEqual(status_bad, 401)

        unknown_token = create_access_token(user_id=str(uuid.uuid4()), role="student")
        status_unknown, _ = _request(
            self.base_url,
            "GET",
            "/api/v1/auth/me",
            token=unknown_token,
        )
        self.assertEqual(status_unknown, 401)

    def test_06_inactive_user_returns_403(self) -> None:
        inactive_token = create_access_token(
            user_id=self.inactive_id,
            role=UserRole.STUDENT.value,
        )
        status, _ = _request(
            self.base_url,
            "GET",
            "/api/v1/auth/me",
            token=inactive_token,
        )
        self.assertEqual(status, 403)

    def test_07_student_token_dashboard_and_admin_forbidden(self) -> None:
        student_token = self._login_token(self.student_email, "StudentPass123!")

        status_student, body_student = _request(
            self.base_url,
            "GET",
            "/api/v1/student/dashboard",
            token=student_token,
        )
        self.assertEqual(status_student, 200)
        self.assertEqual(body_student["role"], "student")

        status_admin, _ = _request(
            self.base_url,
            "GET",
            "/api/v1/admin/dashboard",
            token=student_token,
        )
        self.assertEqual(status_admin, 403)

    def test_08_admin_token_dashboard_and_student_forbidden(self) -> None:
        admin_token = self._login_token(self.admin_email, "AdminPass123!")

        status_admin, body_admin = _request(
            self.base_url,
            "GET",
            "/api/v1/admin/dashboard",
            token=admin_token,
        )
        self.assertEqual(status_admin, 200)
        self.assertEqual(body_admin["role"], "admin")

        status_student, _ = _request(
            self.base_url,
            "GET",
            "/api/v1/student/dashboard",
            token=admin_token,
        )
        self.assertEqual(status_student, 403)

    def test_09_spoofed_jwt_role_uses_db_role(self) -> None:
        spoofed_token = create_access_token(
            user_id=self.student_id,
            role=UserRole.ADMIN.value,
        )
        status, _ = _request(
            self.base_url,
            "GET",
            "/api/v1/admin/dashboard",
            token=spoofed_token,
        )
        self.assertEqual(status, 403)

    def test_10_auth_me_with_valid_token(self) -> None:
        student_token = self._login_token(self.student_email, "StudentPass123!")
        status, body = _request(
            self.base_url,
            "GET",
            "/api/v1/auth/me",
            token=student_token,
        )
        self.assertEqual(status, 200)
        self.assertEqual(body["email"], self.student_email)
        self.assertEqual(body["role"], "student")
        self.assertNotIn("password_hash", body)


if __name__ == "__main__":
    unittest.main()
