from geopy.distance import geodesic

BUSINESS_LOCATION = (-26.1468, 27.8826)
MAX_DELIVERY_RADIUS_KM = 10

def calculate_distance(lat: float, lon: float) -> float:
    customer_location = (lat, lon)
    distance = geodesic(BUSINESS_LOCATION, customer_location).kilometers
    return distance

def is_within_delivery_radius(lat: float, lon: float) -> bool:
    distance = calculate_distance(lat, lon)
    return distance <= MAX_DELIVERY_RADIUS_KM
