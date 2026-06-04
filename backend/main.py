from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas import SearchRequest, ReverseLocationRequest, RandomRestaurantRequest
from places import search_google_places, get_place_details, get_readable_location, get_random_restaurant

import os
import psutil
import time


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000",
    "https://quick-pick-mauve.vercel.app",
    "https://tryquickpick.com",
    "https://www.tryquickpick.com",],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

process = psutil.Process(os.getpid())

@app.middleware("http")
async def log_memory_usage(request, call_next):
    before_mb = process.memory_info().rss / 1024 / 1024
    start_time = time.time()

    response = await call_next(request)

    after_mb = process.memory_info().rss / 1024 / 1024
    duration_ms = (time.time() - start_time) * 1000

    print(
        f"MEMORY path={request.url.path} "
        f"before={before_mb:.1f}MB "
        f"after={after_mb:.1f}MB "
        f"change={after_mb - before_mb:.1f}MB "
        f"time={duration_ms:.0f}ms"
    )

    return response

@app.get("/")
def home():
  return {"message": "QuickPick backend is running"}

@app.post("/api/search")
def search_food(search: SearchRequest):
  #testing
  print("Food:", search.food)
  print("Location:", search.location)
  print("Max Price:", search.maxPrice)
  print("Max Price Type:", type(search.maxPrice))
  
  google_response = search_google_places(
    food=search.food,
    location=search.location,
    open_now=search.openNow,
    max_price=search.maxPrice,
    max_distance=search.maxDistance,
    min_rating=search.minRating,
    latitude=search.latitude,
    longitude=search.longitude,
  )

  return google_response

@app.get("/api/details/{place_id}")
def get_place_details_route(place_id: str):
  return get_place_details(place_id)

@app.post("/api/reverse-location")
def reverse_location(location: ReverseLocationRequest):
    return get_readable_location(location.latitude, location.longitude)

@app.post("/api/random")
def random_restaurant(search: RandomRestaurantRequest):
    restaurant = get_random_restaurant(
        food=search.food,
        location=search.location,
        open_now=search.openNow,
        max_price=search.maxPrice,
        max_distance=search.maxDistance,
        min_rating=search.minRating,
        latitude=search.latitude,
        longitude=search.longitude,
    )

    if not restaurant:
        raise HTTPException(status_code=404, detail="No restaurant found")

    return restaurant
