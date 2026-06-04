import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import UserCredentials
from database import supabase

app = FastAPI(title="Bio-Fence API")

LIVE_MODE = os.getenv("LIVE_MODE", "false").lower() == "true"

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/signup")
async def signup(user: UserCredentials):
    if LIVE_MODE:
        return {"message": "User created successfully (Live Mode)", "user": {"email": user.email, "id": "demo-id"}}
    
    try:
        # Check if user exists
        existing = supabase.table("users").select("*").eq("email", user.email).execute()
        if len(existing.data) > 0:
            raise HTTPException(status_code=400, detail="User already exists")

        # Insert into custom 'users' table
        # NOTE: For MVP, storing password in plain text. In production, always hash!
        response = supabase.table("users").insert({
            "email": user.email,
            "password": user.password
        }).execute()
        
        return {"message": "User created successfully", "user": response.data[0]}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/login")
async def login(user: UserCredentials):
    if LIVE_MODE:
        return {
            "message": "Login successful (Live Mode)",
            "user": {"email": user.email, "id": "demo-id"},
            "session": {"access_token": "mvp-dummy-token"}
        }

    try:
        # Query custom 'users' table
        response = supabase.table("users").select("*").eq("email", user.email).eq("password", user.password).execute()
        
        if len(response.data) == 0:
            raise HTTPException(status_code=401, detail="Invalid email or password")
            
        return {
            "message": "Login successful",
            "user": response.data[0],
            "session": {"access_token": "mvp-dummy-token"}
        }
    except Exception as e:
        raise HTTPException(status_code=401, detail=str(e))

@app.get("/api/health")
async def health_check():
    return {"status": "ok", "live_mode": LIVE_MODE}
