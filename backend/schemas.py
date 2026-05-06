from pydantic import BaseModel

class SearchRequest(BaseModel):
    food: str
    location: str

