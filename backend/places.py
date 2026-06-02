import os
import httpx
import random
from dotenv import load_dotenv
from math import radians, sin, cos, sqrt, atan2

load_dotenv()

GOOGLE_PLACES_API_KEY = os.getenv("GOOGLE_PLACES_API_KEY")

if not GOOGLE_PLACES_API_KEY:
    raise ValueError("GOOGLE_PLACES_API_KEY is missing from .env")


PLACES_TEXT_SEARCH_URL = "https://places.googleapis.com/v1/places:searchText"

HTTP_TIMEOUT = 10.0


def calculate_distance_km(origin_lat, origin_lng, place_lat, place_lng):
    earth_radius_km = 6371

    dlat = radians(place_lat - origin_lat)
    dlng = radians(place_lng - origin_lng)

    a = (
        sin(dlat / 2) ** 2
        + cos(radians(origin_lat))
        * cos(radians(place_lat))
        * sin(dlng / 2) ** 2
    )

    c = 2 * atan2(sqrt(a), sqrt(1 - a))

    return earth_radius_km * c


def resolve_location_coordinates(location: str):
    location_query = f"{location}"

    headers = {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": GOOGLE_PLACES_API_KEY,
        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.location",
    }

    body = {
        "textQuery": location_query,
        "maxResultCount": 1,
    }

    response = httpx.post(
        PLACES_TEXT_SEARCH_URL,
        headers=headers,
        json=body,
        timeout=HTTP_TIMEOUT,
    )

    print("Resolve location status:", response.status_code)
    print("Resolve location response size:", len(response.content))

    response.raise_for_status()

    data = response.json()
    places = data.get("places", [])

    if not places:
        return None

    place_location = places[0].get("location")

    if not place_location:
        return None

    return {
        "lat": place_location.get("latitude"),
        "lng": place_location.get("longitude"),
    }


def convert_price_level(price_level):
    price_map = {
        "PRICE_LEVEL_INEXPENSIVE": "$",
        "PRICE_LEVEL_MODERATE": "$$",
        "PRICE_LEVEL_EXPENSIVE": "$$$",
        "PRICE_LEVEL_VERY_EXPENSIVE": "$$$$",
    }

    return price_map.get(price_level, "N/A")


def build_price_levels(max_price):
    if not max_price:
        return None

    price_levels = [
        "PRICE_LEVEL_INEXPENSIVE",
        "PRICE_LEVEL_MODERATE",
        "PRICE_LEVEL_EXPENSIVE",
        "PRICE_LEVEL_VERY_EXPENSIVE",
    ]

    try:
        max_price_int = int(max_price)
    except ValueError:
        return None

    if max_price_int < 1 or max_price_int > 4:
        return None

    return price_levels[:max_price_int]


def format_google_places(google_response, food_query, origin_coordinates):
    places = google_response.get("places", [])
    formatted_places = []

    for place in places:
        place_location = place.get("location", {})

        place_lat = place_location.get("latitude")
        place_lng = place_location.get("longitude")

        distance = "Unknown"
        distance_km = None

        if (
            origin_coordinates
            and place_lat is not None
            and place_lng is not None
        ):
            distance_km = calculate_distance_km(
                origin_coordinates["lat"],
                origin_coordinates["lng"],
                place_lat,
                place_lng,
            )

            distance = f"{distance_km:.1f} km"

        formatted_places.append({
            "id": place.get("id"),
            "name": place.get("displayName", {}).get("text", "Unknown Restaurant"),
            "rating": place.get("rating", "N/A"),
            "price": convert_price_level(place.get("priceLevel")),
            "distance": distance,
            "distanceKm": distance_km,
            "address": place.get("formattedAddress", "Address unavailable"),
            "tags": [food_query],
        })

    return formatted_places


def filter_by_distance(restaurants, max_distance):
    if not max_distance:
        return restaurants

    try:
        max_distance_km = int(max_distance) / 1000
    except ValueError:
        return restaurants

    filtered_restaurants = []

    for restaurant in restaurants:
        distance_km = restaurant.get("distanceKm")

        if distance_km is not None and distance_km <= max_distance_km:
            filtered_restaurants.append(restaurant)

    return filtered_restaurants


