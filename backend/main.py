from database import students_collection
from pymongo.errors import PyMongoError
from fastapi import HTTPException,FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="PlacementPilot API",
    description="AI-powered placement preparation platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class StudentProfile(BaseModel):
    name: str
    email: str
    college: str
    branch: str
    year: str
    
@app.get("/")
def home():
    return {"message": "Welcome to PlacementPilot!"}

@app.get("/health")
def health():
    return {
        "status": "healthy",
        "project": "PlacementPilot"
    }



@app.post("/profile")
def create_profile(profile: StudentProfile):

    try:
        student_data = profile.model_dump()

        result = students_collection.insert_one(student_data)

        student_id = str(result.inserted_id)

        print("Inserted ID:", student_id)

        return {
            "message": "Profile saved successfully!",
            "student_id": student_id
        }

    except PyMongoError as e:
        print("MongoDB Error:", repr(e))

        raise HTTPException(
            status_code=500,
            detail="Database operation failed"
        )