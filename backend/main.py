from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from schemas import SearchRequest
from places import search_google_places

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
  
  google_response = search_google_places(search.food, search.location)
  
  print(google_response)
  return google_response
