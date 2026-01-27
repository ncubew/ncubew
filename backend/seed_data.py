import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from auth import get_password_hash
from datetime import datetime
import os
from dotenv import load_dotenv

load_dotenv()

async def seed_database():
    client = AsyncIOMotorClient(os.environ['MONGO_URL'])
    db = client[os.environ['DB_NAME']]
    
    await db.products.delete_many({})
    await db.admin_users.delete_many({})
    
    products = [
        {
            "id": "prod_9kg_cylinder",
            "name": "9KG Gas Cylinder",
            "category": "Gas Cylinders",
            "description": "Standard 9KG LPG gas cylinder for home use. Perfect for small households.",
            "price": 350.00,
            "stock": 50,
            "size": "9KG",
            "image_url": "https://images.pexels.com/photos/35382734/pexels-photo-35382734.jpeg?auto=compress&cs=tinysrgb&w=600",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_12kg_cylinder",
            "name": "12KG Gas Cylinder",
            "category": "Gas Cylinders",
            "description": "12KG LPG gas cylinder. Ideal for medium-sized families.",
            "price": 420.00,
            "stock": 40,
            "size": "12KG",
            "image_url": "https://images.pexels.com/photos/35382734/pexels-photo-35382734.jpeg?auto=compress&cs=tinysrgb&w=600",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_14kg_cylinder",
            "name": "14KG Gas Cylinder",
            "category": "Gas Cylinders",
            "description": "14KG LPG gas cylinder for larger households.",
            "price": 490.00,
            "stock": 35,
            "size": "14KG",
            "image_url": "https://images.pexels.com/photos/29848733/pexels-photo-29848733.jpeg?auto=compress&cs=tinysrgb&w=600",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_19kg_cylinder",
            "name": "19KG Gas Cylinder",
            "category": "Gas Cylinders",
            "description": "19KG LPG gas cylinder for heavy usage and commercial applications.",
            "price": 650.00,
            "stock": 30,
            "size": "19KG",
            "image_url": "https://images.pexels.com/photos/29848733/pexels-photo-29848733.jpeg?auto=compress&cs=tinysrgb&w=600",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_48kg_cylinder",
            "name": "48KG Industrial Gas Cylinder",
            "category": "Gas Cylinders",
            "description": "Large 48KG industrial LPG gas cylinder for commercial use.",
            "price": 1450.00,
            "stock": 15,
            "size": "48KG",
            "image_url": "https://images.pexels.com/photos/29848733/pexels-photo-29848733.jpeg?auto=compress&cs=tinysrgb&w=600",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_2plate_stove",
            "name": "2-Plate Gas Stove",
            "category": "Stoves",
            "description": "Compact 2-plate gas stove perfect for small kitchens.",
            "price": 850.00,
            "stock": 25,
            "image_url": "https://images.unsplash.com/photo-1607324772107-8ad6740ca195?w=600&q=80",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_4plate_stove",
            "name": "4-Plate Gas Stove",
            "category": "Stoves",
            "description": "Full-size 4-plate gas stove with oven for complete cooking needs.",
            "price": 3500.00,
            "stock": 10,
            "image_url": "https://images.pexels.com/photos/6937450/pexels-photo-6937450.jpeg?auto=compress&cs=tinysrgb&w=600",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_gas_heater",
            "name": "Gas Heater",
            "category": "Heaters",
            "description": "Portable gas heater for effective room heating during cold weather.",
            "price": 1200.00,
            "stock": 20,
            "image_url": "https://images.unsplash.com/photo-1766634001776-7daea82912f0?w=600&q=80",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_firewood",
            "name": "Premium Firewood (20KG)",
            "category": "Firewood",
            "description": "Dry seasoned firewood perfect for braais and fireplaces.",
            "price": 180.00,
            "stock": 100,
            "image_url": "https://images.pexels.com/photos/12470183/pexels-photo-12470183.jpeg?auto=compress&cs=tinysrgb&w=600",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_charcoal",
            "name": "Charcoal (5KG)",
            "category": "Charcoal",
            "description": "High-quality charcoal for braais and outdoor cooking.",
            "price": 120.00,
            "stock": 80,
            "image_url": "https://images.unsplash.com/photo-1605642963314-37b99368c414?w=600&q=80",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        }
    ]
    
    await db.products.insert_many(products)
    print(f"Inserted {len(products)} products")
    
    admin_user = {
        "username": "admin",
        "email": "admin@glorygas.co.za",
        "hashed_password": get_password_hash("admin123"),
        "created_at": datetime.utcnow().isoformat()
    }
    
    await db.admin_users.insert_one(admin_user)
    print("Created admin user (username: admin, password: admin123)")
    
    client.close()
    print("Database seeded successfully!")

if __name__ == "__main__":
    asyncio.run(seed_database())
