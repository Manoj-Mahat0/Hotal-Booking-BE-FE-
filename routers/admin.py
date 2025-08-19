from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, joinedload
from auth import get_db, get_current_user
from models import FoodItem, FoodOrder, FoodOrderItem, Room, Booking, RoomImage, ServiceRequest, ServiceType, User, BookingService, Booking, ServiceType
from schemas import BookingServiceCreate, BookingSchema, BookingStatusUpdate, FoodItemSchema, OTPVerify, OfflineBookingCreate, OrderItemSchema, RoomCreate, ServiceRequestCreate, ServiceTypeCreate, ServiceTypeOut, ServiceTypeUpdate, UpdateFoodItemSchema
from datetime import date, datetime
from typing import List
from schemas import RoomOut  # We'll define this below
from fastapi import File, UploadFile, Form
import shutil
import os
from uuid import uuid4
import random
import pytz

router = APIRouter()

# ✅ Role checker
def admin_required(user: User = Depends(get_current_user)):
    if user.role != "ADMIN":
        raise HTTPException(status_code=403, detail="Admin access required")
    return user



UPLOAD_DIR = "media/rooms"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/room", response_model=RoomOut)
async def add_room(
    room_number: str = Form(...),
    type: str = Form(...),
    price: int = Form(...),
    description: str = Form(...),
    images: List[UploadFile] = File(...),
    db: Session = Depends(get_db),
    user: User = Depends(admin_required)
):
    room = Room(room_number=room_number, type=type, price=price, description=description)
    db.add(room)
    db.commit()
    db.refresh(room)

    # Save uploaded images
    for image in images:
        filename = f"{uuid4().hex}_{image.filename}"
        file_path = os.path.join(UPLOAD_DIR, filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)

        img_url = f"/media/rooms/{filename}"
        db_image = RoomImage(url=img_url, room_id=room.id)
        db.add(db_image)

    db.commit()
    db.refresh(room)
    return room


@router.get("/rooms", response_model=List[RoomOut])
def get_all_rooms(db: Session = Depends(get_db)):
    today = date.today()
    rooms = db.query(Room).options(joinedload(Room.images), joinedload(Room.bookings)).all()

    result = []
    for room in rooms:
        is_booked = any(
            booking.end_date >= today
            for booking in getattr(room, "bookings", [])
        )

        result.append({
            "id": room.id,
            "room_number": room.room_number,
            "type": room.type,
            "price": room.price,
            "description": room.description,
            "is_available": not is_booked,
            "images": room.images
        })

    return result


@router.put("/room/{room_id}")
def update_room(
    room_id: int,
    data: RoomCreate,
    db: Session = Depends(get_db),
    user: User = Depends(admin_required)
):
    room = db.query(Room).get(room_id)
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    for key, val in data.dict().items():
        setattr(room, key, val)
    db.commit()
    return {"message": "Room updated."}

