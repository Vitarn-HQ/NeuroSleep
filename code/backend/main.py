from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="NeuroSleep API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SleepStage(BaseModel):
    stage: str
    duration: float
    percentage: float
    optimal: bool

class SleepData(BaseModel):
    date: str
    sleep_score: float
    total_duration: float
    stages: List[SleepStage]
    efficiency: float

class Recommendation(BaseModel):
    type: str
    message: str
    priority: str
    timestamp: str

@app.get("/")
async def root():
    return {"message": "NeuroSleep API - AI Sleep Cycle Optimization", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/sleep-data", response_model=List[SleepData])
async def get_sleep_data():
    sleep_data = [
        {
            "date": "2024-01-15",
            "sleep_score": 85,
            "total_duration": 8.0,
            "stages": [
                {"stage": "Deep Sleep", "duration": 2.5, "percentage": 25, "optimal": True},
                {"stage": "REM", "duration": 2.0, "percentage": 20, "optimal": True},
                {"stage": "Light Sleep", "duration": 4.0, "percentage": 40, "optimal": True},
                {"stage": "Awake", "duration": 1.5, "percentage": 15, "optimal": False}
            ],
            "efficiency": 0.92
        },
        {
            "date": "2024-01-14",
            "sleep_score": 78,
            "total_duration": 7.5,
            "stages": [
                {"stage": "Deep Sleep", "duration": 2.0, "percentage": 22, "optimal": True},
                {"stage": "REM", "duration": 1.5, "percentage": 18, "optimal": False},
                {"stage": "Light Sleep", "duration": 3.5, "percentage": 45, "optimal": True},
                {"stage": "Awake", "duration": 1.0, "percentage": 15, "optimal": False}
            ],
            "efficiency": 0.88
        }
    ]
    return sleep_data

@app.get("/api/recommendations", response_model=List[Recommendation])
async def get_recommendations():
    recommendations = [
        {
            "type": "bedtime",
            "message": "Optimal bedtime: 10:30 PM",
            "priority": "high",
            "timestamp": datetime.now().isoformat()
        },
        {
            "type": "caffeine",
            "message": "Reduce caffeine after 2 PM",
            "priority": "medium",
            "timestamp": datetime.now().isoformat()
        },
        {
            "type": "temperature",
            "message": "Room temp: 18-20°C",
            "priority": "medium",
            "timestamp": datetime.now().isoformat()
        }
    ]
    return recommendations

@app.get("/api/analytics")
async def get_analytics():
    return {
        "avg_sleep_score": 81.5,
        "avg_duration": 7.75,
        "avg_efficiency": 0.90,
        "optimal_nights": 12,
        "total_nights": 15
    }

@app.post("/api/sleep-data")
async def log_sleep_data(data: dict):
    return {
        "message": "Sleep data logged successfully",
        "sleep_score": data.get("sleep_score", 0),
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/sleep-quality/{date}")
async def get_sleep_quality(date: str):
    return {
        "date": date,
        "sleep_score": random.randint(70, 95),
        "deep_sleep_percentage": random.randint(15, 30),
        "rem_percentage": random.randint(15, 25),
        "recommendations": await get_recommendations()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
