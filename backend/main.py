from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from schemas import SearchRequest
from places import search_google_places, get_place_details

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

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
    vibe=search.vibe,
    open_now=search.openNow,
    max_price=search.maxPrice,
    max_distance=search.maxDistance,
    min_rating=search.minRating,
  )

  print(google_response)
  return google_response

@app.get("/api/details/{place_id}")
def get_place_details_route(place_id: str):
  return get_place_details(place_id)
