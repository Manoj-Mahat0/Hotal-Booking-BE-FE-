from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from auth import get_db, get_current_user
from sqlalchemy.orm import joinedload
from datetime import datetime
import pytz
from models import Booking, User, Room
from routers.admin import admin_required

router = APIRouter()

@router.get("/user")
def user_bookings(db: Session = Depends(get_db), user = Depends(get_current_user)):
    bookings = db.query(Booking).filter(Booking.user_id == user.id).all()
    return bookings

@router.get("/admin")
def all_bookings(db: Session = Depends(get_db)):
    return db.query(Booking).all()



@router.get("/booking-summary")
def get_booking_summary(db: Session = Depends(get_db), user: User = Depends(admin_required)):
    bookings = db.query(Booking).options(joinedload(Booking.user), joinedload(Booking.room)).all()
    
    summary = []
    for b in bookings:
        num_days = (b.end_date - b.start_date).days or 1
        total_cost = num_days * b.room.price

        summary.append({
            "booking_id": b.id,
            "user": {
                "id": b.user.id,
                "name": b.user.name,
                "email": b.user.email
            },
            "room": {
                "id": b.room.id,
                "room_number": b.room.room_number,
                "type": b.room.type,
                "price_per_day": b.room.price
            },
            "checkin_date": b.start_date,
            "checkout_date": b.end_date,
            "total_days": num_days,
            "total_cost": total_cost,
            "status": b.status,
            "is_offline": b.is_offline
        })

    return summary



@router.patch("/booking/{booking_id}/checkout")
def checkout_booking(
    booking_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(admin_required)
):
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")

    if booking.status == "Checked Out":
        raise HTTPException(status_code=400, detail="Booking already checked out")

    # Use IST time
    ist = pytz.timezone("Asia/Kolkata")
    current_ist_time = datetime.now(ist)

    booking.status = "Checked Out"
    booking.checkout_time = current_ist_time

    # Optionally make room available again
    booking.room.is_available = True

    db.commit()

    return {
        "message": "Booking checked out successfully",
        "booking_id": booking.id,
        "checkout_time": current_ist_time.strftime("%Y-%m-%d %H:%M:%S")  # IST time in string format
    }
