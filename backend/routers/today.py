from fastapi import APIRouter, HTTPException
from database import supabase
from services.groq_service import format_liturgy
from datetime import date

router = APIRouter()

@router.get("/today")
async def get_today():
    today = date.today().isoformat()
    response = supabase.table("ordo").select("*").eq("date", today).execute()
    
    if not response.data:
        raise HTTPException(status_code=404, detail="No liturgical data for today")
    
    data = response.data[0]
    formatted = await format_liturgy(data)
    
    return {
        "raw": data,
        "formatted": formatted
    }