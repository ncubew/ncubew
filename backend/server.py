from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime, timezone, timedelta
from typing import List, Optional
from dotenv import load_dotenv
from pathlib import Path
import os
import logging
from bson import ObjectId
import httpx

from models import (
    Product, ProductCreate, Order, OrderCreate, Customer, CustomerCreate,
    Transaction, PaymentRequest, AdminUser, AdminLogin, Token, CartItem
)
from auth import verify_password, get_password_hash, create_access_token, verify_token
from utils import is_within_delivery_radius, calculate_distance
from yoco_service import YocoPaymentService

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title=\"Glory Gas & Accessories API\")
api_router = APIRouter(prefix=\"/api\")

yoco_service = YocoPaymentService()

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=[\"*\"],
    allow_headers=[\"*\"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

@api_router.get(\"/\")
async def root():
    return {\"message\": \"Glory Gas & Accessories API\", \"version\": \"1.0.0\"}

@api_router.get(\"/products\", response_model=List[Product])
async def get_products(category: Optional[str] = None):
    query = {} if not category else {\"category\": category}
    products = await db.products.find(query, {\"_id\": 0}).to_list(1000)
    for product in products:
        if 'created_at' in product and isinstance(product['created_at'], str):
            product['created_at'] = datetime.fromisoformat(product['created_at'])\n        if 'updated_at' in product and isinstance(product['updated_at'], str):
            product['updated_at'] = datetime.fromisoformat(product['updated_at'])\n    return products

@api_router.get(\"/products/{product_id}\", response_model=Product)
async def get_product(product_id: str):
    product = await db.products.find_one({\"id\": product_id}, {\"_id\": 0})
    if not product:
        raise HTTPException(status_code=404, detail=\"Product not found\")
    if 'created_at' in product and isinstance(product['created_at'], str):
        product['created_at'] = datetime.fromisoformat(product['created_at'])
    if 'updated_at' in product and isinstance(product['updated_at'], str):
        product['updated_at'] = datetime.fromisoformat(product['updated_at'])
    return product

@api_router.get(\"/categories\")
async def get_categories():
    categories = await db.products.distinct(\"category\")
    return {\"categories\": categories}

@api_router.post(\"/validate-delivery\")
async def validate_delivery(latitude: float, longitude: float):
    is_valid = is_within_delivery_radius(latitude, longitude)
    distance = calculate_distance(latitude, longitude)
    return {
        \"is_valid\": is_valid,
        \"distance_km\": round(distance, 2),
        \"max_radius_km\": 10,
        \"message\": \"Delivery available\" if is_valid else \"Outside delivery radius\"
    }

@api_router.post(\"/orders\", response_model=Order)
async def create_order(order_data: OrderCreate):
    if order_data.delivery_address.latitude and order_data.delivery_address.longitude:
        if not is_within_delivery_radius(order_data.delivery_address.latitude, order_data.delivery_address.longitude):
            raise HTTPException(status_code=400, detail=\"Delivery address is outside the 10KM delivery radius\")
    
    customer_doc = order_data.customer.model_dump()
    customer_doc['created_at'] = datetime.now(timezone.utc).isoformat()
    result = await db.customers.insert_one(customer_doc)
    customer_id = str(result.inserted_id)
    
    total_amount = sum(item.price * item.quantity for item in order_data.items)
    
    order_doc = {
        \"id\": str(ObjectId()),
        \"customer_id\": customer_id,
        \"customer_name\": order_data.customer.name,
        \"customer_email\": order_data.customer.email,
        \"customer_phone\": order_data.customer.phone,
        \"items\": [item.model_dump() for item in order_data.items],
        \"total_amount\": total_amount,
        \"delivery_address\": order_data.delivery_address.model_dump(),
        \"payment_status\": \"pending\",
        \"order_status\": \"pending\",
        \"created_at\": datetime.now(timezone.utc).isoformat(),
        \"updated_at\": datetime.now(timezone.utc).isoformat()
    }
    
    await db.orders.insert_one(order_doc)
    order_doc.pop('_id', None)
    
    order_doc['created_at'] = datetime.fromisoformat(order_doc['created_at'])
    order_doc['updated_at'] = datetime.fromisoformat(order_doc['updated_at'])
    
    return Order(**order_doc)

@api_router.get(\"/orders/{order_id}\", response_model=Order)
async def get_order(order_id: str):
    order = await db.orders.find_one({\"id\": order_id}, {\"_id\": 0})
    if not order:
        raise HTTPException(status_code=404, detail=\"Order not found\")
    
    if 'created_at' in order and isinstance(order['created_at'], str):
        order['created_at'] = datetime.fromisoformat(order['created_at'])
    if 'updated_at' in order and isinstance(order['updated_at'], str):
        order['updated_at'] = datetime.fromisoformat(order['updated_at'])
    
    return Order(**order)

@api_router.post(\"/payments/process\")
async def process_payment(payment_req: PaymentRequest):
    try:
        if payment_req.amount < 200:
            raise HTTPException(status_code=400, detail=\"Minimum payment amount is R2.00\")
        
        order = await db.orders.find_one({\"id\": payment_req.order_id}, {\"_id\": 0})
        if not order:
            raise HTTPException(status_code=404, detail=\"Order not found\")
        
        transaction_data = {
            \"id\": str(ObjectId()),
            \"order_id\": payment_req.order_id,
            \"amount\": payment_req.amount,
            \"currency\": \"ZAR\",
            \"status\": \"processing\",
            \"created_at\": datetime.now(timezone.utc).isoformat(),
            \"updated_at\": datetime.now(timezone.utc).isoformat(),
        }
        
        await db.transactions.insert_one(transaction_data)
        
        payment_result = await yoco_service.process_payment(
            token=payment_req.token,
            amount=payment_req.amount,
            currency=\"ZAR\",
            customer_email=payment_req.customer_email,
            metadata={
                \"order_id\": payment_req.order_id,
                \"customer_name\": payment_req.customer_name,
            },
        )
        
        update_data = {\"updated_at\": datetime.now(timezone.utc).isoformat()}
        
        if payment_result.get(\"success\"):
            update_data[\"status\"] = \"completed\"
            update_data[\"yoco_transaction_id\"] = payment_result.get(\"transaction_id\")
            
            await db.orders.update_one(\n                {\"id\": payment_req.order_id},\n                {\"$set\": {\"payment_status\": \"completed\", \"order_status\": \"processing\", \"updated_at\": datetime.now(timezone.utc).isoformat()}}\n            )
            
            whatsapp_message = f\"New order received! Order ID: {payment_req.order_id}. Customer: {payment_req.customer_name}\"
            logger.info(f\"WhatsApp notification: {whatsapp_message}\")\n        else:\n            update_data[\"status\"] = \"failed\"\n            update_data[\"error_message\"] = payment_result.get(\"error\")\n        \n        await db.transactions.update_one(\n            {\"id\": transaction_data[\"id\"]},\n            {\"$set\": update_data}\n        )\n        \n        if payment_result.get(\"success\"):\n            return {\n                \"success\": True,\n                \"message\": \"Payment processed successfully\",\n                \"transaction_id\": transaction_data[\"id\"],\n                \"amount\": payment_req.amount,\n            }\n        else:\n            raise HTTPException(\n                status_code=402,\n                detail=payment_result.get(\"error\", \"Payment processing failed\")\n            )\n\n    except HTTPException:\n        raise\n    except Exception as e:\n        logger.error(f\"Payment processing error: {str(e)}\")\n        raise HTTPException(\n            status_code=500,\n            detail=\"An error occurred during payment processing\"\n        )

@api_router.post(\"/admin/login\", response_model=Token)
async def admin_login(credentials: AdminLogin):
    admin = await db.admin_users.find_one({\"username\": credentials.username})\n    if not admin or not verify_password(credentials.password, admin[\"hashed_password\"]):\n        raise HTTPException(\n            status_code=status.HTTP_401_UNAUTHORIZED,\n            detail=\"Incorrect username or password\",\n        )\n    \n    access_token = create_access_token(data={\"sub\": credentials.username})\n    return {\"access_token\": access_token, \"token_type\": \"bearer\"}

@api_router.post(\"/admin/products\", response_model=Product)\nasync def create_product(product: ProductCreate, username: str = Depends(verify_token)):\n    product_doc = product.model_dump()\n    product_doc['id'] = str(ObjectId())\n    product_doc['created_at'] = datetime.now(timezone.utc).isoformat()\n    product_doc['updated_at'] = datetime.now(timezone.utc).isoformat()\n    \n    await db.products.insert_one(product_doc)\n    product_doc.pop('_id', None)\n    \n    product_doc['created_at'] = datetime.fromisoformat(product_doc['created_at'])\n    product_doc['updated_at'] = datetime.fromisoformat(product_doc['updated_at'])\n    \n    return Product(**product_doc)\n\n@api_router.put(\"/admin/products/{product_id}\", response_model=Product)\nasync def update_product(product_id: str, product: ProductCreate, username: str = Depends(verify_token)):\n    product_doc = product.model_dump()\n    product_doc['updated_at'] = datetime.now(timezone.utc).isoformat()\n    \n    result = await db.products.update_one(\n        {\"id\": product_id},\n        {\"$set\": product_doc}\n    )\n    \n    if result.matched_count == 0:\n        raise HTTPException(status_code=404, detail=\"Product not found\")\n    \n    updated_product = await db.products.find_one({\"id\": product_id}, {\"_id\": 0})\n    if 'created_at' in updated_product and isinstance(updated_product['created_at'], str):\n        updated_product['created_at'] = datetime.fromisoformat(updated_product['created_at'])\n    if 'updated_at' in updated_product and isinstance(updated_product['updated_at'], str):\n        updated_product['updated_at'] = datetime.fromisoformat(updated_product['updated_at'])\n    \n    return Product(**updated_product)\n\n@api_router.delete(\"/admin/products/{product_id}\")\nasync def delete_product(product_id: str, username: str = Depends(verify_token)):\n    result = await db.products.delete_one({\"id\": product_id})\n    if result.deleted_count == 0:\n        raise HTTPException(status_code=404, detail=\"Product not found\")\n    return {\"message\": \"Product deleted successfully\"}\n\n@api_router.get(\"/admin/orders\", response_model=List[Order])\nasync def get_all_orders(username: str = Depends(verify_token)):\n    orders = await db.orders.find({}, {\"_id\": 0}).sort(\"created_at\", -1).to_list(1000)\n    for order in orders:\n        if 'created_at' in order and isinstance(order['created_at'], str):\n            order['created_at'] = datetime.fromisoformat(order['created_at'])\n        if 'updated_at' in order and isinstance(order['updated_at'], str):\n            order['updated_at'] = datetime.fromisoformat(order['updated_at'])\n    return orders\n\n@api_router.put(\"/admin/orders/{order_id}/status\")\nasync def update_order_status(order_id: str, order_status: str, username: str = Depends(verify_token)):\n    result = await db.orders.update_one(\n        {\"id\": order_id},\n        {\"$set\": {\"order_status\": order_status, \"updated_at\": datetime.now(timezone.utc).isoformat()}}\n    )\n    \n    if result.matched_count == 0:\n        raise HTTPException(status_code=404, detail=\"Order not found\")\n    \n    return {\"message\": \"Order status updated successfully\"}\n\n@api_router.get(\"/admin/customers\", response_model=List[Customer])\nasync def get_customers(username: str = Depends(verify_token)):\n    customers = await db.customers.find({}, {\"_id\": 0}).to_list(1000)\n    for customer in customers:\n        if 'created_at' in customer and isinstance(customer['created_at'], str):\n            customer['created_at'] = datetime.fromisoformat(customer['created_at'])\n    return customers\n\napp.include_router(api_router)\n\n@app.on_event(\"shutdown\")\nasync def shutdown_db_client():\n    client.close()\n