import sqlite3
from datetime import datetime
from fastapi import FastAPI, HTTPException, Header
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel

app = FastAPI(title="SamTech Digital — React + FastAPI Full-Stack Portal")
DB_FILE = "samtech_leads.db"
# ADMIN_SECRET = "Admin@123"
import os, time
from collections import defaultdict
from fastapi import Request

# 1. गुप्त पासकोड (Render Environment Variable से आएगा, कोड में नहीं दिखेगा)
ADMIN_SECRET = os.getenv("ADMIN_SECRET", "SamTech#9988")
PARTNER_SECRET = os.getenv("PARTNER_SECRET", "SamTech#7766")

# 2. Rate Limiter (प्रति IP प्रति मिनट अधिकतम 10 POST रिक्वेस्ट — HTTP 429 सुरक्षा)
request_log = defaultdict(list)


def check_rate_limit(request: Request):
    client_ip = request.client.host if request.client else "unknown"
    now = time.time()
    request_log[client_ip] = [t for t in request_log[client_ip] if now - t < 60]
    if len(request_log[client_ip]) >= 10:
        raise HTTPException(
            status_code=429, detail="Too many requests. Please try again later."
        )
    request_log[client_ip].append(now)


def verify_staff(token: str):
    if token not in (ADMIN_SECRET, PARTNER_SECRET):
        raise HTTPException(
            status_code=401, detail="अनधिकृत पहुँच (Invalid Security Token)"
        )

DATABASE_URL = os.getenv("DATABASE_URL", "").strip()

class PgCursorWrapper:
    def __init__(self, cur):
        self._cur = cur

    def execute(self, sql, params=None):
        q = sql.replace("INTEGER PRIMARY KEY AUTOINCREMENT", "SERIAL PRIMARY KEY").replace("?", "%s")
        if params is not None:
            self._cur.execute(q, params)
        else:
            self._cur.execute(q)
        return self

    def fetchone(self):
        return self._cur.fetchone()

    def fetchall(self):
        return self._cur.fetchall()

    @property
    def lastrowid(self):
        return 0

class PgConnWrapper:
    def __init__(self, conn):
        self._conn = conn

    def cursor(self):
        import psycopg2.extras
        return PgCursorWrapper(self._conn.cursor(cursor_factory=psycopg2.extras.DictCursor))

    def commit(self):
        self._conn.commit()

    def close(self):
        self._conn.close()

