from fastapi import APIRouter, Query
from database import supabase
from typing import Optional

router = APIRouter()

@router.get("/calendar")
async def get_calendar(
    start: Optional[str] = Query(None),
    end: Optional[str] = Query(None)
):
    query = supabase.table("ordo").select("date, liturgical_season, feast, liturgical_color, liturgical_week")
    
    if start:
        query = query.gte("date", start)
    if end:
        query = query.lte("date", end)
    
    response = query.order("date").execute()
    return response.data