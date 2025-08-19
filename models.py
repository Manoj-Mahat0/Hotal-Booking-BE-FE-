from typing import Optional
from sqlalchemy import Column, DateTime, Float, Integer, String, ForeignKey, Date, Boolean, Text, Enum
from sqlalchemy.orm import relationship
from database import Base
import enum
from pip._vendor.rich import status

class RoleEnum(str, enum.Enum):
    ADMIN = "ADMIN"
    USER = "USER"

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100))  # ✅ Length added
    email = Column(String(100), unique=True)  # ✅ Length added
    password = Column(String(200))  # ✅ Length added
    role = Column(Enum(RoleEnum))

class Room(Base):
    __tablename__ = "rooms"
    id = Column(Integer, primary_key=True, index=True)
    room_number = Column(String(100))
    type = Column(String(100))
    price = Column(Integer)
    description = Column(String(255))
    is_available = Column(Boolean, default=True)  # ✅ ADD THIS LINE


    images = relationship("RoomImage", back_populates="room", cascade="all, delete")
    bookings = relationship("Booking", back_populates="room", cascade="all, delete")  # ✅ Add this


class RoomImage(Base):
    __tablename__ = "room_images"
    id = Column(Integer, primary_key=True, index=True)
    url = Column(String(255))
    room_id = Column(Integer, ForeignKey("rooms.id"))

    room = relationship("Room", back_populates="images")

class Booking(Base):
    __tablename__ = "bookings"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    room_id = Column(Integer, ForeignKey("rooms.id"))
    start_date = Column(Date)
    end_date = Column(Date)
    status = Column(String(50), default="Pending")  # ✅ Length added
    is_offline = Column(Boolean, default=False)
    otp = Column(String(6), nullable=True)  # ✅ New field
    checkout_time = Column(DateTime, nullable=True)  # ✅ New field
    guest_photo = Column(String(500), nullable=True)  # ✅ New field for guest photo
    checkin_time = Column(DateTime, nullable=True)  # ✅ New field for check-in time



    user = relationship("User")
    room = relationship("Room")

class ServiceRequest(Base):
    __tablename__ = "service_requests"
    id = Column(Integer, primary_key=True, index=True)
    booking_id = Column(Integer, ForeignKey("bookings.id"))
    description = Column(Text)

    booking = relationship("Booking")

class Feedback(Base):
    __tablename__ = "feedback"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    message = Column(Text)
    rating = Column(Integer)

    user = relationship("User")

class ServiceType(Base):
    __tablename__ = "service_types"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), unique=True, nullable=False)
    charges = Column(Integer, nullable=False)  # ✅ Add this line
    status = Column(String(50), default="Active")  # ✅ Length added

class BookingService(Base):
    __tablename__ = "booking_services"
    id = Column(Integer, primary_key=True, index=True)
    booking_id = Column(Integer, ForeignKey("bookings.id"))
    service_type_id = Column(Integer, ForeignKey("service_types.id"))
    quantity = Column(Integer, default=1)

    booking = relationship("Booking")
    service_type = relationship("ServiceType")

class FoodItem(Base):
    __tablename__ = "food_items"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    price = Column(Float, nullable=False)
    description = Column(String(255))
    user_id = Column(Integer, ForeignKey("users.id"))



class FoodOrder(Base):
    __tablename__ = "food_orders"
    id = Column(Integer, primary_key=True)
    room_id = Column(Integer)
    total_amount = Column(Float)
    status = Column(String(50), default="Placed")  # Placed, Cancelled

class FoodOrderItem(Base):
    __tablename__ = "food_order_items"
    id = Column(Integer, primary_key=True)
    order_id = Column(Integer, ForeignKey("food_orders.id"))
    food_item_id = Column(Integer, ForeignKey("food_items.id"))
    quantity = Column(Integer)