def get_db():
    if DATABASE_URL:
        import psycopg2
        conn = psycopg2.connect(DATABASE_URL)
        return PgConnWrapper(conn)
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cur = conn.cursor()
    if not DATABASE_URL:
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
    cur.execute("""
        CREATE TABLE IF NOT EXISTS teachers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            subject TEXT NOT NULL,
            qualification TEXT,
            fee TEXT,
            live_link TEXT,
            status TEXT DEFAULT 'Active'
        )
    """)
    try:
        cur.execute("ALTER TABLE teachers ADD COLUMN is_online INTEGER DEFAULT 1")
    except Exception:
        pass

        cur.execute("SELECT COUNT(*) FROM teachers")
        if (cur.fetchone() or [0])[0] == 0:
            cur.execute(
                "INSERT INTO teachers (name, subject, qualification, fee, live_link, is_online) VALUES (?, ?, ?, ?, ?, ?)",
                (
                    "Acharya Pandit Sumeet Mishra",
                    "[ASTRO] कुंडली विश्लेषण, वास्तु शास्त्र, कर्मकांड एवं शुभ मुहूर्त",
                    "ज्योतिष, वास्तु एवं कर्मकांड विशेषज्ञ",
                    "₹351 / परामर्श",
                    "https://" + "wa.me/917619953316",
                    1,
                ),
            )
        
    cur.execute("""
        CREATE TABLE IF NOT EXISTS blogs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            created_at TEXT,
            author TEXT DEFAULT 'Amit (Co-Founder)',
            title TEXT NOT NULL,
            category TEXT DEFAULT 'Digital Media',
            content TEXT NOT NULL
        )
    """)
    cur.execute("SELECT COUNT(*) FROM blogs WHERE title LIKE '%2026 में घर बैठे AI%'")
    if (cur.fetchone() or [0])[0] == 0:
            cur.execute(
            "INSERT INTO blogs (created_at, author, title, category, content) VALUES (?, ?, ?, ?, ?)",
            (
                "06-12-2026",
                "S K (AI Architect)",
                "2026 में घर बैठे AI, Python और डिजिटल सेवाओं से करियर और व्यापार कैसे बढ़ाएं? (संपूर्ण गाइड)",
                "AI & Digital Growth",
                "आज के डिजिटल युग में केवल पारंपरिक डिग्री या पुरानी दुकानदारी काफी नहीं है—चाहे आप एक छात्र हों, नौकरी की तलाश कर रहे हों, या अपना व्यापार व सेवा चला रहे हों, आर्टिफिशियल इंटेलिजेंस (AI) और ऑटोमेशन ने काम करने के तरीके को पूरी तरह बदल दिया है।\n\n1. छात्रों और युवाओं के लिए सुनहरा अवसर (Python + AI Agents): जहाँ बड़े शहरों के इंस्टीट्यूट कोडिंग सिखाने के नाम पर ₹50,000 से ₹80,000 तक वसूलते हैं, वहीं सही मार्गदर्शन से कोई भी युवा मात्र 4 सप्ताह में Python, FastAPI और आधुनिक AI Agents बनाना सीखकर लाइव क्लाउड एप्लिकेशन तैयार कर सकता है।\n\n2. व्यापारियों और प्रोफेशनल्स के लिए 24x7 डिजिटल विस्तार: एक स्मार्ट वेबसाइट, 1-क्लिक पोस्टर स्टूडियो और 24x7 AI चैट असिस्टेंट की मदद से कोई भी व्यवसाय रात-दिन नए ग्राहकों से जुड़ सकता है।\n\n3. एक ही छत के नीचे भरोसेमंद परामर्श (Telemedicine, Legal & Astro-Vastu): अब परिवार घर बैठे सत्यापित डॉक्टरों से लाइव वीडियो परामर्श और तुरंत डिजिटल ई-प्रिस्क्रिप्शन रसीद पा सकते हैं, पंजीकृत अधिवक्ताओं से कानूनी मार्गदर्शन ले सकते हैं, तथा अनुभवी ज्योतिषाचार्यों से कुंडली व वास्तु परामर्श भी बुक कर सकते हैं।\n\nनिष्कर्ष: यदि आप भी Live Python & AI सीखना चाहते हैं या अपने व्यवसाय व सेवाओं को डिजिटल बनाना चाहते हैं, तो आज ही SamTech Digital (+91 7619953316) से जुड़ें।",
            ),
        )


    cur.execute("""
        CREATE TABLE IF NOT EXISTS podcasts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            created_at TEXT,
            title TEXT NOT NULL,
            guest_name TEXT NOT NULL,
            media_url TEXT NOT NULL,
            summary TEXT
        )
    """)
    cur.execute("SELECT COUNT(*) FROM podcasts")
    if cur.fetchone()[0] == 0:
        cur.execute(
            "INSERT INTO podcasts (created_at, title, guest_name, media_url, summary) VALUES (?, ?, ?, ?, ?)",
            (
                "06-12-2026",
                "Talk Python To Me: How AI Agents & FastAPI Are Shaping Modern Python Careers",
                "Michael Kennedy (Curated by SamTech Digital Academy)",
                "https://talkpython.fm",
                "आज के दौर में FastAPI, AsyncIO और AI Agents दुनिया भर की टेक कंपनियों की पहली पसंद बन चुके हैं। SamTech Digital Academy के ₹999/माह Live Practical Batch की निःशुल्क 30-मिनट Demo Class से जुड़ें: +91 7619953316"
            ),
        )

    cur.execute("""
        CREATE TABLE IF NOT EXISTS contracts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            signed_at TEXT,
            client_name TEXT NOT NULL,
            organization TEXT,
            phone TEXT NOT NULL,
            service_name TEXT NOT NULL,
            agreed_amount TEXT,
            digital_signature TEXT NOT NULL,
            client_ip TEXT
        )
    """)

    cur.execute("SELECT COUNT(*) FROM teachers")
    if cur.fetchone()[0] == 0:
        cur.execute(
            """
            INSERT INTO teachers (name, subject, qualification, fee, live_link)
            VALUES (?, ?, ?, ?, ?)
        """,
            (
                "सुधीर कुमार मिश्रा (Sudhir Sir)",
                "Python, FastAPI, React & AI Coding (Zero to Project)",
                "B.Tech (CS/IT) • Full-Stack & AI Engineer",
                "₹999/ घंटे (Live + Project)",
                "https://google.com",
            ),
        )
    cur.execute("SELECT COUNT(*) FROM blogs")
    if cur.fetchone()[0] == 0:
        cur.execute(
            """
            INSERT INTO blogs (created_at, author, title, category, content)
            VALUES (?, ?, ?, ?, ?)
        """,
            (
                "05-12-2026",
                "सुधीर कुमार मिश्रा (Founder & Tech Architect)",
                "AI और Python Automation से छोटे और मध्यम व्यापार कैसे अपना काम 10 गुना तेज़ कर सकते हैं?",
                "Software & AI Tech",
                "आज के समय में Artificial Intelligence (AI) और आधुनिक सॉफ्टवेयर (Python, FastAPI और AI Agents) के साथ कोई भी स्थानीय व्यापार, स्कूल या क्लीनिक अपने काम को 10 गुना तेज़ बना सकता है।\n\n1. स्मार्ट कस्टमर सपोर्ट और ऑटोमेटेड लीड मैनेजमेंट\n2. कागज़ी रजिस्टर से क्लाउड ऑटोमेशन (SmartHRMS और बिलिंग)\n3. AI टूल्स और डेटा एनालिटिक्स से सही निर्णय\n\nसंपर्क करें: +91 7619953316",
            ),
        )

    cur.execute("SELECT COUNT(*) FROM podcasts")
    if cur.fetchone()[0] == 0:
        cur.execute(
            """
            INSERT INTO podcasts (created_at, title, guest_name, media_url, summary)
            VALUES (?, ?, ?, ?, ?)
        """,
            (
                "05-12-2026",
                "AI और ऑटोमेशन से अपने मौजूदा व्यापार को कई गुना कैसे बढ़ाएं?",
                "सौजन्य: Raj Shamani (Figuring Out — Hindi Business & AI Podcast)",
                "https://youtube.com",
                "इस हिंदी संवाद में बताया गया है कि कैसे AI टूल्स और डिजिटल सिस्टम छोटे व मध्यम व्यापारों की मार्केटिंग और काम को ऑटोमेट करते हैं।",
            ),
        )

        # Permanent Seed Data so Blogs & Podcasts never vanish on Render restart
    cur.execute("SELECT COUNT(*) FROM podcasts")
    if cur.fetchone()[0] == 0:
        cur.executemany(
            "INSERT INTO podcasts (created_at, title, guest_name, media_url, summary) VALUES (?, ?, ?, ?, ?)",
            [
                (
                    "06-12-2026",
                    "Talk Python To Me: How AI Agents & FastAPI Are Shaping Modern Python Careers",
                    "Michael Kennedy (Curated by SamTech Digital Academy)",
                    "https://talkpython.fm",
                    "आज के दौर में FastAPI, AsyncIO और AI Agents दुनिया भर की टेक कंपनियों की पहली पसंद बन चुके हैं। SamTech Digital Academy के ₹999/माह Live Practical Batch की निःशुल्क 30-मिनट Demo Class से जुड़ें: +91 7619953316",
                ),
                (
                    "06-12-2026",
                    "Lex Fridman Podcast: The Future of AI Agents, Coding & Business Automation",
                    "Lex Fridman (Curated by SamTech Digital)",
                    "https://lexfridman.com",
                    "Artificial Intelligence किस तरह सॉफ्टवेयर डेवलपमेंट और छोटे-बड़े व्यापारों की कार्यप्रणाली को पूरी तरह बदल रहा है। अपने बिज़नेस या स्कूल के लिए AI असिस्टेंट और वेबसाइट बनवाने के लिए जुड़ें: +91 7619953316",
                ),
            ],
        )

    cur.execute("SELECT COUNT(*) FROM blogs")
    if cur.fetchone()[0] == 0:
        cur.executemany(
            "INSERT INTO blogs (created_at, author, title, category, content) VALUES (?, ?, ?, ?, ?)",
            [
                (
                    "06-12-2026",
                    "Sudhir Kumar Mishra (B.Tech • AI Architect)",
                    "2026 में Python और AI Agents सीखना छात्रों व व्यापारियों के लिए क्यों ज़रूरी है?",
                    "AI & Career",
                    "आज के डिजिटल युग में केवल किताबी पढ़ाई या पारंपरिक व्यापार काफी नहीं है। Python, FastAPI और Pydantic AI Agents की मदद से छात्र घर बैठे लाइव सॉफ्टवेयर बना सकते हैं और व्यापारी अपने ग्राहकों के लिए 24x7 ऑटोमेटेड सेल्स असिस्टेंट चला सकते हैं। SamTech Digital Academy में मात्र ₹999/माह में 100% लाइव प्रैक्टिकल ट्रेनिंग के साथ आज ही जुड़ें। संपर्क: +91 7619953316",
                ),
                (
                    "06-12-2026",
                    "Sudhir Kumar Mishra (SamTech Digital)",
                    "चुनाव प्रचार और लोकल बिज़नेस को डिजिटल बनाने के 5 अचूक तरीके",
                    "Digital Growth",
                    "आज हर मतदाता और ग्राहक मोबाइल पर सक्रिय है। अपनी कस्टम वेबसाइट, AI चैट असिस्टेंट, हाई-क्वालिटी प्रचार पोस्टर, और WhatsApp कैंपेन के ज़रिए आप कम खर्च में हज़ारों लोगों तक सीधा संदेश पहुँचा सकते हैं। अपने प्रोजेक्ट के लिए आज ही SamTech Digital से संपर्क करें: +91 7619953316",
                ),
            ],
        )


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
    with open(
        os.path.join(BASE_DIR, "static", "index.html"), "r", encoding="utf-8"
    ) as f:
        return f.read()


