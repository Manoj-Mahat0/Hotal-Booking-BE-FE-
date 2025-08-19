from fastapi import Depends, HTTPException, status
from fastapi.security import APIKeyHeader
from jose import JWTError, jwt
from sqlalchemy.orm import Session
from models import User
from database import SessionLocal

# JWT config
SECRET_KEY = "supersecretkey"
ALGORITHM = "HS256"

# Extract Authorization header
oauth2_scheme = APIKeyHeader(name="Authorization")

# DB session generator
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Extract and validate token
def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    if token.startswith("Bearer "):
        token = token[7:]  # remove "Bearer "
    # Auto-handle raw token too (fallback)
    elif len(token.split(".")) == 3:
        pass  # Assume it's a raw JWT
    else:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid Authorization header format.",
        )

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: int = int(payload.get("sub"))
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token payload.")
    except (JWTError, ValueError):
        raise HTTPException(status_code=401, detail="Token decode failed.")

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found.")
    return user
