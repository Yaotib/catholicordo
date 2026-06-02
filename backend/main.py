from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import today, readings, liturgical_calendar

app = FastAPI(title="Catholicordo API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(today.router)
app.include_router(readings.router)
app.include_router(liturgical_calendar.router)