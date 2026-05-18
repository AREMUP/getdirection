from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

from seed_data import (
    UNIVERSITIES_SEED,
    DESTINATIONS_SEED,
    REVIEWS_SEED,
    VISA_CHECKLISTS_SEED,
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

# MongoDB connection
mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

app = FastAPI(title="Get Direction Global Portal API")
api_router = APIRouter(prefix="/api")


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
def _strip_id(doc: dict) -> dict:
    if doc and "_id" in doc:
        doc.pop("_id", None)
    return doc


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


# ---------------------------------------------------------------------------
# Models
# ---------------------------------------------------------------------------
class LeadCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., min_length=5, max_length=25)
    intake: Optional[str] = Field(default=None, max_length=50)
    source: Optional[str] = Field(default="footer", max_length=40)
    note: Optional[str] = Field(default=None, max_length=500)


class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    intake: Optional[str] = None
    source: str = "footer"
    note: Optional[str] = None
    created_at: str = Field(default_factory=_now_iso)


class ConsultRequestCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., min_length=5, max_length=25)
    email: Optional[str] = Field(default=None, max_length=120)
    course_interest: Optional[str] = Field(default=None, max_length=80)
    destination_interest: Optional[str] = Field(default=None, max_length=80)
    message: Optional[str] = Field(default=None, max_length=500)


class ConsultRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    course_interest: Optional[str] = None
    destination_interest: Optional[str] = None
    message: Optional[str] = None
    source: str = "talk-to-expert"
    created_at: str = Field(default_factory=_now_iso)


class University(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    destination: str  # azerbaijan | europe | uk_us_ca
    destination_label: str
    country: str
    course_types: List[str]  # mbbs | engineering | business | pg_diploma
    budget: str  # affordable | medium | premium
    fee_range: str
    duration: str
    language: str
    highlights: List[str]
    rating: float
    image_url: Optional[str] = None


class Destination(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    country: str
    code: str
    flag: str
    visa_success_rate: int
    processing: str
    avg_tuition: str
    quick_facts: List[str]
    image_url: Optional[str] = None


class Review(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    university: str
    country: str
    rating: int
    text: str
    photo_url: Optional[str] = None
    course: str


class VisaChecklist(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    country: str
    country_code: str
    flag: str
    categories: List[dict]


# ---------------------------------------------------------------------------
# Health
# ---------------------------------------------------------------------------
@api_router.get("/")
async def root():
    return {"message": "Get Direction Global Portal API", "status": "ok"}


@api_router.get("/health")
async def health():
    try:
        await db.command("ping")
        return {"status": "healthy", "db": "connected"}
    except Exception as e:  # pragma: no cover
        raise HTTPException(status_code=500, detail=f"DB error: {e}")


# ---------------------------------------------------------------------------
# Seeding
# ---------------------------------------------------------------------------
async def seed_collection(name: str, items: list):
    coll = db[name]
    count = await coll.count_documents({})
    if count > 0:
        return {"name": name, "seeded": False, "existing": count}
    if items:
        await coll.insert_many(items.copy())
    return {"name": name, "seeded": True, "inserted": len(items)}


@api_router.post("/seed")
async def run_seed():
    results = []
    results.append(await seed_collection("universities", UNIVERSITIES_SEED))
    results.append(await seed_collection("destinations", DESTINATIONS_SEED))
    results.append(await seed_collection("reviews", REVIEWS_SEED))
    results.append(await seed_collection("visa_checklists", VISA_CHECKLISTS_SEED))
    return {"results": results}


@app.on_event("startup")
async def on_startup():
    try:
        await seed_collection("universities", UNIVERSITIES_SEED)
        await seed_collection("destinations", DESTINATIONS_SEED)
        await seed_collection("reviews", REVIEWS_SEED)
        await seed_collection("visa_checklists", VISA_CHECKLISTS_SEED)
        # Indexes
        await db.leads.create_index("created_at")
        await db.consult_requests.create_index("created_at")
        logger.info("Startup seed + indexes complete")
    except Exception as e:  # pragma: no cover
        logger.error(f"Startup seed failed: {e}")


# ---------------------------------------------------------------------------
# Public endpoints
# ---------------------------------------------------------------------------
@api_router.get("/universities", response_model=List[University])
async def list_universities(
    course_type: Optional[str] = Query(default=None),
    budget: Optional[str] = Query(default=None),
    destination: Optional[str] = Query(default=None),
):
    q: dict = {}
    if course_type and course_type != "all":
        q["course_types"] = course_type
    if budget and budget != "all":
        q["budget"] = budget
    if destination and destination != "all":
        q["destination"] = destination
    docs = await db.universities.find(q, {"_id": 0}).to_list(200)
    return docs


@api_router.get("/destinations", response_model=List[Destination])
async def list_destinations():
    docs = await db.destinations.find({}, {"_id": 0}).to_list(200)
    return docs


@api_router.get("/reviews", response_model=List[Review])
async def list_reviews():
    docs = await db.reviews.find({}, {"_id": 0}).to_list(200)
    return docs


@api_router.get("/visa-checklists", response_model=List[VisaChecklist])
async def list_visa_checklists():
    docs = await db.visa_checklists.find({}, {"_id": 0}).to_list(200)
    return docs


@api_router.get("/visa-checklist/{country_code}", response_model=VisaChecklist)
async def get_visa_checklist(country_code: str):
    doc = await db.visa_checklists.find_one(
        {"country_code": country_code.lower()}, {"_id": 0}
    )
    if not doc:
        raise HTTPException(status_code=404, detail="Checklist not found")
    return doc


# ---------------------------------------------------------------------------
# Lead capture
# ---------------------------------------------------------------------------
@api_router.post("/leads", response_model=Lead)
async def create_lead(payload: LeadCreate):
    lead = Lead(
        name=payload.name.strip(),
        phone=payload.phone.strip(),
        intake=(payload.intake or "").strip() or None,
        source=payload.source or "footer",
        note=(payload.note or "").strip() or None,
    )
    doc = lead.model_dump()
    await db.leads.insert_one(doc.copy())
    return lead


@api_router.post("/consult-requests", response_model=ConsultRequest)
async def create_consult_request(payload: ConsultRequestCreate):
    req = ConsultRequest(
        name=payload.name.strip(),
        phone=payload.phone.strip(),
        email=(payload.email or "").strip() or None,
        course_interest=(payload.course_interest or "").strip() or None,
        destination_interest=(payload.destination_interest or "").strip() or None,
        message=(payload.message or "").strip() or None,
    )
    doc = req.model_dump()
    await db.consult_requests.insert_one(doc.copy())
    return req


# ---------------------------------------------------------------------------
# Admin endpoints (no auth in V1; keep utilitarian)
# ---------------------------------------------------------------------------
@api_router.get("/admin/leads")
async def admin_list_leads():
    leads = (
        await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    )
    consult = (
        await db.consult_requests.find({}, {"_id": 0})
        .sort("created_at", -1)
        .to_list(1000)
    )
    combined = []
    for lead in leads:
        combined.append({**lead, "type": "callback"})
    for c in consult:
        combined.append({**c, "type": "consult"})
    combined.sort(key=lambda d: d.get("created_at", ""), reverse=True)
    return {
        "total": len(combined),
        "leads_count": len(leads),
        "consult_count": len(consult),
        "items": combined,
    }


# ---------------------------------------------------------------------------
# Register router + middleware
# ---------------------------------------------------------------------------
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
