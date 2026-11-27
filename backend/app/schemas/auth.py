from pydantic import BaseModel, EmailStr, Field, ConfigDict


class RegisterRequest(BaseModel):

    full_name: str = Field(
        min_length=3,
        max_length=100
    )

    email: EmailStr

    password: str = Field(
        min_length=8,
        max_length=128
    )


class UserResponse(BaseModel):

    id: str
    full_name: str
    email: EmailStr
    role: str
    is_active: bool
    is_verified: bool

    model_config = ConfigDict(from_attributes=True)

class LoginRequest(BaseModel):

    email: EmailStr

    password: str = Field(
        min_length=1,
        max_length=128
    )


class LoginResponse(BaseModel):

    access_token: str
    token_type: str = "bearer"
    expires_in: int
    user: UserResponse