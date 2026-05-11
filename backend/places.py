import os
import httpx
from dotenv import load_dotenv
from math import radians, sin, cos, sqrt, atan2

load_dotenv()

GOOGLE_PLACES_API_KEY = os.getenv("GOOGLE_PLACES_API_KEY")

if not GOOGLE_PLACES_API_KEY:
    raise ValueError("GOOGLE_PLACES_API_KEY is missing from .env")


PLACES_TEXT_SEARCH_URL = "https://places.googleapis.com/v1/places:searchText"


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


def resolve_location_coordinates(location: str):
    location_query = f"{location}, Toronto, ON, Canada"

    headers = {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": GOOGLE_PLACES_API_KEY,
        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.location",
    }

    body = {
        "textQuery": location_query,
        "maxResultCount": 1,
    }

    response = httpx.post(PLACES_TEXT_SEARCH_URL, headers=headers, json=body)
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


def format_google_places(google_response, food_query, origin_coordinates):
    places = google_response.get("places", [])
    formatted_places = []

    for place in places:
        place_location = place.get("location", {})

        place_lat = place_location.get("latitude")
        place_lng = place_location.get("longitude")

        distance = "Unknown"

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
            "address": place.get("formattedAddress", "Address unavailable"),
            "tags": [food_query],
        })

    return formatted_places


def search_google_places(
    food: str,
    location: str,
    vibe: str | None = None,
    open_now: bool = False,
    max_price: int | None = None,
    max_distance: int | None = None,
    min_rating: float | None = None,
):
    origin_coordinates = resolve_location_coordinates(location)

    text_query_parts = []

    if vibe:
        text_query_parts.append(vibe)

    text_query_parts.append(food)
    text_query_parts.append("food")

    text_query = " ".join(text_query_parts)

    radius = int(max_distance) if max_distance else 3000

    headers = {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": GOOGLE_PLACES_API_KEY,
        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.rating,places.priceLevel,places.location",
    }

    body = {
        "textQuery": text_query,
        "maxResultCount": 16,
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

    response = httpx.post(PLACES_TEXT_SEARCH_URL, headers=headers, json=body)
    response.raise_for_status()

    google_response = response.json()

    return format_google_places(google_response, food, origin_coordinates)