from fastapi.responses import PlainTextResponse


@app.get("/robots.txt", response_class=PlainTextResponse)
def robots_txt():
    return "User-agent: *\nAllow: /\nSitemap: https://onrender.com"


@app.get("/google28f6cdc12042dd6b.html", response_class=HTMLResponse)
def google_verify():
    return "google-site-verification: google28f6cdc12042dd6b.html"


@app.get("/sitemap.xml")
def sitemap_xml():
    xml = """<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://sitemaps.org">
        <url><loc>https://onrender.com</loc><priority>1.0</priority></url>
    </urlset>"""
    return Response(content=xml, media_type="application/xml")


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
def create_lead(lead: LeadCreate, request: Request):
    check_rate_limit(request)
    conn = get_db()
    cur = conn.cursor()
    now_str = datetime.now().strftime("%d-%m-%Y %I:%M %p")
    cur.execute(
        """
        INSERT INTO leads (created_at, client_name, city, phone, service, budget)
        VALUES (?, ?, ?, ?, ?, ?)
    """,
        (
            now_str,
            lead.client_name.strip(),
            lead.city.strip(),
            lead.phone.strip(),
            lead.service,
            lead.budget,
        ),
    )
    conn.commit()
    lead_id = cur.lastrowid
    conn.close()
    return {"id": lead_id, "message": "आपकी इंक्वायरी सफलतापूर्वक दर्ज हो गई है!"}


