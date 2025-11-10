from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Enrollment Models
class EnrollmentCreate(BaseModel):
    name: str
    phone: str
    course: str

class Enrollment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    course: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Contact Models
class ContactCreate(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    message: str

class Contact(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Driving School API - Welcome!"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Enrollment Endpoints
@api_router.post("/enrollments", response_model=Enrollment)
async def create_enrollment(input: EnrollmentCreate):
    try:
        enrollment_dict = input.model_dump()
        enrollment_obj = Enrollment(**enrollment_dict)
        
        # Convert to dict and serialize datetime to ISO string for MongoDB
        doc = enrollment_obj.model_dump()
        doc['timestamp'] = doc['timestamp'].isoformat()
        
        _ = await db.enrollments.insert_one(doc)
        return enrollment_obj
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/enrollments", response_model=List[Enrollment])
async def get_enrollments():
    try:
        # Exclude MongoDB's _id field from the query results
        enrollments = await db.enrollments.find({}, {"_id": 0}).sort("timestamp", -1).to_list(1000)
        
        # Convert ISO string timestamps back to datetime objects
        for enrollment in enrollments:
            if isinstance(enrollment['timestamp'], str):
                enrollment['timestamp'] = datetime.fromisoformat(enrollment['timestamp'])
        
        return enrollments
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Contact Endpoints
@api_router.post("/contacts", response_model=Contact)
async def create_contact(input: ContactCreate):
    try:
        contact_dict = input.model_dump()
        contact_obj = Contact(**contact_dict)
        
        # Convert to dict and serialize datetime to ISO string for MongoDB
        doc = contact_obj.model_dump()
        doc['timestamp'] = doc['timestamp'].isoformat()
        
        _ = await db.contacts.insert_one(doc)
        return contact_obj
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/contacts", response_model=List[Contact])
async def get_contacts():
    try:
        # Exclude MongoDB's _id field from the query results
        contacts = await db.contacts.find({}, {"_id": 0}).sort("timestamp", -1).to_list(1000)
        
        # Convert ISO string timestamps back to datetime objects
        for contact in contacts:
            if isinstance(contact['timestamp'], str):
                contact['timestamp'] = datetime.fromisoformat(contact['timestamp'])
        
        return contacts
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()