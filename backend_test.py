import requests
import sys
import json
from datetime import datetime

class GloryGasAPITester:
    def __init__(self, base_url="https://glory-energy.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        if headers:
            test_headers.update(headers)
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                self.test_results.append({"test": name, "status": "PASSED", "response_code": response.status_code})
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.test_results.append({"test": name, "status": "FAILED", "expected": expected_status, "actual": response.status_code, "response": response.text[:200]})

            try:
                response_data = response.json() if response.content else {}
            except:
                response_data = {}
                
            return success, response_data

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.test_results.append({"test": name, "status": "ERROR", "error": str(e)})
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_get_products(self):
        """Test get all products"""
        success, response = self.run_test("Get All Products", "GET", "products", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} products")
            return True, response
        return False, []

    def test_get_categories(self):
        """Test get categories"""
        return self.run_test("Get Categories", "GET", "categories", 200)

    def test_get_single_product(self, product_id):
        """Test get single product by ID"""
        return self.run_test(f"Get Product {product_id}", "GET", f"products/{product_id}", 200)

    def test_validate_delivery_valid(self):
        """Test delivery validation with valid coordinates (within 10KM of Roodepoort)"""
        # Coordinates close to Roodepoort (within 10KM)
        url = f"{self.base_url}/validate-delivery?latitude=-26.1625&longitude=27.8717"
        
        self.tests_run += 1
        print(f"\n🔍 Testing Validate Delivery (Valid)...")
        print(f"   URL: {url}")
        
        try:
            response = requests.post(url, timeout=10)
            success = response.status_code == 200
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                self.test_results.append({"test": "Validate Delivery (Valid)", "status": "PASSED", "response_code": response.status_code})
            else:
                print(f"❌ Failed - Expected 200, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.test_results.append({"test": "Validate Delivery (Valid)", "status": "FAILED", "expected": 200, "actual": response.status_code, "response": response.text[:200]})
            
            try:
                response_data = response.json() if response.content else {}
            except:
                response_data = {}
                
            return success, response_data
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.test_results.append({"test": "Validate Delivery (Valid)", "status": "ERROR", "error": str(e)})
            return False, {}

    def test_validate_delivery_invalid(self):
        """Test delivery validation with invalid coordinates (outside 10KM)"""
        # Coordinates far from Roodepoort (outside 10KM)
        url = f"{self.base_url}/validate-delivery?latitude=-26.2500&longitude=28.0000"
        
        self.tests_run += 1
        print(f"\n🔍 Testing Validate Delivery (Invalid)...")
        print(f"   URL: {url}")
        
        try:
            response = requests.post(url, timeout=10)
            success = response.status_code == 200
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                self.test_results.append({"test": "Validate Delivery (Invalid)", "status": "PASSED", "response_code": response.status_code})
            else:
                print(f"❌ Failed - Expected 200, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.test_results.append({"test": "Validate Delivery (Invalid)", "status": "FAILED", "expected": 200, "actual": response.status_code, "response": response.text[:200]})
            
            try:
                response_data = response.json() if response.content else {}
            except:
                response_data = {}
                
            return success, response_data
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.test_results.append({"test": "Validate Delivery (Invalid)", "status": "ERROR", "error": str(e)})
            return False, {}

    def test_create_order(self, products):
        """Test order creation"""
        if not products:
            print("❌ No products available for order test")
            return False, {}
            
        # Use first product for test order
        product = products[0]
        product_id = product.get("id") or product.get("_id")
        order_data = {
            "customer": {
                "name": "Test Customer",
                "email": "test@example.com",
                "phone": "+27123456789"
            },
            "items": [
                {
                    "product_id": product_id,
                    "name": product["name"],
                    "price": product["price"],
                    "quantity": 1
                }
            ],
            "delivery_address": {
                "street": "123 Test Street",
                "city": "Roodepoort",
                "postal_code": "1724",
                "latitude": -26.1625,
                "longitude": 27.8717
            }
        }
        return self.run_test("Create Order", "POST", "orders", 200, order_data)

    def test_get_order(self, order_id):
        """Test get order by ID"""
        return self.run_test(f"Get Order {order_id}", "GET", f"orders/{order_id}", 200)

def main():
    print("🚀 Starting Glory Gas & Accessories API Tests")
    print("=" * 50)
    
    # Setup
    tester = GloryGasAPITester()
    
    # Test basic endpoints
    tester.test_root_endpoint()
    
    # Test products endpoints
    success, products = tester.test_get_products()
    tester.test_get_categories()
    
    # Test single product if products exist
    if products and len(products) > 0:
        product_id = products[0].get("id") or products[0].get("_id")
        if product_id:
            tester.test_get_single_product(product_id)
        else:
            print("⚠️  No product ID found for single product test")
    else:
        print("⚠️  No products found for single product test")
    
    # Test delivery validation
    tester.test_validate_delivery_valid()
    tester.test_validate_delivery_invalid()
    
    # Test order creation and retrieval
    if products:
        success, order_response = tester.test_create_order(products)
        if success and "id" in order_response:
            tester.test_get_order(order_response["id"])
    else:
        print("⚠️  No products found for order test")
    
    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 Final Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print("❌ Some tests failed")
        print("\nFailed Tests:")
        for result in tester.test_results:
            if result["status"] in ["FAILED", "ERROR"]:
                print(f"  - {result['test']}: {result.get('error', result.get('response', 'Unknown error'))}")
        return 1

if __name__ == "__main__":
    sys.exit(main())