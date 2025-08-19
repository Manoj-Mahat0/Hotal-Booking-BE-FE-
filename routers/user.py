from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from auth import get_current_user, get_db
from models import Room, User, Booking, Feedback, ServiceRequest
from schemas import BookingOut, LoginRequest, UserCreate, BookingCreate, FeedbackCreate, ServiceRequestCreate, Token
from utils import hash_password, create_access_token, verify_password
from fastapi.security import OAuth2PasswordRequestForm
import random

router = APIRouter()

@router.post("/signup")
def signup(user: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    new_user = User(
        name=user.name,
        email=user.email,
        password=hash_password(user.password),
        role=user.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {"message": "User registered"}

@router.post("/login", response_model=Token)
def login(data: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == data.email).first()
    if not user or not verify_password(data.password, user.password):
        raise HTTPException(status_code=400, detail="Invalid credentials")
    token = create_access_token({"sub": str(user.id)})
    return {"access_token": token, "token_type": "bearer", "role": user.role }



@router.post("/book-room")
def book_room(
    data: BookingCreate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    if data.end_date < data.start_date:
        raise HTTPException(status_code=400, detail="Invalid date range")

    room = db.query(Room).filter(Room.id == data.room_id).first()
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    if not room.is_available:
        raise HTTPException(status_code=400, detail="Room is not available")

    # Check overlap
    conflict = db.query(Booking).filter(
        Booking.room_id == data.room_id,
        Booking.start_date <= data.end_date,
        Booking.end_date >= data.start_date
    ).first()
    if conflict:
        raise HTTPException(status_code=400, detail="Room already booked for selected dates")

    otp = str(random.randint(100000, 999999))

    booking = Booking(
        user_id=user.id,
        room_id=data.room_id,
        start_date=data.start_date,
        end_date=data.end_date,
        status="Pending",
        is_offline=False,
        otp=otp
    )
    db.add(booking)

    # Mark room as unavailable
    room.is_available = False

    db.commit()
    db.refresh(booking)

    return {
        "message": "Booking submitted. OTP generated.",
        "booking_id": booking.id,
        "otp_demo": otp  # Remove this in production
    }
@router.get("/user/my-bookings", response_model=List[BookingOut])
def get_my_bookings(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    bookings = db.query(Booking).filter(Booking.user_id == current_user.id).all()
    return bookings

@router.get("/user/{user_id}/bookings", response_model=List[BookingOut])
def get_bookings_by_user_id(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    bookings = db.query(Booking).filter(Booking.user_id == user_id).all()
    return bookings

@router.post("/feedback")
def give_feedback(data: FeedbackCreate, db: Session = Depends(get_db), user: User = Depends()):
    fb = Feedback(user_id=user.id, message=data.message, rating=data.rating)
    db.add(fb)
    db.commit()
    return {"message": "Feedback submitted."}

@router.post("/request-service")
def request_service(data: ServiceRequestCreate, db: Session = Depends(get_db)):
    service = ServiceRequest(**data.dict())
    db.add(service)
    db.commit()
    return {"message": "Service request submitted."}