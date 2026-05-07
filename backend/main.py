from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from schemas import SearchRequest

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
  print("Vibe:", search.vibe)
  print("Open Now:", search.openNow)
  print("Max Price:", search.maxPrice)
  print("Max Distance:", search.maxDistance)
  print("Min Rating:", search.minRating)
  print("")
  
  return [
        {
            "name": "Example Noodle House",
            "rating": 4.5,
            "price": "$$",
            "distance": "0.8 km",
            "tags": [search.food, search.vibe or "Quick bite"],
            "location": search.location,
        },
        {
            "name": "Lakeshore Dumpling Co.",
            "rating": 4.3,
            "price": "$",
            "distance": "1.1 km",
            "tags": [search.food, "Cheap eats"],
            "location": search.location,
        },
        {
            "name": "Green Bowl Kitchen",
            "rating": 4.6,
            "price": "$$",
            "distance": "1.4 km",
            "tags": ["Healthy", "Fast casual"],
            "location": search.location,
        },
        {
            "name": "Night Market Bites",
            "rating": 4.2,
            "price": "$$",
            "distance": "1.8 km",
            "tags": [search.food, "Late night"],
            "location": search.location,
        },
        {
            "name": "Corner Café",
            "rating": 4.7,
            "price": "$",
            "distance": "0.5 km",
            "tags": ["Coffee", "Dessert"],
            "location": search.location,
        },
    ]