@router.patch("/admin/booking/{booking_id}/status")
def update_booking_status(
    booking_id: int,
    data: BookingStatusUpdate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    
    booking.status = data.status
    db.commit()
    return {"message": "Booking status updated successfully"}

@router.post("/book-room/offline")
def book_room_offline(
    data: OfflineBookingCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(admin_required)
):
    from datetime import date

    # Validate date range
    if data.end_date < data.start_date:
        raise HTTPException(status_code=400, detail="Invalid date range")

    # Fetch room
    room = db.query(Room).filter(Room.id == data.room_id).first()
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")

    # Check room booking conflict (live check)
    conflict = db.query(Booking).filter(
        Booking.room_id == data.room_id,
        Booking.start_date <= data.end_date,
        Booking.end_date >= data.start_date
    ).first()
    if conflict:
        raise HTTPException(status_code=400, detail="Room already booked")

    # Fetch or create user
    if data.user_id:
        user = db.query(User).filter(User.id == data.user_id).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
    else:
        # Auto-create guest user
        user = User(
            name="Guest User",
            email=f"guest{random.randint(1000, 9999)}@hotel.local",
            password="guest",
            role="USER"
        )
        db.add(user)
        db.commit()
        db.refresh(user)

    # Create booking
    booking = Booking(
        user_id=user.id,
        room_id=data.room_id,
        start_date=data.start_date,
        end_date=data.end_date,
        status="Accepted",
        is_offline=True
    )
    db.add(booking)

    # Mark room as unavailable in DB
    room.is_available = False

    db.commit()
    db.refresh(booking)

    return {
        "message": "Offline booking created successfully.",
        "booking_id": booking.id,
        "user_id": user.id,
        "room_id": data.room_id,
        "room_availability": room.is_available
    }


@router.patch("/booking/{booking_id}/update-date")
def update_dates(
    booking_id: int,
    start: date,
    end: date,
    db: Session = Depends(get_db),
    user: User = Depends(admin_required)
):
    booking = db.query(Booking).get(booking_id)
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    booking.start_date = start
    booking.end_date = end
    db.commit()
    return {"message": "Booking dates updated."}




@router.post("/admin/verify-booking-otp")
def verify_booking_otp(
    data: OTPVerify,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_user)
):
    if admin.role != "ADMIN":
        raise HTTPException(status_code=403, detail="Admin access required")

    booking = db.query(Booking).filter(Booking.id == data.booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")

    if booking.otp != data.otp:
        raise HTTPException(status_code=400, detail="Invalid OTP")

    booking.status = "Accepted"
    booking.otp = None  # clear OTP after use
    db.commit()
    return {"message": "Booking verified and accepted."}

# Get all bookings for check-in management
@router.get("/admin/booking-summary")
def get_booking_summary(db: Session = Depends(get_db), admin: User = Depends(admin_required)):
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
            "is_offline": b.is_offline,
            "guest_photo": b.guest_photo,
            "checkin_time": b.checkin_time
        })

    return summary

# Check-in booking with photo
@router.post("/admin/booking/{booking_id}/checkin")
async def checkin_booking(
    booking_id: int,
    photo: UploadFile = File(...),
    db: Session = Depends(get_db),
    admin: User = Depends(admin_required)
):
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    
    if booking.status == "Checked In":
        raise HTTPException(status_code=400, detail="Booking already checked in")
    
    if booking.status not in ["Accepted", "Pending"]:
        raise HTTPException(status_code=400, detail="Booking cannot be checked in")

    # Create upload directory for guest photos
    UPLOAD_DIR = "media/guest_photos"
    os.makedirs(UPLOAD_DIR, exist_ok=True)

    # Save uploaded photo
    filename = f"{uuid4().hex}_{photo.filename}"
    file_path = os.path.join(UPLOAD_DIR, filename)
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(photo.file, buffer)

    photo_url = f"/media/guest_photos/{filename}"

    # Update booking with photo and check-in time
    ist = pytz.timezone("Asia/Kolkata")
    current_ist_time = datetime.now(ist)
    
    booking.status = "Checked In"
    booking.guest_photo = photo_url
    booking.checkin_time = current_ist_time

    db.commit()
    db.refresh(booking)

    return {
        "message": "Booking checked in successfully",
        "booking_id": booking.id,
        "guest_photo": photo_url,
        "checkin_time": current_ist_time.strftime("%Y-%m-%d %H:%M:%S")
    }

# ✅ Add a new service type
@router.post("/service", response_model=ServiceTypeOut)
def add_service_type(
    data: ServiceTypeCreate,
    db: Session = Depends(get_db),
    user: User = Depends(admin_required)
):
    existing = db.query(ServiceType).filter(ServiceType.name == data.name).first()
    if existing:
        raise HTTPException(status_code=400, detail="Service name already exists")
    service_type = ServiceType(name=data.name, charges=data.charges)
    db.add(service_type)
    db.commit()
    db.refresh(service_type)
    return service_type



# ✅ Get all service types
@router.get("/service", response_model=List[ServiceTypeOut])
def list_service_types(db: Session = Depends(get_db), user: User = Depends(admin_required)):
    return db.query(ServiceType).all()


# ✅ Update a service type
@router.put("/service/{service_type_id}")
def update_service_type(
    service_type_id: int,
    data: ServiceTypeUpdate,
    db: Session = Depends(get_db),
    user: User = Depends(admin_required)
):
    service_type = db.query(ServiceType).get(service_type_id)
    if not service_type:
        raise HTTPException(status_code=404, detail="Service type not found")

    if data.name:
        service_type.name = data.name
    if data.charges is not None:
        service_type.charges = data.charges
    if data.status:
        service_type.status = data.status

    db.commit()
    return {"message": "Service type updated successfully"}


