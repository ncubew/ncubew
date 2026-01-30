import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime
import os
from dotenv import load_dotenv

load_dotenv()

async def add_accessories():
    client = AsyncIOMotorClient(os.environ['MONGO_URL'])
    db = client[os.environ['DB_NAME']]
    
    # New accessories and parts products
    accessories = [
        {
            "id": "prod_hosetail_female_half",
            "name": "1/2\" Female Hosetail with Washer (Aluminium)",
            "category": "Accessories",
            "description": "High-quality aluminium female hosetail fitting with rubber washer. 1/2 inch thread for secure gas hose connections. Durable and corrosion-resistant.",
            "price": 45.00,
            "stock": 50,
            "sku": "Tail202-1",
            "image_url": "https://customer-assets.emergentagent.com/job_glory-energy/artifacts/etq67yra_alum-hosetail.jpg",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_gas_regulator_std",
            "name": "Standard Gas Regulator (Low Pressure)",
            "category": "Accessories",
            "description": "SABS approved low-pressure gas regulator for domestic use. Suitable for stoves, heaters, and other gas appliances. 2.8kPa output pressure.",
            "price": 185.00,
            "stock": 35,
            "sku": "REG-001",
            "image_url": "https://images.unsplash.com/photo-1694532438941-06bb0d95dae5?w=600&q=80",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_gas_hose_1m",
            "name": "Gas Hose 1 Metre (Flexible)",
            "category": "Accessories",
            "description": "Flexible LPG gas hose, 1 metre length. High-quality rubber construction with textile reinforcement. SABS approved for safe gas connections.",
            "price": 95.00,
            "stock": 80,
            "sku": "HOSE-1M",
            "image_url": "https://images.pexels.com/photos/28101094/pexels-photo-28101094.jpeg?auto=compress&cs=tinysrgb&w=600",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_gas_hose_2m",
            "name": "Gas Hose 2 Metre (Flexible)",
            "category": "Accessories",
            "description": "Flexible LPG gas hose, 2 metre length. Maximum approved length for flexible gas connections. SABS approved with reinforced construction.",
            "price": 165.00,
            "stock": 60,
            "sku": "HOSE-2M",
            "image_url": "https://images.pexels.com/photos/28101094/pexels-photo-28101094.jpeg?auto=compress&cs=tinysrgb&w=600",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_hose_clips",
            "name": "Hose Clips (Pair)",
            "category": "Accessories",
            "description": "Stainless steel hose clips for securing gas hoses to fittings. Prevents leaks and ensures safe connections. Sold as a pair.",
            "price": 25.00,
            "stock": 120,
            "sku": "CLIP-002",
            "image_url": "https://images.pexels.com/photos/35634634/pexels-photo-35634634.jpeg?auto=compress&cs=tinysrgb&w=600",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_male_hosetail",
            "name": "Male Hosetail Fitting (Brass)",
            "category": "Accessories",
            "description": "Brass male hosetail fitting for gas hose connections. Durable brass construction for long-lasting performance. Various thread sizes available.",
            "price": 55.00,
            "stock": 45,
            "sku": "TAIL-M01",
            "image_url": "https://images.pexels.com/photos/8943269/pexels-photo-8943269.jpeg?auto=compress&cs=tinysrgb&w=600",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_cylinder_cap",
            "name": "Gas Cylinder Safety Cap",
            "category": "Accessories",
            "description": "Protective safety cap for gas cylinder valves. Prevents damage and contamination when cylinder is not in use. Fits standard cylinders.",
            "price": 35.00,
            "stock": 75,
            "sku": "CAP-001",
            "image_url": "https://customer-assets.emergentagent.com/job_glory-energy/artifacts/y738vtgy_9kg%20cylinder.png",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_soap_solution",
            "name": "Leak Detection Solution (Soap)",
            "category": "Accessories",
            "description": "Professional leak detection solution for testing gas connections. Creates bubbles at leak points for easy identification. 500ml bottle.",
            "price": 65.00,
            "stock": 40,
            "sku": "LEAK-001",
            "image_url": "https://images.unsplash.com/photo-1603577892375-f05581d44e29?w=600&q=80",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_gas_valve",
            "name": "Inline Gas Valve (Brass)",
            "category": "Accessories",
            "description": "Brass inline shut-off valve for gas lines. Allows easy isolation of gas supply for maintenance or emergencies. Quarter-turn operation.",
            "price": 125.00,
            "stock": 30,
            "sku": "VALVE-001",
            "image_url": "https://images.pexels.com/photos/7937292/pexels-photo-7937292.jpeg?auto=compress&cs=tinysrgb&w=600",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_rubber_washers",
            "name": "Rubber Washers (Pack of 5)",
            "category": "Accessories",
            "description": "Replacement rubber washers for gas fittings. Ensures leak-free connections. High-quality rubber suitable for LPG. Pack of 5.",
            "price": 30.00,
            "stock": 100,
            "sku": "WASH-005",
            "image_url": "https://customer-assets.emergentagent.com/job_glory-energy/artifacts/etq67yra_alum-hosetail.jpg",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_thermocouple",
            "name": "Universal Thermocouple (600mm)",
            "category": "Accessories",
            "description": "Universal replacement thermocouple for gas appliances. 600mm length suitable for most stoves and heaters. Safety device that cuts gas if flame goes out.",
            "price": 145.00,
            "stock": 25,
            "sku": "THERMO-600",
            "image_url": "https://images.unsplash.com/photo-1700604430621-b7cb34f5bed3?w=600&q=80",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_stove_burner",
            "name": "Gas Stove Burner Head (Replacement)",
            "category": "Accessories",
            "description": "Replacement burner head for gas stoves. Cast iron construction for even heat distribution. Compatible with most standard gas stoves.",
            "price": 175.00,
            "stock": 20,
            "sku": "BURN-001",
            "image_url": "https://images.unsplash.com/photo-1631947419845-35c302249599?w=600&q=80",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_pressure_gauge",
            "name": "Gas Pressure Gauge (Test Gauge)",
            "category": "Accessories",
            "description": "Pressure test gauge for checking gas system pressure. Essential for installers and maintenance. Measures 0-5000 Pa range.",
            "price": 285.00,
            "stock": 15,
            "sku": "GAUGE-001",
            "image_url": "https://images.unsplash.com/photo-1694532438941-06bb0d95dae5?w=600&q=80",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_gas_detector",
            "name": "Gas Leak Detector (Electronic)",
            "category": "Accessories",
            "description": "Electronic gas leak detector with audio and visual alarms. Battery operated. Detects LPG, natural gas, and other combustible gases. Essential safety device.",
            "price": 495.00,
            "stock": 12,
            "sku": "DETECT-001",
            "image_url": "https://images.unsplash.com/photo-1603577892375-f05581d44e29?w=600&q=80",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        },
        {
            "id": "prod_pilot_assembly",
            "name": "Pilot Light Assembly (Universal)",
            "category": "Accessories",
            "description": "Universal pilot light assembly for gas appliances. Includes thermocouple and igniter. Suitable for heaters and some stoves.",
            "price": 225.00,
            "stock": 18,
            "sku": "PILOT-001",
            "image_url": "https://images.unsplash.com/photo-1700604430621-b7cb34f5bed3?w=600&q=80",
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        }
    ]
    
    # Insert accessories
    for accessory in accessories:
        # Check if product already exists
        existing = await db.products.find_one({"id": accessory["id"]})
        if existing:
            print(f"Product {accessory['name']} already exists, updating...")
            await db.products.update_one(
                {"id": accessory["id"]},
                {"$set": accessory}
            )
        else:
            await db.products.insert_one(accessory)
            print(f"Added: {accessory['name']}")
    
    print(f"\n✅ Successfully added/updated {len(accessories)} accessories and parts!")
    
    # Show category breakdown
    accessories_count = await db.products.count_documents({"category": "Accessories"})
    print(f"\nTotal products in 'Accessories' category: {accessories_count}")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(add_accessories())
