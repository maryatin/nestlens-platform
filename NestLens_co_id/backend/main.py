import sqlite3
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="PT NestLens Digital Inteligensi (nestlens.co.id) — AI & Consultation API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://nestlens.co.id", "https://www.nestlens.co.id", "http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

conn = sqlite3.connect("nestlens_coid.db", check_same_thread=False)
conn.execute("""
    CREATE TABLE IF NOT EXISTS consultations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        company TEXT,
        email_or_wa TEXT,
        sector TEXT,
        problem_area TEXT,
        details TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
""")
conn.commit()


class ConsultationLead(BaseModel):
    name: str
    company: str
    email_or_wa: str
    sector: str
    problem_area: str
    details: str


@app.get("/health")
async def health():
    return {"status": "ok", "domain": "https://nestlens.co.id", "company": "PT NestLens Digital Inteligensi"}


@app.post("/consultations")
async def save_consultation(lead: ConsultationLead):
    conn.execute(
        "INSERT INTO consultations (name, company, email_or_wa, sector, problem_area, details) VALUES (?, ?, ?, ?, ?, ?)",
        (lead.name, lead.company, lead.email_or_wa, lead.sector, lead.problem_area, lead.details),
    )
    conn.commit()
    return {"status": "saved", "domain": "https://nestlens.co.id"}