@app.get("/api/leads")
def list_leads(x_auth_token: str = Header(None)):
    if x_auth_token != ADMIN_SECRET:
        raise HTTPException(
            status_code=401, detail="अनधिकृत पहुँच (Invalid Admin Passcode)"
        )
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM leads ORDER BY id DESC")
    rows = [dict(r) for r in cur.fetchall()]
    conn.close()
    return rows

@app.patch("/api/leads/{lead_id}/status")
def toggle_lead_status(lead_id: int, x_auth_token: str = Header(None)):
    if x_auth_token != ADMIN_SECRET:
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
        raise HTTPException(
            status_code=401, detail="केवल Admin नया टास्क जोड़ सकते हैं"
        )
    conn = get_db()
    cur = conn.cursor()
    now_str = datetime.now().strftime("%d-%m-%Y %I:%M %p")
    cur.execute(
        "INSERT INTO partner_tasks (created_at, task_title, client_info) VALUES (?, ?, ?)",
        (now_str, task.task_title.strip(), task.client_info.strip()),
    )
    conn.commit()
    conn.close()
    return {"message": "अमित जी के लिए नया टास्क जुड़ गया!"}


@app.patch("/api/tasks/{task_id}/done")
def complete_task(task_id: int):
    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        "UPDATE partner_tasks SET status = 'Completed' WHERE id = ?", (task_id,)
    )
    conn.commit()
    conn.close()
    return {"status": "Completed"}


