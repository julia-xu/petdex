from pydantic import BaseModel, Field
from typing import Optional
import uuid
from datetime import datetime, timezone

def new_pet_id() -> str:
    return str(uuid.uuid4())

def collected_now() -> str:
    return datetime.now(timezone.utc).isoformat()

class Pet(BaseModel):
    id: str = Field(default_factory=new_pet_id)
    name: str
    species: str
    description: str
    personality: str
    fun_fact: str
    rarity: str
    tags: list[str]
    photo_url: Optional[str] = None
    collected_by: str = "anonymous"
    collected_at: str = Field(default_factory=collected_now)