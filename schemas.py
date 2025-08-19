from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import date

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str
class UserOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    role: str

    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str
    role: str  # ✅ Add this


class RoomCreate(BaseModel):
    room_number: str
    type: str
    price: int
    description: Optional[str]

class RoomImageOut(BaseModel):
    id: int
    url: str

    class Config:
        orm_mode = True

class RoomOut(BaseModel):
    id: int
    room_number: str
    type: str
    price: int
    description: str
    is_available: bool
    images: List[RoomImageOut] = []

    class Config:
        orm_mode = True

class BookingStatusUpdate(BaseModel):
    status: str

class OTPVerify(BaseModel):
    booking_id: int
    otp: str

class BookingCreate(BaseModel):
    room_id: int
    start_date: date
    end_date: date

class BookingOut(BaseModel):
    id: int
    user_id: int
    room_id: int
    start_date: date
    end_date: date
    status: str
    is_offline: bool

    class Config:
        orm_mode = True

class FeedbackCreate(BaseModel):
    message: str
    rating: int

class ServiceRequestCreate(BaseModel):
    booking_id: int
    description: str

class OfflineBookingCreate(BaseModel):
    user_id: Optional[int] = None  # ✅ Optional
    room_id: int
    start_date: date
    end_date: date

class BookingSchema(BaseModel):
    room_id: int
    start_date: date
    end_date: date
    user_id: Optional[int] = None  # Optional user_id

    class Config:
        orm_mode = True

class ServiceTypeCreate(BaseModel):
    name: str
    charges: int  # ✅ New field

class ServiceTypeUpdate(BaseModel):
    name: Optional[str] = None
    charges: Optional[int] = None
    status: Optional[str] = None

class ServiceTypeOut(BaseModel):
    id: int
    name: str
    charges: int
    status: str

    class Config:
        orm_mode = True


class BookingServiceCreate(BaseModel):
    service_type_id: int
    quantity: int = 1

class BookingServiceOut(BaseModel):
    id: int
    booking_id: int
    service_type_id: int
    quantity: int

    class Config:
        orm_mode = True

class FoodItemSchema(BaseModel):
    name: str
    price: float
    description: Optional[str] = None

    class Config:
        orm_mode = True

class OrderItemSchema(BaseModel):
    food_item_id: int
    quantity: int

class UpdateFoodItemSchema(BaseModel):
    name: Optional[str] = None
    price: Optional[float] = None
    description: Optional[str] = None
    status: Optional[str] = None