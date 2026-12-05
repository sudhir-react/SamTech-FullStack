# 🚀 SamTech Digital — Full-Stack Digital Media, SaaS & EdTech Platform

**SamTech Digital** is a production-grade, mobile-responsive full-stack web application built with **Python (FastAPI)**, **React 18**, and **SQLite**, designed for digital media agencies, election campaign management, custom business software demos, and live online coding education.

🌐 **Live Production Portal:** `https://onrender.com`  
👨‍💻 **Tech Architect:** Sudhir Kumar Mishra (Backend & AI Infrastructure Engineer)  
🤝 **Co-Founder & Operations:** Amit

---

## ✨ Key Modules & Features

1. **🎯 Live Client Demo Hub (Sales Showcase):**
   - Instant interactive previews tailored for **Election Campaigns**, **Schools/Offices (SmartHRMS)**, **Clinics/Labs (OPD Billing)**, and **Local Retail Businesses**.
2. **🎨 Dual-Photo Promotional Poster Studio (HTML5 Canvas):**
   - Real-time client-side poster generator with customizable headlines, candidate/owner dual-photo frames, UP/CG festive & political themes, and 1-click HD PNG download.
3. **📲 Automated CRM & Direct WhatsApp Lead Routing:**
   - Captures client service inquiries into the database and redirects users directly to WhatsApp (`+91 7619953316`) with pre-filled structured quotation requests.
4. **🔐 Role-Based Admin & Partner Hub:**
   - Separate dashboards for **Admin** (lead status tracking, CSV export, revenue analytics) and **Co-Founder Partner Hub** (daily field task tracker, content publishing).
5. **📰 Dynamic Blog & 🎙️ Embedded Podcast Studio:**
   - Authenticated publishing system supporting long-form articles and embedded YouTube/audio podcast episodes directly inside the portal.
6. **🎓 SamTech Digital Academy:**
   - Live coding educator directory and 1-click demo class booking workflow for Python, FastAPI, React, and AI engineering courses.

---

## 🛡️ Security & Production Architecture

- **Token-Based Write Protection (`X-Auth-Token`):** All `POST` and `DELETE` endpoints for blogs, podcasts, and educators validate staff tokens against environment variables (`ADMIN_SECRET`, `PARTNER_SECRET`).
- **In-Memory Rate Limiting (`HTTP 429`):** Protects lead submission endpoints against automated bot spam by capping requests per client IP within a rolling 60-second window.
- **Zero Hardcoded Secrets:** Sensitive credentials are loaded dynamically via `os.getenv()` on Render Cloud.
- **Technical SEO Ready:** Includes semantic meta tags, dynamic `/robots.txt`, `/sitemap.xml`, and verified **Google Search Console** ownership.

---

## 🛠️ Tech Stack

- **Backend:** Python 3.11+, FastAPI, Uvicorn, Pydantic, SQLite3
- **Frontend:** React 18 (Zero-Build CDN Architecture), HTML5 Canvas API, Custom Responsive CSS
- **Deployment & Cloud:** GitHub, Render Cloud (`render.yaml`), Google Search Console

---

## ⚙️ Local Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd SamTech-FullStack
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the FastAPI server:**
   ```bash
   uvicorn main:app --reload
   ```

4. **Open in browser:**
   Visit `http://127.0.0.1:8000`

---

## 📞 Contact & Collaboration

- **Sudhir Kumar Mishra** — Backend & AI Infrastructure Engineer  
- **Phone / WhatsApp:** `+91 761995******`  
- **Email:** `sudhiripp@hotmail.com`
