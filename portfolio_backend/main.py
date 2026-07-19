from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from supabase import create_client, Client
import os
from dotenv import load_dotenv
from datetime import date
from pydantic import BaseModel
from typing import Optional

# 1. Define the blueprint for incoming Experience data
class ExperienceCreate(BaseModel):
    company: str
    title: str
    start_date:date
    end_date: date 
    
    # Optional means this field is allowed to be empty
    description: Optional[str] = None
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
    allow_origins=["*"], # Your Vite React frontend URL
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
@app.get("/api/education")
async def get_education():
    try:
        # Assuming your Supabase table is named "education"
        response = supabase.table("education").select("*").execute()
        return {"status": "success", "data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
@app.get("/api/about")
async def get_about():
    try:
        # Assuming your Supabase table is named "about"
        response = supabase.table("about").select("*").execute()
        return {"status": "success", "data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
@app.get("/api/stats")
async def get_stats():
    try:
        # Assuming your Supabase table is named "stats"
        response = supabase.table("stats").select("*").execute()
        return {"status": "success", "data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
@app.get("/api/job_search")
async def get_job_search():
    try:
        # Assuming your Supabase table is named "stats"
        response = supabase.table("job_search").select("*").execute()
        return {"status": "success", "data": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
@app.get("/api/skill_categories")
async def get_skill_categories():
    try:
        response = supabase.table("skill_categories").select("*").execute()
        return {"status": "success", "data":response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
@app.get("/api/gallery_images")
async def get_gallery_images():
    try:
        response = supabase.table("gallery_images").select("*").execute()
        return {"status": "success", "data":response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
@app.get("/api/services")
async def get_gallery_images():
    try:
        response = supabase.table("services").select("*").execute()
        return {"status": "success", "data":response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
# A simple health check route
@app.get("/")
async def root():
    return {"message": "Python API is running perfectly!"}
# Post Start here
@app.post("/api/experience")
async def add_experience(job: ExperienceCreate):
    try:
        # 1. Convert the Pydantic model into a standard Python dictionary
        job_data = job.model_dump(mode='json') 
        
        # 2. Tell Supabase to insert this dictionary into the table
        response = supabase.table("work_experience").insert(job_data).execute()
        
        # 3. Return a success message back to React
        return {"status": "success", "message": "Experience added!", "data": response.data}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
# Delet Start here
@app.delete("/api/experience/{job_id}")
async def delete_experience(job_id: int):
    try:
        # Tell Supabase to delete the row where the ID matches the one in the URL
        response = supabase.table("work_experience").delete().eq("id", job_id).execute()
        
        return {"status": "success", "message": f"Job {job_id} deleted successfully"}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
# Update start here
@app.put("/api/experience/{job_id}")
async def update_experience(job_id: int, job: ExperienceCreate):
    try:
        # Convert the incoming data to JSON, just like we did in POST
        job_data = job.model_dump(mode='json') 
        
        # Tell Supabase to UPDATE the row where the ID matches
        response = supabase.table("work_experience").update(job_data).eq("id", job_id).execute()
        
        return {"status": "success", "message": f"Job {job_id} updated successfully"}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))