class TeacherCreate(BaseModel):
    name: str
    subject: str
    qualification: str = ""
    fee: str = "₹500 / माह"
    live_link: str = ""


@app.get("/api/teachers")
def list_teachers():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM teachers ORDER BY id DESC")
    rows = [dict(r) for r in cur.fetchall()]
    conn.close()
    return rows


@app.post("/api/teachers")
def add_teacher(t: TeacherCreate, x_auth_token: str = Header(None)):
    verify_staff(x_auth_token)
    conn = get_db()

    cur = conn.cursor()
    cur.execute(
        "INSERT INTO teachers (name, subject, qualification, fee, live_link) VALUES (?, ?, ?, ?, ?)",
        (
            t.name.strip(),
            t.subject.strip(),
            t.qualification.strip(),
            t.fee.strip(),
            t.live_link.strip(),
        ),
    )
    conn.commit()
    conn.close()
    return {"message": "शिक्षक प्रोफाइल सफलतापूर्वक जुड़ गई!"}

@app.patch("/api/teachers/{teacher_id}/online")
def toggle_teacher_online(teacher_id: int, x_auth_token: str = Header(None)):
    verify_staff(x_auth_token)
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT is_online FROM teachers WHERE id = ?", (teacher_id,))
    row = cur.fetchone()
    if not row:
        conn.close()
        raise HTTPException(status_code=404, detail="Not found")
    new_state = 0 if (row["is_online"] or 0) == 1 else 1
    cur.execute("UPDATE teachers SET is_online = ? WHERE id = ?", (new_state, teacher_id))
    conn.commit()
    conn.close()
    return {"is_online": new_state}


class BlogCreate(BaseModel):
    author: str = "Amit (Co-Founder)"
    title: str
    category: str = "Digital Media"
    content: str


@app.get("/api/blogs")
def list_blogs():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM blogs ORDER BY id DESC")
    rows = [dict(r) for r in cur.fetchall()]
    conn.close()
    return rows