# ✅ Delete a service type
@router.delete("/service/{service_type_id}")
def delete_service_type(
    service_type_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(admin_required)
):
    service_type = db.query(ServiceType).get(service_type_id)
    if not service_type:
        raise HTTPException(status_code=404, detail="Service type not found")

    db.delete(service_type)
    db.commit()
    return {"message": "Service type deleted successfully"}




@router.post("/booking/{booking_id}/add-service")
def add_service_to_booking(
    booking_id: int,
    data: BookingServiceCreate,
    db: Session = Depends(get_db),
    user: User = Depends(admin_required)
):
    # Ensure booking exists
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")

    # Ensure service type exists
    service = db.query(ServiceType).filter(ServiceType.id == data.service_type_id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Service type not found")

    # Create record
    bs = BookingService(
        booking_id=booking_id,
        service_type_id=data.service_type_id,
        quantity=data.quantity
    )
    db.add(bs)
    db.commit()
    return {"message": "Service added to booking"}



# Add food item
@router.post("/admin/food/add")
def add_food(item: FoodItemSchema, db: Session = Depends(get_db), user: User = Depends(admin_required)):
    food = FoodItem(**item.dict(), user_id=user.id)
    db.add(food)
    db.commit()
    db.refresh(food)
    return food

# View all food items
@router.get("/admin/food")
def view_food(db: Session = Depends(get_db)):
    return db.query(FoodItem).all()

# Update food item
@router.put("/admin/food/{item_id}")
def update_food(item_id: int, item: UpdateFoodItemSchema, db: Session = Depends(get_db), user: User = Depends(admin_required)):
    food = db.query(FoodItem).filter(FoodItem.id == item_id).first()
    if not food:
        raise HTTPException(status_code=404, detail="Food item not found")
    for key, value in item.dict(exclude_unset=True).items():
        setattr(food, key, value)
    db.commit()
    db.refresh(food)
    return food

# Delete food item
@router.delete("/admin/food/{item_id}")
def delete_food(item_id: int, db: Session = Depends(get_db), user: User = Depends(admin_required)):
    food = db.query(FoodItem).filter(FoodItem.id == item_id).first()
    if not food:
        raise HTTPException(status_code=404, detail="Food item not found")
    db.delete(food)
    db.commit()
    return {"message": "Food item deleted"}

# Place food order
@router.post("/admin/place-order")
def place_order(room_id: int, items: List[OrderItemSchema], db: Session = Depends(get_db), user: User = Depends(admin_required)):
    total = 0
    order = FoodOrder(room_id=room_id)
    db.add(order)
    db.commit()
    db.refresh(order)

    for item in items:
        food = db.query(FoodItem).filter(FoodItem.id == item.food_item_id).first()
        if not food:
            raise HTTPException(status_code=404, detail=f"Food item {item.food_item_id} not found")
        order_item = FoodOrderItem(order_id=order.id, food_item_id=item.food_item_id, quantity=item.quantity)
        total += food.price * item.quantity
        db.add(order_item)

    order.total_amount = total
    db.commit()
    db.refresh(order)
    return {"message": "Order placed", "order_id": order.id, "total": total}

# Cancel food order
@router.put("/admin/cancel-order/{order_id}")
def cancel_order(order_id: int, db: Session = Depends(get_db), user: User = Depends(admin_required)):
    order = db.query(FoodOrder).filter(FoodOrder.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    order.status = "Cancelled"
    db.commit()
    return {"message": "Order cancelled"}

# View orders for a room
@router.get("/admin/room/{room_id}/orders")
def get_room_orders(room_id: int, db: Session = Depends(get_db), user: User = Depends(admin_required)):
    orders = db.query(FoodOrder).filter(FoodOrder.room_id == room_id).all()
    if not orders:
        raise HTTPException(status_code=404, detail="No orders found for this room")
    
    order_items = []
    for order in orders:
        items = db.query(FoodOrderItem).filter(FoodOrderItem.order_id == order.id).all()
        order_items.append({
            "order_id": order.id,
            "total_amount": order.total_amount,
            "status": order.status,
            "items": [{"food_item_id": item.food_item_id, "quantity": item.quantity} for item in items]
        })
    
    return {"room_id": room_id, "orders": order_items}
