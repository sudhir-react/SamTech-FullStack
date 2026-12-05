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
    cur.execute("""
        CREATE TABLE IF NOT EXISTS partner_tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            created_at TEXT,
            assigned_to TEXT DEFAULT 'Amit',
            task_title TEXT NOT NULL,
            client_info TEXT,
            status TEXT DEFAULT 'Pending'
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
from fastapi.responses import HTMLResponse, Response

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

@app.get("/", response_class=HTMLResponse)
def serve_spa():
    with open(os.path.join(BASE_DIR, "static", "index.html"), "r", encoding="utf-8") as f:
        return f.read()

@app.get("/static/{filename}")
def serve_static(filename: str):
    file_path = os.path.join(BASE_DIR, "static", filename)
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="File not found")
    media_type = "text/plain"
    if filename.endswith(".js"):
        media_type = "application/javascript"
    elif filename.endswith(".css"):
        media_type = "text/css"
    elif filename.endswith(".mp4"):
        media_type = "video/mp4"
    elif filename.endswith(".png"):
        media_type = "image/png"

    with open(file_path, "rb") as f:
        return Response(content=f.read(), media_type=media_type)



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

class TaskCreate(BaseModel):
    task_title: str
    client_info: str = ""

@app.get("/api/tasks")
def get_tasks():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM partner_tasks ORDER BY id DESC")
    rows = [dict(r) for r in cur.fetchall()]
    conn.close()
    return rows

@app.post("/api/tasks")
def add_task(task: TaskCreate, x_admin_token: str = Header(None)):
    if x_admin_token != ADMIN_SECRET:
        raise HTTPException(status_code=401, detail="केवल Admin नया टास्क जोड़ सकते हैं")
    conn = get_db()
    cur = conn.cursor()
    now_str = datetime.now().strftime("%d-%m-%Y %I:%M %p")
    cur.execute("INSERT INTO partner_tasks (created_at, task_title, client_info) VALUES (?, ?, ?)",
                (now_str, task.task_title.strip(), task.client_info.strip()))
    conn.commit()
    conn.close()
    return {"message": "अमित जी के लिए नया टास्क जुड़ गया!"}

@app.patch("/api/tasks/{task_id}/done")
def complete_task(task_id: int):
    conn = get_db()
    cur = conn.cursor()
    cur.execute("UPDATE partner_tasks SET status = 'Completed' WHERE id = ?", (task_id,))
    conn.commit()
    conn.close()
    return {"status": "Completed"}

from fastapi import Request
from fastapi.responses import PlainTextResponse
import traceback

@app.exception_handler(Exception)
async def debug_exception_handler(request: Request, exc: Exception):
    return PlainTextResponse(traceback.format_exc(), status_code=500)

