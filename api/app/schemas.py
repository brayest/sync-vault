from datetime import datetime

from pydantic import BaseModel


class ItemCreate(BaseModel):
    """Schema for creating a new item."""

    name: str
    description: str | None = None


class ItemResponse(BaseModel):
    """Schema for item response."""

    id: int
    name: str
    description: str | None
    created_at: datetime

    class Config:
        from_attributes = True


class ItemList(BaseModel):
    """Schema for list of items response."""

    items: list[ItemResponse]
    total: int
