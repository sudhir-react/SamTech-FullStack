const e = React.createElement;
const { useState } = React;

function App() {
    const [tab, setTab] = useState("home");
    const [form, setForm] = useState({
        client_name: "",
        city: "",
        phone: "",
        service: "Digital Media & Social Branding",
        budget: "₹5,000 – ₹15,000"
    });
    const [token, setToken] = useState("");
    const [isAdmin, setIsAdmin] = useState(false);
    const [leads, setLeads] = useState([]);
    const [showVideo, setShowVideo] = useState(true);


    const services = [
        {
            icon: "📢",
            title: "Digital Media & Branding",
            desc: "व्यापार, कोचिंग और जनसंपर्क के लिए आधुनिक सोशल मीडिया ब्रांडिंग",
            points: ["दैनिक HD पोस्टर व त्योहार बैनर", "प्रमोशनल शॉर्ट वीडियो रील्स", "Facebook, Instagram & YouTube ग्रोथ", "डिजिटल विज़िटिंग कार्ड व SEO"]
        },
        {
            icon: "📲",
            title: "Bulk Voice Call, SMS & Election Tech",
            desc: "विधानसभा व पंचायत चुनावों के लिए हाई-स्पीड वॉर-रूम समाधान",
            points: ["50,000+ मतदाताओं तक Voice Call (OBD)", "TRAI DLT अप्रूव्ड Official Bulk SMS", "बूथ वोटर लिस्ट सर्च व HD मतदान पर्ची", "Official WhatsApp API कैंपेन"]
        },
        {
            icon: "⚡",
            title: "React + Python Full-Stack Software",
            desc: "स्कूल, क्लीनिक और कंपनियों के लिए कस्टम वेब व SaaS ऐप्स",
            points: ["SmartHRMS Cloud (हाज़िरी व सैलरी स्लिप)", "Clinic & Pathology बिलिंग सॉफ्टवेयर", "आधुनिक बिज़नेस वेबसाइट व ई-कॉमर्स", "Python FastAPI डेटा ऑटोमेशन"]
        }
    ];

    async function handleSubmit(ev) {
        ev.preventDefault();
        const res = await fetch("/api/leads", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
        });
        if (res.ok) {
            const msg = "नमस्ते SamTech Digital,\nनाम: " + form.client_name + "\nशहर: " + form.city + "\nमोबाइल: " + form.phone + "\nसेवा: " + form.service + "\nबजट: " + form.budget;
            // window.open("https://whatsapp.com" + encodeURIComponent(msg), "_blank");
            const waBase = "https://whatsapp.com" + "send?phone=917619953316&text=";
            window.open(waBase + encodeURIComponent(msg), "_blank");

            setForm({ ...form, client_name: "", city: "", phone: "" });
            alert("✅ आपकी इंक्वायरी FastAPI सर्वर पर सुरक्षित हो गई है!");
        }
    }

    async function loginAdmin() {
        const res = await fetch("/api/leads", { headers: { "X-Admin-Token": token } });
        if (res.ok) {
            setLeads(await res.json());
            setIsAdmin(true);
        } else {
            alert("❌ गलत पासकोड! (Default: Admin@123)");
        }
    }

    async function toggleLead(id) {
        await fetch("/api/leads/" + id + "/status", { method: "PATCH", headers: { "X-Admin-Token": token } });
        loginAdmin();
    }

    return e("div", { className: "min-h-screen flex flex-col" },
        // NAVBAR
        // e("nav", { className: "sticky top-0 z-50 glass border-b border-slate-800 px-6 py-4" },
        //     e("div", { className: "max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-4" },
        //         e("div", { onClick: () => setTab("home"), className: "flex items-center gap-3 cursor-pointer" },
        //             e("div", { className: "w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-orange-500 flex items-center justify-center font-black text-white shadow-lg" }, "ST"),
        //             e("div", null,
        //                 e("h1", { className: "text-xl font-extrabold text-white" }, "SamTech Digital"),
        //                 e("p", { className: "text-[11px] text-amber-400 font-bold" }, "REACT + PYTHON FULL-STACK AGENCY")
        //             )
        //         ),
        //         e("div", { className: "flex items-center gap-3 text-sm font-bold" },
        //             e("button", { onClick: () => setTab("home"), className: "px-3 py-1.5 rounded-lg " + (tab === "home" ? "bg-blue-600 text-white" : "text-slate-300") }, "होम व सेवाएं"),
        //             e("button", { onClick: () => setTab("contact"), className: "px-3 py-1.5 rounded-lg " + (tab === "contact" ? "bg-orange-600 text-white" : "text-slate-300") }, "कोटेशन लें"),
        //             e("button", { onClick: () => setTab("admin"), className: "px-3 py-1.5 rounded-lg " + (tab === "admin" ? "bg-amber-500 text-slate-950" : "text-amber-400") }, "🔐 Admin")
        //         )
        //     )
        // ),
       // return e("div", { className: "min-h-screen flex flex-col" },
        // LIVE ANIMATED MARQUEE BANNER
        e("div", { className: "marquee-strip" },
            e("div", { className: "marquee-content" },
                "📢 लाइव डिजिटल प्रचार अपडेट: आगामी यूपी विधानसभा एवं पंचायत चुनाव के लिए 50,000+ Bulk Voice Call (OBD), Official SMS, बूथ वोटर स्लिप व दैनिक HD पोस्टर अभियान जारी है — अभी अपना क्षेत्र सुरक्षित करें: +91 7619953316 🚀"
            )
        ),

        // NAVBAR WITH CUSTOM SVG LOGO
        e("nav", { className: "sticky top-0 z-50 glass border-b border-slate-800 px-6 py-4" },
            e("div", { className: "max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-4" },
                e("div", { onClick: () => setTab("home"), className: "flex items-center gap-3 cursor-pointer" },
                    e("svg", { width: "44", height: "44", viewBox: "0 0 64 64", fill: "none" },
                        e("defs", null,
                            e("linearGradient", { id: "samGrad", x1: "0", y1: "0", x2: "64", y2: "64", gradientUnits: "userSpaceOnUse" },
                                e("stop", { offset: "0%", stopColor: "#3b82f6" }),
                                e("stop", { offset: "100%", stopColor: "#f97316" })
                            )
                        ),
                        e("rect", { width: "64", height: "64", rx: "16", fill: "url(#samGrad)" }),
                        e("path", { d: "M20 22L32 14L44 22V42L32 50L20 42V22Z", stroke: "#ffffff", strokeWidth: "3", fill: "rgba(5,8,20,0.35)" }),
                        e("circle", { cx: "32", cy: "32", r: "6", fill: "#facc15" })
                    ),
                    e("div", null,
                        e("h1", { className: "text-xl font-extrabold text-white" }, "SamTech Digital"),
                        e("p", { className: "text-[11px] text-amber-400 font-bold" }, "DIGITAL MEDIA & TECH AGENCY")
                    )
                ),
                e("div", { className: "flex items-center gap-3 text-sm font-bold" },
                    e("button", { onClick: () => setTab("home"), className: "px-3 py-1.5 rounded-lg " + (tab === "home" ? "bg-blue-600 text-white" : "text-slate-300") }, "होम व सेवाएं"),
                    e("button", { onClick: () => setTab("contact"), className: "px-3 py-1.5 rounded-lg " + (tab === "contact" ? "bg-orange-600 text-white" : "text-slate-300") }, "कोटेशन लें"),
                    e("button", { onClick: () => setTab("admin"), className: "px-3 py-1.5 rounded-lg " + (tab === "admin" ? "bg-amber-500 text-slate-950" : "text-amber-400") }, "🔐 Admin")
                )
            )
        ),


                // MAIN
        e("main", { className: "flex-1 max-w-6xl w-full mx-auto px-5 py-10" },
            tab === "home" && e("div", { className: "space-y-12" },
                e("section", { className: "glass rounded-3xl p-8 sm:p-12 text-center border border-blue-500/30" },
                    e("span", { className: "inline-block px-4 py-1 rounded-full bg-blue-500/15 text-blue-300 text-xs font-bold mb-4" }, "Powered by React 18 & Python FastAPI"),
                    e("h2", { className: "text-3xl sm:text-5xl font-extrabold mb-4" }, "आधुनिक तकनीक और डिजिटल मीडिया की शक्ति"),
                    e("p", { className: "text-slate-400 max-w-2xl mx-auto mb-8" }, "SamTech Digital (सुधीर एवं अमित) — व्यापार, स्कूल, क्लीनिक और चुनावी अभियानों के लिए हाई-स्पीड सॉफ्टवेयर, Bulk Voice/SMS और डिजिटल ब्रांडिंग समाधान।"),
                    e("div", { className: "flex flex-wrap justify-center gap-4" },
                        e("button", { onClick: () => setTab("contact"), className: "px-6 py-3 rounded-xl bg-blue-600 font-bold text-white" }, "🚀 प्रोजेक्ट / प्रचार बुक करें"),
                        e("a", { href: "tel:+917619953316", className: "px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-extrabold" }, "📞 +91 7619953316")
                    )
                ),
                e("div", { className: "grid md:grid-cols-3 gap-6" },
                    services.map((s, idx) => e("div", { key: idx, className: "glass rounded-2xl p-6 flex flex-col justify-between" },
                        e("div", null,
                            e("div", { className: "text-3xl mb-3" }, s.icon),
                            e("h4", { className: "text-xl font-bold mb-2" }, s.title),
                            e("p", { className: "text-sm text-slate-400 mb-4" }, s.desc),
                            e("ul", { className: "space-y-2 text-sm text-slate-300 mb-6" },
                                s.points.map((pt, i) => e("li", { key: i }, "✔ " + pt))
                            )
                        ),
                        e("button", { onClick: () => { setForm({ ...form, service: s.title }); setTab("contact"); }, className: "w-full py-2.5 rounded-xl bg-slate-800 hover:bg-blue-600 font-bold text-sm" }, "अभी चुनें →")
                    ))
                ),
                e("div", { className: "grid md:grid-cols-2 gap-6" },
                    e("div", { className: "glass rounded-2xl p-6 border-l-4 border-orange-500" },
                        e("h4", { className: "text-lg font-bold text-blue-400" }, "सुधीर कुमार मिश्रा (Sudhir Kumar Mishra)"),
                        e("p", { className: "text-xs text-amber-400 font-bold mb-2" }, "Co-Founder & Full-Stack Tech Architect (B.Tech)"),
                        e("p", { className: "text-sm text-slate-300" }, "React, Python FastAPI सॉफ्टवेयर डेवलपमेंट, डेटा ऑटोमेशन और Bulk Campaign इंफ्रास्ट्रक्चर।")
                    ),
                    e("div", { className: "glass rounded-2xl p-6 border-l-4 border-blue-500" },
                        e("h4", { className: "text-lg font-bold text-blue-400" }, "अमित (Amit)"),
                        e("p", { className: "text-xs text-amber-400 font-bold mb-2" }, "Co-Founder & Client Operations Head"),
                        e("p", { className: "text-sm text-slate-300" }, "क्लाइंट रिलेशनशिप, फील्ड मार्केटिंग, मीडिया समन्वय और बिज़नेस विस्तार।")
                    )
                )
            ),

            tab === "contact" && e("div", { className: "max-w-xl mx-auto glass rounded-3xl p-8 border border-blue-500/30" },
                e("h3", { className: "text-2xl font-extrabold mb-6 text-center" }, "📲 प्रोजेक्ट व कोटेशन फॉर्म"),
                e("form", { onSubmit: handleSubmit, className: "space-y-4" },
                    e("input", { type: "text", required: true, placeholder: "आपका नाम / संस्था *", value: form.client_name, onChange: ev => setForm({ ...form, client_name: ev.target.value }), className: "w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white" }),
                    e("input", { type: "text", required: true, placeholder: "शहर / जिला *", value: form.city, onChange: ev => setForm({ ...form, city: ev.target.value }), className: "w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white" }),
                    e("input", { type: "tel", required: true, placeholder: "मोबाइल नंबर *", value: form.phone, onChange: ev => setForm({ ...form, phone: ev.target.value }), className: "w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white" }),
                    e("select", { value: form.service, onChange: ev => setForm({ ...form, service: ev.target.value }), className: "w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white" },
                        e("option", null, "Digital Media & Social Branding"),
                        e("option", null, "Bulk Voice Call, SMS & Election Tech"),
                        e("option", null, "React + Python Full-Stack Software")
                    ),
                    e("select", { value: form.budget, onChange: ev => setForm({ ...form, budget: ev.target.value }), className: "w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white" },
                        e("option", null, "₹5,000 – ₹15,000"),
                        e("option", null, "₹15,000 – ₹35,000"),
                        e("option", null, "₹35,000 से अधिक")
                    ),
                    e("button", { type: "submit", className: "w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 font-extrabold text-white" }, "🚀 सबमिट करें और WhatsApp पर जुड़ें")
                )
            ),

            tab === "admin" && e("div", { className: "glass rounded-3xl p-8" },
                !isAdmin ? e("div", { className: "max-w-sm mx-auto text-center space-y-4" },
                    e("h3", { className: "text-xl font-bold" }, "🔐 SamTech Admin CRM"),
                    e("input", { type: "password", placeholder: "Passcode (Admin@123)", value: token, onChange: ev => setToken(ev.target.value), className: "w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-center text-white" }),
                    e("button", { onClick: loginAdmin, className: "w-full py-3 rounded-xl bg-amber-500 text-slate-950 font-extrabold" }, "डैशबोर्ड खोलें")
                ) : e("div", { className: "overflow-x-auto" },
                    e("div", { className: "flex justify-between items-center mb-4" },
                        e("h3", { className: "text-xl font-bold text-amber-400" }, "📊 सर्वर क्लाइंट लीड्स (" + leads.length + ")"),
                        e("button", { onClick: () => setIsAdmin(false), className: "px-3 py-1 bg-red-600 rounded-lg text-xs font-bold" }, "Lock")
                    ),
                    e("table", { className: "w-full text-left text-sm" },
                        e("thead", null, e("tr", { className: "border-b border-slate-800 text-slate-400" },
                            e("th", { className: "p-2" }, "दिनांक"),
                            e("th", { className: "p-2" }, "क्लाइंट"),
                            e("th", { className: "p-2" }, "मोबाइल"),
                            e("th", { className: "p-2" }, "सेवा व बजट"),
                            e("th", { className: "p-2" }, "स्थिति")
                        )),
                        e("tbody", null, leads.map(l => e("tr", { key: l.id, className: "border-b border-slate-800" },
                            e("td", { className: "p-2 text-xs text-slate-400" }, l.created_at),
                            e("td", { className: "p-2 font-bold" }, l.client_name + " (" + l.city + ")"),
                            e("td", { className: "p-2" }, l.phone),
                            e("td", { className: "p-2" }, l.service + " — " + l.budget),
                            e("td", { className: "p-2" }, e("button", { onClick: () => toggleLead(l.id), className: "px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-400" }, l.status))
                        )))
                    )
                )
            )
        ),

        e("footer", { className: "text-center py-6 border-t border-slate-900 text-xs text-slate-500" }, "© 2026 SamTech Digital | React 18 & Python FastAPI | Founders: Sudhir & Amit"),
                
        // SIDE FLOATING LIVE VIDEO WIDGET
        showVideo ? e("div", { className: "side-video-box" },
            e("div", { className: "side-video-header" },
                e("span", null, e("span", { className: "live-dot" }), "🔴 LIVE प्रचार रील एवं डेमो"),
                e("button", { onClick: () => setShowVideo(false), style: { background: "transparent", color: "#fff", fontWeight: "bold", fontSize: "0.9rem" } }, "✖")
            ),
            e("video", {
                src: "/static/promo.mp4",
                controls: true,
                autoPlay: true,
                muted: true,
                loop: true,
                style: { width: "100%", height: "168px", objectFit: "cover", display: "block", background: "#000" }
            }),
            e("div", { style: { padding: "0.6rem", textAlign: "center", fontSize: "0.78rem", color: "#cbd5e1" } },
                "अपनी ऐसी ही चुनावी रील बनवाने के लिए ",
                e("strong", { onClick: () => setTab("contact"), style: { color: "#facc15", cursor: "pointer", textDecoration: "underline" } }, "यहाँ क्लिक करें")
            )
        ) : e("button", {
            onClick: () => setShowVideo(true),
            style: { position: "fixed", bottom: "20px", right: "20px", background: "#ea580c", color: "#fff", padding: "0.75rem 1.2rem", borderRadius: "999px", fontWeight: "bold", boxShadow: "0 8px 20px rgba(0,0,0,0.5)", zIndex: 9999 }
        }, "▶️ Live प्रचार वीडियो देखें")

    );
}

ReactDOM.createRoot(document.getElementById("root")).render(e(App));
