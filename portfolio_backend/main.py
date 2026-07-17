from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from supabase import create_client, Client
import os
from dotenv import load_dotenv

# 1. Load environment variables
load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

# 2. Initialize Supabase Client
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# 3. Initialize FastAPI App
app = FastAPI(title="Portfolio API")

# 4. Configure CORS (Crucial for React to communicate with Python)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], # Your Vite React frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    
)

# 5. Create your first API Endpoint!
@app.get("/api/experience")
async def get_experience():
    try:
        # Fetch data from Supabase using Python
        response = supabase.table("work_experience").select("*").order("id", desc=True).execute()
        
        return {"status": "success", "data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
@app.get("/api/posts")
async def get_posts():
    try:
        # Assuming your Supabase table is named "blog"
        response = supabase.table("blog").select("*").order("created_at", desc=True).execute()
        return {"status": "success", "data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
@app.get("/api/certifications")
async def get_certifications():
    try:
        # Assuming your Supabase table is named "certifications"
        response = supabase.table("certifications").select("*").execute()
        return {"status": "success", "data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
# A simple health check route
@app.get("/")
async def root():
    return {"message": "Python API is running perfectly!"}