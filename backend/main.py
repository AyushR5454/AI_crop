from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "Backend is running!"}
@app.get("/api/prices")
def get_market_prices():
    return [
        {"crop": "Wheat", "market": "Market Alpha", "price": 250, "trend": "up"},
        {"crop": "Rice", "market": "Market Beta", "price": 180, "trend": "down"},
        {"crop": "Soybeans", "market": "Market Gamma", "price": 320, "trend": "stable"}
    ]

@app.get("/api/recommendations/{crop}")
def get_ai_recommendation(crop: str):
    return {"recommendation": f"AI Insight: Sell {crop} now. Demand is peaking locally."}