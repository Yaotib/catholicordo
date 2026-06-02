from fastapi import APIRouter, HTTPException
from database import supabase

router = APIRouter()

@router.get("/readings/{date}")
async def get_readings(date: str):
    response = supabase.table("ordo").select("*").eq("date", date).execute()
    
    if not response.data:
        raise HTTPException(status_code=404, detail=f"No readings found for {date}")
    
    return response.data[0]