@app.post("/api/blogs")
def add_blog(b: BlogCreate, x_auth_token: str = Header(None)):
    verify_staff(x_auth_token)
    conn = get_db()

    cur = conn.cursor()
    now_str = datetime.now().strftime("%d-%m-%Y %I:%M %p")
    cur.execute(
        "INSERT INTO blogs (created_at, author, title, category, content) VALUES (?, ?, ?, ?, ?)",
        (
            now_str,
            b.author.strip(),
            b.title.strip(),
            b.category.strip(),
            b.content.strip(),
        ),
    )
    conn.commit()
    conn.close()
    return {"message": "नया ब्लॉग लेख लाइव पब्लिश हो गया है!"}


class PodcastCreate(BaseModel):
    title: str
    guest_name: str
    media_url: str
    summary: str = ""


@app.get("/api/podcasts")
def list_podcasts():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM podcasts ORDER BY id DESC")
    rows = [dict(r) for r in cur.fetchall()]
    conn.close()
    return rows


@app.post("/api/podcasts")
def add_podcast(p: PodcastCreate, x_auth_token: str = Header(None)):
    verify_staff(x_auth_token)
    conn = get_db()

    cur = conn.cursor()
    now_str = datetime.now().strftime("%d-%m-%Y")
    cur.execute(
        "INSERT INTO podcasts (created_at, title, guest_name, media_url, summary) VALUES (?, ?, ?, ?, ?)",
        (
            now_str,
            p.title.strip(),
            p.guest_name.strip(),
            p.media_url.strip(),
            p.summary.strip(),
        ),
    )
    conn.commit()
    conn.close()
    return {"message": "नया पॉडकास्ट एपिसोड लाइव हो गया है!"}


@app.delete("/api/podcasts/{podcast_id}")
def delete_podcast(podcast_id: int, x_auth_token: str = Header(None)):
    verify_staff(x_auth_token)
    conn = get_db()
    cur = conn.cursor()
    cur.execute("DELETE FROM podcasts WHERE id = ?", (podcast_id,))
    conn.commit()
    conn.close()
    return {"message": "पॉडकास्ट एपिसोड हटा दिया गया है!"}


class ContractCreate(BaseModel):
    client_name: str
    organization: str = ""
    phone: str
    service_name: str
    agreed_amount: str = ""
    digital_signature: str


@app.post("/api/contracts")
def sign_contract(c: ContractCreate, request: Request):
    check_rate_limit(request)
    conn = get_db()
    cur = conn.cursor()
    now_str = datetime.now().strftime("%d-%m-%Y %I:%M %p")
    ip_addr = request.client.host if request.client else "unknown"
    cur.execute(
        "INSERT INTO contracts (signed_at, client_name, organization, phone, service_name, agreed_amount, digital_signature, client_ip) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        (
            now_str,
            c.client_name.strip(),
            c.organization.strip(),
            c.phone.strip(),
            c.service_name.strip(),
            c.agreed_amount.strip(),
            c.digital_signature.strip(),
            ip_addr,
        ),
    )
    conn.commit()
    conn.close()
    return {
        "message": "डिजिटल सर्विस कॉन्ट्रैक्ट सफलतापूर्वक साइन हो गया है!",
        "signed_at": now_str,
    }


@app.get("/api/contracts")
def list_contracts(x_auth_token: str = Header(None)):
    verify_staff(x_auth_token)
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM contracts ORDER BY id DESC")
    rows = [dict(r) for r in cur.fetchall()]
    conn.close()
    return rows


from fastapi import Request
from fastapi.responses import PlainTextResponse
import traceback


@app.exception_handler(Exception)
async def debug_exception_handler(request: Request, exc: Exception):
    return PlainTextResponse(traceback.format_exc(), status_code=500)


class AIChatRequest(BaseModel):
    message: str


@app.post("/api/ai-assistant")
async def ai_assistant_endpoint(req: AIChatRequest, request: Request):
    check_rate_limit(request)
    from ai_lead_agent import analyze_lead_smart

    analysis = await analyze_lead_smart(req.message)
    return analysis.model_dump()
