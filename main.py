import sqlite3
from datetime import datetime
from fastapi import FastAPI, HTTPException, Header
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel

app = FastAPI(title="SamTech Digital — React + FastAPI Full-Stack Portal")
DB_FILE = "samtech_leads.db"
ADMIN_SECRET = "Admin@123"

def get_db():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("PRAGMA journal_mode=WAL;")
    cur.execute("""
        CREATE TABLE IF NOT EXISTS leads (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            created_at TEXT,
            client_name TEXT NOT NULL,
            city TEXT NOT NULL,
            phone TEXT NOT NULL,
            service TEXT NOT NULL,
            budget TEXT NOT NULL,
            status TEXT DEFAULT 'New'
        )
    """)
    conn.commit()
    conn.close()

init_db()

class LeadCreate(BaseModel):
    client_name: str
    city: str
    phone: str
    service: str
    budget: str

# @app.get("/")
# def serve_spa():
#     return FileResponse("static/index.html")

# app.mount("/static", StaticFiles(directory="static"), name="static")
import os
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

@app.get("/")
def serve_spa():
    return FileResponse(os.path.join(BASE_DIR, "static", "index.html"))

app.mount("/static", StaticFiles(directory=os.path.join(BASE_DIR, "static")), name="static")


@app.post("/api/leads")
def create_lead(lead: LeadCreate):
    conn = get_db()
    cur = conn.cursor()
    now_str = datetime.now().strftime("%d-%m-%Y %I:%M %p")
    cur.execute("""
        INSERT INTO leads (created_at, client_name, city, phone, service, budget)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (now_str, lead.client_name.strip(), lead.city.strip(), lead.phone.strip(), lead.service, lead.budget))
    conn.commit()
    lead_id = cur.lastrowid
    conn.close()
    return {"id": lead_id, "message": "आपकी इंक्वायरी सफलतापूर्वक दर्ज हो गई है!"}

@app.get("/api/leads")
def list_leads(x_admin_token: str = Header(None)):
    if x_admin_token != ADMIN_SECRET:
        raise HTTPException(status_code=401, detail="अनधिकृत पहुँच (Invalid Admin Passcode)")
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM leads ORDER BY id DESC")
    rows = [dict(r) for r in cur.fetchall()]
    conn.close()
    return rows

@app.patch("/api/leads/{lead_id}/status")
def toggle_lead_status(lead_id: int, x_admin_token: str = Header(None)):
    if x_admin_token != ADMIN_SECRET:
        raise HTTPException(status_code=401, detail="अनधिकृत पहुँच")
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT status FROM leads WHERE id = ?", (lead_id,))
    row = cur.fetchone()
    if not row:
        conn.close()
        raise HTTPException(status_code=404, detail="Lead not found")
    new_status = "Converted" if row["status"] == "New" else "New"
    cur.execute("UPDATE leads SET status = ? WHERE id = ?", (new_status, lead_id))
    conn.commit()
    conn.close()
    return {"status": new_status}
from fastapi import Request
from fastapi.responses import PlainTextResponse
import traceback

@app.exception_handler(Exception)
async def debug_exception_handler(request: Request, exc: Exception):
    return PlainTextResponse(traceback.format_exc(), status_code=500)

