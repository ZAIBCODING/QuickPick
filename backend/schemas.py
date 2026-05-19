from pydantic import BaseModel

class SearchRequest(BaseModel):
    food: str
    location: str
    openNow: bool = False
    maxPrice: int | None = None
    maxDistance: int | None = None
    minRating: float | None = None
    latitude: float | None = None
    longitude: float | None = None

class ReverseLocationRequest(BaseModel):
    latitude: float
    longitude: float

class RandomRestaurantRequest(BaseModel):
    food: str | None = None
    location: str = ""
    openNow: bool = False
    maxPrice: str | None = None
    maxDistance: int | None = None
    minRating: float | None = None
    latitude: float | None = None
    longitude: float | None = None
