from pydantic import BaseModel

class SearchRequest(BaseModel):
    food: str
    location: str
    vibe: str | None = None
    openNow: bool = False
    maxPrice: int | None = None
    maxDistance: int | None = None
    minRating: float | None = None
