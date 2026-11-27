from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import text

from app.core.config import settings
from app.db.database import get_db
from app.routers.admin import router as admin_router
from app.routers.auth import router as auth_router
from app.routers.users import router as student_router

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title=settings.APP_NAME,
    description="ScholarPath AI Backend API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(student_router)
app.include_router(admin_router)


@app.get("/")
def root():

    return {
        "message": "Welcome to ScholarPath AI API",
        "status": "running"
    }


@app.get("/health/db")
def check_database(db: Session = Depends(get_db)):

    try:
        db.execute(text("SELECT 1"))

        return {
            "status": "success",
            "database": "PostgreSQL",
            "connection": "Established"
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Database connection failed"
        )