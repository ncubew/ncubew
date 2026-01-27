from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List
from datetime import datetime
from bson import ObjectId

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError(f"Invalid objectid: {v}")
        return ObjectId(v)

    @classmethod
    def __modify_schema__(cls, field_schema):
        field_schema.update(type="string")

class Product(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    name: str
    category: str
    description: str
    price: float
    stock: int
    image_url: str
    size: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class ProductCreate(BaseModel):
    name: str
    category: str
    description: str
    price: float
    stock: int
    image_url: str
    size: Optional[str] = None

class CartItem(BaseModel):
    product_id: str
    quantity: int
    price: float

class DeliveryAddress(BaseModel):
    street: str
    city: str
    postal_code: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None

class Customer(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    name: str
    email: EmailStr
    phone: str
    address: Optional[DeliveryAddress] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class CustomerCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    address: Optional[DeliveryAddress] = None

class Order(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    customer_id: str
    customer_name: str
    customer_email: str
    customer_phone: str
    items: List[CartItem]
    total_amount: float
    delivery_address: DeliveryAddress
    payment_status: str = "pending"
    payment_method: Optional[str] = "Cash on Delivery"
    order_status: str = "pending"
    transaction_id: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class OrderCreate(BaseModel):
    customer: CustomerCreate
    items: List[CartItem]
    delivery_address: DeliveryAddress
    payment_method: Optional[str] = "Cash on Delivery"

class Transaction(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    order_id: str
    amount: int
    currency: str = "ZAR"
    status: str = "pending"
    yoco_transaction_id: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    error_message: Optional[str] = None

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class PaymentRequest(BaseModel):
    token: str
    order_id: str
    amount: int
    customer_email: str
    customer_name: str

class AdminUser(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    username: str
    email: EmailStr
    hashed_password: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class AdminLogin(BaseModel):
    username: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