def search_google_places(
    food: str,
    location: str,
    open_now: bool = False,
    max_price: int | None = None,
    max_distance: int | None = None,
    min_rating: float | None = None,
    latitude: float | None = None,
    longitude: float | None = None,
):
    if latitude is not None and longitude is not None:
        origin_coordinates = {
            "lat": latitude,
            "lng": longitude,
        }
    else:
        origin_coordinates = resolve_location_coordinates(location)

    text_query_parts = []

    text_query_parts.append(food)
    text_query_parts.append("food")

    text_query = " ".join(text_query_parts)

    radius = int(max_distance) if max_distance else 3000

    filter_price_levels = []

    if max_price == "$$$$":
        filter_price_levels = [
            "PRICE_LEVEL_INEXPENSIVE",
            "PRICE_LEVEL_MODERATE",
            "PRICE_LEVEL_EXPENSIVE",
            "PRICE_LEVEL_VERY_EXPENSIVE",
        ]
    elif max_price == "$$$":
        filter_price_levels = [
            "PRICE_LEVEL_INEXPENSIVE",
            "PRICE_LEVEL_MODERATE",
            "PRICE_LEVEL_EXPENSIVE",
        ]
    elif max_price == "$$":
        filter_price_levels = [
            "PRICE_LEVEL_INEXPENSIVE",
            "PRICE_LEVEL_MODERATE",
        ]
    elif max_price == "$":
        filter_price_levels = [
            "PRICE_LEVEL_INEXPENSIVE",
        ]
    else:
        filter_price_levels = [
            "PRICE_LEVEL_INEXPENSIVE",
            "PRICE_LEVEL_MODERATE",
            "PRICE_LEVEL_EXPENSIVE",
            "PRICE_LEVEL_VERY_EXPENSIVE",
        ]

    headers = {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": GOOGLE_PLACES_API_KEY,
        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.rating,places.priceLevel,places.location",
    }

    body = {
        "textQuery": text_query,
        "maxResultCount": 9,
        "priceLevels": filter_price_levels,
        "minRating": min_rating,
    }

    if origin_coordinates:
        body["locationBias"] = {
            "circle": {
                "center": {
                    "latitude": origin_coordinates["lat"],
                    "longitude": origin_coordinates["lng"],
                },
                "radius": radius,
            }
        }

    if open_now:
        body["openNow"] = True

    if min_rating:
        body["minRating"] = float(min_rating)

    price_levels = build_price_levels(max_price)

    if price_levels:
        body["priceLevels"] = price_levels

    response = httpx.post(
        PLACES_TEXT_SEARCH_URL,
        headers=headers,
        json=body,
        timeout=HTTP_TIMEOUT,
    )

    print("Google status:", response.status_code)
    print("Google response size:", len(response.content))

    response.raise_for_status()

    google_response = response.json()

    restaurants = format_google_places(google_response, food, origin_coordinates)
    restaurants = filter_by_distance(restaurants, max_distance)

    return restaurants


def get_place_photo_url(photo_name: str):
    if not photo_name:
        return None

    photo_media_url = f"https://places.googleapis.com/v1/{photo_name}/media"

    params = {
        "key": GOOGLE_PLACES_API_KEY,
        "maxWidthPx": 1200,
        "maxHeightPx": 800,
        "skipHttpRedirect": "true",
    }

    response = httpx.get(
        photo_media_url,
        params=params,
        timeout=HTTP_TIMEOUT,
    )

    print("Photo status:", response.status_code)
    print("Photo response size:", len(response.content))

    response.raise_for_status()

    photo_data = response.json()

    return photo_data.get("photoUri")


def get_place_details(place_id):
    url = f"https://places.googleapis.com/v1/places/{place_id}"

    headers = {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": GOOGLE_PLACES_API_KEY,
        "X-Goog-FieldMask": "id,displayName,formattedAddress,rating,priceLevel,currentOpeningHours,internationalPhoneNumber,websiteUri,googleMapsUri,photos",
    }

    response = httpx.get(
        url,
        headers=headers,
        timeout=HTTP_TIMEOUT,
    )

    print("Google status:", response.status_code)
    print("Google response size:", len(response.content))

    response.raise_for_status()

    place = response.json()

    photos = place.get("photos", [])
    first_photo = photos[0] if photos else None
    photo_name = first_photo.get("name") if first_photo else None
    photo_url = get_place_photo_url(photo_name) if photo_name else None

    return {
        "id": place.get("id"),
        "name": place.get("displayName", {}).get("text", "Unknown Restaurant"),
        "address": place.get("formattedAddress", "Address unavailable"),
        "rating": place.get("rating", "N/A"),
        "price": convert_price_level(place.get("priceLevel")),
        "phone": place.get("internationalPhoneNumber", "Phone unavailable"),
        "website": place.get("websiteUri"),
        "googleMapsUrl": place.get("googleMapsUri"),
        "openNow": place.get("currentOpeningHours", {}).get("openNow"),
        "weekdayDescriptions": place.get("currentOpeningHours", {}).get("weekdayDescriptions", []),
        "photoUrl": photo_url,
    }


def get_address_component(address_components, component_type):
    for component in address_components:
        if component_type in component.get("types", []):
            return component.get("long_name")

    return None


def get_readable_location(latitude, longitude):
    url = "https://maps.googleapis.com/maps/api/geocode/json"

    params = {
        "latlng": f"{latitude},{longitude}",
        "key": GOOGLE_PLACES_API_KEY,
    }

    response = httpx.get(
        url,
        params=params,
        timeout=HTTP_TIMEOUT,
    )

    print("Reverse geocode status:", response.status_code)
    print("Reverse geocode response size:", len(response.content))

    response.raise_for_status()

    data = response.json()

    if data.get("status") != "OK":
        return {
            "location": "Current location"
        }

    results = data.get("results", [])

    if not results:
        return {
            "location": "Current location"
        }

    first_result = results[0]
    exact_address = first_result.get("formatted_address")

    return {
        "location": exact_address or "Current location"
    }


def get_random_restaurant(
    food: str | None = None,
    location: str = "",
    open_now: bool = False,
    max_price: str | None = None,
    max_distance: int | None = None,
    min_rating: float | None = None,
    latitude: float | None = None,
    longitude: float | None = None,
):
    search_food = food.strip() if food else "restaurant"
    minimum_rating = float(min_rating) if min_rating else 4.2

    restaurants = search_google_places(
        food=search_food,
        location=location,
        open_now=open_now,
        max_price=max_price,
        max_distance=max_distance,
        min_rating=minimum_rating,
        latitude=latitude,
        longitude=longitude,
    )

    good_restaurants = []

    for restaurant in restaurants:
        rating = restaurant.get("rating")

        if isinstance(rating, (int, float)) and rating >= minimum_rating:
            good_restaurants.append(restaurant)

    if good_restaurants:
        return random.choice(good_restaurants)

    if restaurants:
        return random.choice(restaurants)

    return None
