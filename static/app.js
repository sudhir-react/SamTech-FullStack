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
        const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState({ task_title: "", client_info: "" });
    const [partnerAuth, setPartnerAuth] = useState(false);
    const [partnerPin, setPartnerPin] = useState("");
    const [demoType, setDemoType] = useState("election");

    const [teachers, setTeachers] = useState([]);
    const [teacherForm, setTeacherForm] = useState({
        name: "", subject: "", qualification: "", fee: "₹500 / माह", live_link: ""
    });

    const [blogs, setBlogs] = useState([]);
    const [openBlogId, setOpenBlogId] = useState(null);
    const [blogForm, setBlogForm] = useState({
        author: "अमित (Co-Founder)",
        title: "",
        category: "Digital Media & Election",
        content: ""
    });

    async function loadBlogs() {
        const res = await fetch("/api/blogs");
        if (res.ok) setBlogs(await res.json());
    }

    async function publishBlog(ev) {
        ev.preventDefault();
        if (!blogForm.title || !blogForm.content) return;
        const res = await fetch("/api/blogs", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-Auth-Token": partnerPin || token || prompt("कृपया Staff / Admin PIN दर्ज करें:") || "",

            },
            body: JSON.stringify(blogForm)
        });
        if (res.ok) {
            setBlogForm({ ...blogForm, title: "", content: "" });
            loadBlogs();
            alert("✅ आपका ब्लॉग पोस्ट वेबसाइट पर लाइव हो गया है!");
        } else {
            const err = await res.json();
            alert("❌ पब्लिश विफल: " + (err.detail || "कृपया सही Admin/Partner PIN से लॉगिन करें!"));
        }

    }

        const [podcasts, setPodcasts] = useState([]);
    const [podForm, setPodForm] = useState({ title: "", guest_name: "", media_url: "", summary: "" });

    async function loadPodcasts() {
        const res = await fetch("/api/podcasts");
        if (res.ok) setPodcasts(await res.json());
    }
        async function publishPodcast(ev) {
        ev.preventDefault();
        if (!podForm.title.trim() || !podForm.guest_name.trim() || !podForm.media_url.trim()) {
            alert("⚠️ कृपया एपिसोड शीर्षक, होस्ट का नाम और ऑडियो/पेज लिंक तीनों भरें!");
            return;
        }
        const pin = partnerPin || token || prompt("कृपया Staff / Admin PIN दर्ज करें:") || "";
        if (!pin) return;
        const res = await fetch("/api/podcasts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-Auth-Token": pin.trim()
            },
            body: JSON.stringify(podForm)
        });
        if (res.ok) {
            setPodForm({ title: "", guest_name: "", media_url: "", summary: "" });
            loadPodcasts();
            alert("🎙️ नया पॉडकास्ट एपिसोड लाइव हो गया है!");
        } else {
            const err = await res.json().catch(() => ({}));
            alert("❌ पब्लिश नहीं हुआ: " + (err.detail || "PIN या लिंक जाँचें"));
        }
    }


    async function removePodcast(id) {
        if (!confirm("क्या आप वाकई इस पॉडकास्ट को हटाना चाहते हैं?")) return;
        const res = await fetch("/api/podcasts/" + id, {
            method: "DELETE",
            headers: { "X-Auth-Token": partnerPin || token }
        });
        if (res.ok) {
            loadPodcasts();
        } else {
            alert("❌ हटाने के लिए कृपया Admin/Partner PIN से लॉगिन करें!");
        }
    }

        const [contractForm, setContractForm] = useState({
        client_name: "",
        organization: "",
        phone: "",
        service_name: "React + Python Full-Stack Software",
        agreed_amount: "",
        digital_signature: "",
        accepted: false
    });

    async function submitContract(ev) {
        ev.preventDefault();
        if (!contractForm.accepted) {
            alert("⚠️ कृपया पहले सभी नियम व शर्तों (Terms & Conditions) को स्वीकार करें!");
            return;
        }
        const res = await fetch("/api/contracts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(contractForm)
        });
        if (res.ok) {
            const data = await res.json();
            const msg = "📜 *DIGITAL SERVICE AGREEMENT SIGNED* ✅\n\n*क्लाइंट:* " + contractForm.client_name + "\n*संस्थान:* " + (contractForm.organization || "N/A") + "\n*मोबाइल:* " + contractForm.phone + "\n*सेवा:* " + contractForm.service_name + "\n*तय राशि:* " + (contractForm.agreed_amount || "As per quote") + "\n*Digital Signature:* " + contractForm.digital_signature + "\n*समय:* " + data.signed_at;
            const waUrl = "https://api.whatsapp." + "com/send?phone=9176199533" + "16&text=" + encodeURIComponent(msg);
            window.location.href = waUrl;
        }
    }
    const [aiQuery, setAiQuery] = useState("");
    const [aiResult, setAiResult] = useState(null);
    const [aiLoading, setAiLoading] = useState(false);

    async function askAiAssistant(ev) {
        ev.preventDefault();
        if (!aiQuery.trim()) return;
        setAiLoading(true);
        const res = await fetch("/api/ai-assistant", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: aiQuery })
        });
        if (res.ok) {
            setAiResult(await res.json());
        }
        setAiLoading(false);
    }
    function shareOnWhatsApp(titleText) {
        const portalUrl = "https://samtech-fullstack-1.onrender.com/";
        const msg = "🚀 *" + titleText + "*\n\nदेखें SamTech Digital (Live Python & AI Classes ₹999/माह, AI Agents & Digital Solutions):\n👉 " + portalUrl + "\n📲 संपर्क: +91 7619953316";
        const waLink = "https://" + "api." + "whatsapp.com" + "/send?text=" + encodeURIComponent(msg);
        window.open(waLink, "_blank") || (window.location.href = waLink);
    }

        function openUpiPayment(serviceName, feeText) {
        const upiId = "sudhir.91@superyes";
        const numericAmt = String(feeText || "").replace(/[^0-9]/g, "") || "0";
        const upiUrl = "upi://pay?pa=" + encodeURIComponent(upiId) +
            "&pn=" + encodeURIComponent("SamTech Digital") +
            (numericAmt !== "0" ? "&am=" + numericAmt : "") +
            "&cu=INR&tn=" + encodeURIComponent(serviceName);
        window.location.href = upiUrl;
    }



    async function loadTeachers() {
        const res = await fetch("/api/teachers");
        if (res.ok) setTeachers(await res.json());
    }

    async function registerTeacher(ev) {
        ev.preventDefault();
        if (!teacherForm.name || !teacherForm.subject) return;
        const res = await fetch("/api/teachers", {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            "X-Auth-Token": partnerPin || token
        },

            body: JSON.stringify(teacherForm)
        });
        if (res.ok) {
            setTeacherForm({ name: "", subject: "", qualification: "", fee: "₹500 / माह", live_link: "" });
            loadTeachers();
            alert("✅ शिक्षक प्रोफाइल पोर्टल पर लाइव हो गई है!");
        }
    }

    async function loadTasks() {
        const res = await fetch("/api/tasks");
        if (res.ok) setTasks(await res.json());
    }

    async function createPartnerTask(ev) {
        ev.preventDefault();
        if (!newTask.task_title) return;
        const res = await fetch("/api/tasks", {
            method: "POST",
            headers: { "Content-Type": "application/json", "X-Admin-Token": token },
            body: JSON.stringify(newTask)
        });
        if (res.ok) {
            setNewTask({ task_title: "", client_info: "" });
            loadTasks();
            alert("✅ अमित जी के पोर्टल पर नया टास्क जुड़ गया!");
        }
    }

    async function markTaskDone(id) {
        await fetch("/api/tasks/" + id + "/done", { method: "PATCH" });
        loadTasks();
    }


        const [poster, setPoster] = useState({
        mode: "birthday", // birthday | tribute | festival
        mainName: "Advin  'john'",
        titleBadge: "जन्मदिन की हार्दिक शुभकामनाएं एवं बधाई",
        message: "भगवान भोलेनाथ से प्रार्थना है कि आपके जीवन में सदैव खुशियाँ, सफलता और समृद्धि बनी रहे।",
        senderName: "alexa' — 377 विधानसभा जहूराबाद, गाज़ीपुर",
        mainPhoto: null,
        senderPhoto: null
    });

    function handleDualPhoto(ev, key) {
        const file = ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (event) {
            const img = new Image();
            img.onload = function () {
                setPoster(prev => {
                    const updated = { ...prev, [key]: img };
                    setTimeout(() => drawPromoCanvas(updated), 50);
                    return updated;
                });
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }

    function drawPromoCanvas(data = poster) {
        const canvas = document.getElementById("samtechPosterCanvas");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");

        // 1. अवसर के अनुसार बैकग्राउंड (जन्मदिन / श्रद्धांजलि / त्योहार)
        const grad = ctx.createLinearGradient(0, 0, 600, 650);
        if (data.mode === "tribute") {
            grad.addColorStop(0, "#7c2d12");
            grad.addColorStop(0.5, "#1c1917");
            grad.addColorStop(1, "#451a03");
        } else if (data.mode === "festival") {
            grad.addColorStop(0, "#ea580c");
            grad.addColorStop(0.5, "#fef3c7");
            grad.addColorStop(1, "#15803d");
        } else {
            // Birthday Warm Golden & Cream Layout
            grad.addColorStop(0, "#f59e0b");
            grad.addColorStop(0.45, "#fef9c3");
            grad.addColorStop(1, "#fde047");
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 600, 650);

        // 2. बाहरी सुनहरा/लाल फ्रेम बॉर्डर
        ctx.strokeStyle = data.mode === "tribute" ? "#facc15" : "#b91c1c";
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, 580, 630);

        // 3. बाईं तरफ मुख्य व्यक्ति की बड़ी पोर्ट्रेट फोटो (इमेज की तरह)
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(24, 35, 235, 340, 18);
        ctx.fillStyle = "#1e293b";
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = data.mode === "tribute" ? "#facc15" : "#dc2626";
        ctx.stroke();
        ctx.clip();

        if (data.mainPhoto) {
            ctx.drawImage(data.mainPhoto, 24, 35, 235, 340);
        } else {
            ctx.fillStyle = "#cbd5e1";
            ctx.font = "bold 16px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("मुख्य व्यक्ति की फोटो", 141, 205);
        }
        ctx.restore();

        // 4. दाईं तरफ शीर्ष लाल/सुनहरा रिबन बैज
        ctx.fillStyle = data.mode === "tribute" ? "#dc2626" : "#b91c1c";
        ctx.fillRect(275, 38, 300, 44);
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 16px sans-serif";
        ctx.textAlign = "center";
        const topLabel = data.mode === "tribute" ? "🪔 भावपूर्ण श्रद्धांजलि 🪔" : (data.mode === "festival" ? "🎉 हार्दिक शुभकामनाएं 🎉" : "🎂 टीम के अभिन्न अंग एवं प्रिय 🎂");
        ctx.fillText(topLabel, 425, 66);

        // 5. मुख्य व्यक्ति का बड़ा नाम (मोटे अक्षरों में)
        ctx.fillStyle = data.mode === "tribute" ? "#facc15" : "#1e3a8a";
        ctx.font = "bold 28px sans-serif";
        ctx.fillText(data.mainName.substring(0, 24), 425, 130);

        // 6. मुख्य शीर्षक (जन्मदिन / श्रद्धांजलि / त्योहार)
        ctx.fillStyle = data.mode === "tribute" ? "#ffffff" : "#dc2626";
        ctx.font = "bold 22px sans-serif";
        wrapPosterLines(ctx, data.titleBadge, 425, 175, 290, 28);

        // 7. भावनात्मक संदेश / प्रार्थना
        ctx.fillStyle = data.mode === "tribute" ? "#e7e5e4" : "#1f2937";
        ctx.font = "bold 15px sans-serif";
        wrapPosterLines(ctx, data.message, 425, 255, 290, 22);

        // 8. दाईं तरफ नीचे सजावटी प्रतीक (केक / दीपक / फूल)
        ctx.font = "44px sans-serif";
        const symbol = data.mode === "tribute" ? "🪔💐🙏" : (data.mode === "festival" ? "🇮🇳✨🌺" : "🎂🌹💐");
        ctx.fillText(symbol, 425, 375);

        // 9. निवेदक / सौजन्यकर्ता की फोटो (दाएँ नीचे कोने में)
        ctx.save();
        ctx.beginPath();
        ctx.arc(515, 470, 52, 0, Math.PI * 2);
        ctx.fillStyle = "#0f172a";
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#facc15";
        ctx.stroke();
        ctx.clip();

        if (data.senderPhoto) {
            ctx.drawImage(data.senderPhoto, 463, 418, 104, 104);
        } else {
            ctx.fillStyle = "#facc15";
            ctx.font = "bold 11px sans-serif";
            ctx.fillText("निवेदक फोटो", 515, 474);
        }
        ctx.restore();

        // 10. शुभकामना / निवेदक टेक्स्ट बॉक्स (बाएँ नीचे)
        ctx.fillStyle = data.mode === "tribute" ? "rgba(255,255,255,0.12)" : "rgba(185, 28, 28, 0.12)";
        ctx.fillRect(24, 415, 420, 105);
        ctx.fillStyle = data.mode === "tribute" ? "#fde047" : "#991b1b";
        ctx.font = "bold 17px sans-serif";
        ctx.fillText(data.mode === "tribute" ? "ईश्वर पुण्य आत्मा को शांति दें" : "सदैव सुखी रहें, निरंतर आगे बढ़ें...", 234, 455);
        ctx.fillStyle = data.mode === "tribute" ? "#ffffff" : "#111827";
        ctx.font = "14px sans-serif";
        ctx.fillText("सौजन्य: SamTech Digital Studio", 234, 490);

        // 11. निचली चौड़ी लाल-सुनहरी पट्टी (Footer Strip — इमेज की तरह)
        ctx.fillStyle = "#b91c1c";
        ctx.fillRect(14, 540, 572, 62);
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 3;
        ctx.strokeRect(14, 540, 572, 62);

        ctx.fillStyle = "#ffffff";

        ctx.font = "bold 19px sans-serif";
        ctx.fillText(data.senderName.substring(0, 44), 300, 578);

        // 12. सबसे नीचे आपका ब्रांड वॉटरमार्क
        ctx.fillStyle = "#090d16";
        ctx.fillRect(10, 608, 580, 32);
        ctx.fillStyle = "#facc15";
        ctx.font = "bold 13px sans-serif";
        ctx.fillText("डिजिटल पोस्टर निर्माण: SamTech Digital | संपर्क: +91 7619953316", 300, 629);
    }

    function wrapPosterLines(ctx, text, x, y, maxWidth, lineHeight) {
        const words = text.split(" ");
        let line = "";
        for (let n = 0; n < words.length; n++) {
            const testLine = line + words[n] + " ";
            if (ctx.measureText(testLine).width > maxWidth && n > 0) {
                ctx.fillText(line, x, y);
                line = words[n] + " ";
                y += lineHeight;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line, x, y);
    }


    function downloadPromoPoster() {
        const canvas = document.getElementById("samtechPosterCanvas");
        const a = document.createElement("a");
        a.download = "SamTech-Festival-Poster.png";
        a.href = canvas.toDataURL("image/png");
        a.click();
    }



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
            const waUrl = "https://api.whatsapp." + "com/send?phone=917619953316&text=" + encodeURIComponent(msg);
            window.location.href = waUrl;


            setForm({ ...form, client_name: "", city: "", phone: "" });
            alert("✅ आपकी इंक्वायरी FastAPI सर्वर पर सुरक्षित हो गई है!");
        }
    }

        async function loginAdmin() {
        const res = await fetch("/api/leads", { headers: { "X-Auth-Token": token } });
        if (res.ok) {
            setLeads(await res.json());
            setIsAdmin(true);
        } else {
            alert("❌ गलत पासकोड! कृपया सही Admin PIN दर्ज करें।");
        }
    }

    async function toggleLead(id) {
        await fetch("/api/leads/" + id + "/status", { method: "PATCH", headers: { "X-Auth-Token": token } });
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
                // LIVE SERVICES MARQUEE TICKER
        e("div", {
            style: {
                background: "#0f172a",
                color: "#facc15",
                fontSize: "0.84rem",
                fontWeight: "700",
                padding: "0.45rem 0",
                overflow: "hidden",
                whiteSpace: "nowrap",
                borderBottom: "1px solid #1e293b"
            }
        },
            e("div", { className: "marquee-content", style: { animationDuration: "28s" } },
                "⚡ हमारी प्रमुख सेवाएं: 🎨 दैनिक HD पोस्टर एवं रील्स एडिटिंग  •  📞 50,000+ Bulk Voice Call (OBD) व Official SMS  •  🗳️ बूथ वोटर लिस्ट सर्च व मतदान पर्ची  •  💻 स्कूल, हॉस्पिटल व बिज़नेस वेबसाइट  •  🏢 SmartHRMS (हाज़िरी व सैलरी स्लिप सॉफ्टवेयर)  •  💳 डिजिटल विज़िटिंग कार्ड व UPI रसीद पोर्टल — संपर्क: +91 7619953316 ⚡"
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
                    e("button", {
                    onClick: () => { setTab("partner"); loadTasks(); },
                    className: "px-3 py-1.5 rounded-lg " + (tab === "partner" ? "bg-indigo-600 text-white" : "text-indigo-400")
                    }, "🤝 Partner Hub"),

                    e("button", { onClick: () => setTab("admin"), className: "px-3 py-1.5 rounded-lg " + (tab === "admin" ? "bg-amber-500 text-slate-950" : "text-amber-400") }, "🔐 Admin"),
                    e("button", {
                    onClick: () => { setTab("poster"); setTimeout(() => drawPromoCanvas(), 50); },
                    className: "px-3 py-1.5 rounded-lg " + (tab === "poster" ? "bg-emerald-500 text-slate-950" : "text-emerald-400")
                    }, "🎨 मुफ़्त पोस्टर"),
                    e("button", {
                    onClick: () => setTab("demo"),
                    className: "px-3 py-1.5 rounded-lg " + (tab === "demo" ? "bg-purple-600 text-white" : "text-purple-300")
                    }, "🎯 Live Demo"),
                    e("button", {
                    onClick: () => { setTab("academy"); loadTeachers(); },
                    className: "px-3 py-1.5 rounded-lg " + (tab === "academy" ? "bg-teal-600 text-white" : "text-teal-300")
                    }, "🎓 Online Academy"),
                    e("button", {
                    onClick: () => { setTab("legal"); loadTeachers(); },
                    className: "px-3 py-1.5 rounded-lg " + (tab === "legal" ? "bg-indigo-600 text-white" : "text-indigo-300")
                    }, "⚖️ Legal सलाह"),
                    e("button", {
                    onClick: () => { setTab("health"); loadTeachers(); },
                    className: "px-3 py-1.5 rounded-lg " + (tab === "health" ? "bg-emerald-600 text-white" : "text-emerald-300")
                    }, "🩺 Online Doctor"),
                    e("button", {
                    onClick: () => { setTab("astro"); loadTeachers(); },
                    className: "px-3 py-1.5 rounded-lg " + (tab === "astro" ? "bg-amber-600 text-white" : "text-amber-300")
                    }, "🔮 Astro & Vastu"),




                    e("button", {
                    onClick: () => { setTab("blog"); loadBlogs(); },
                    className: "px-3 py-1.5 rounded-lg " + (tab === "blog" ? "bg-pink-600 text-white" : "text-pink-300")
                    }, "📰 ब्लॉग"),

                    e("button", {
                    onClick: () => { setTab("podcast"); loadPodcasts(); },
                    className: "px-3 py-1.5 rounded-lg " + (tab === "podcast" ? "bg-rose-600 text-white" : "text-rose-300")
                    }, "🎙️ पॉडकास्ट"),

                    e("button", {
                    onClick: () => setTab("gallery"),
                    className: "px-3 py-1.5 rounded-lg " + (tab === "gallery" ? "bg-cyan-600 text-white" : "text-cyan-300")
                    }, "📸 गैलरी"),

                    e("button", {
                    onClick: () => setTab("contract"),
                    className: "px-3 py-1.5 rounded-lg " + (tab === "contract" ? "bg-emerald-600 text-white" : "text-emerald-300")
                    }, "📜 E-Contract"),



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

                // LIVE PYDANTIC AI ASSISTANT DEMO
                e("section", { className: "glass rounded-3xl p-8 border border-indigo-500/40 space-y-4" },
                    e("div", { className: "text-center" },
                        e("span", { className: "px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold" }, "🤖 LIVE PYDANTIC AI AGENT"),
                        e("h3", { className: "text-2xl font-extrabold text-white mt-2" }, "SamTech AI Sales & Course Assistant"),
                        e("p", { className: "text-xs text-slate-400" }, "अपनी जरूरत लिखें (जैसे: 'Mujhe Python class join karni hai' या 'Chunav poster chahiye')—हमारा AI Agent तुरंत श्रेणी और जवाब तैयार करेगा")
                    ),
                    e("form", { onSubmit: askAiAssistant, className: "flex gap-3" },
                        e("input", {
                            type: "text",
                            required: true,
                            placeholder: "यहाँ अपना सवाल या जरूरत लिखें...",
                            value: aiQuery,
                            onChange: ev => setAiQuery(ev.target.value),
                            className: "flex-1"
                        }),
                        e("button", { type: "submit", className: "px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold text-sm" }, aiLoading ? "जाँच रहा है..." : "✨ AI से पूछें")
                    ),
                    aiResult && e("div", { className: "p-4 rounded-2xl bg-slate-900 border border-indigo-500/30 space-y-2 text-sm" },
                        e("div", { className: "flex justify-between text-xs font-bold text-indigo-300" },
                            e("span", null, "📌 श्रेणी: " + aiResult.category),
                            e("span", null, "⚡ प्राथमिकता स्कोर: " + aiResult.urgency_score + "/10")
                        ),
                        e("p", { className: "text-slate-200" }, aiResult.whatsapp_reply)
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
                // DETAILED SERVICES CATALOG SECTION
                e("section", { className: "glass rounded-3xl p-8 border border-slate-800" },
                    e("div", { className: "text-center mb-8" },
                        e("h3", { className: "text-2xl font-extrabold text-white mb-2" }, "📋 हमारी संपूर्ण सेवाओं की विस्तृत सूची (Service Catalog)"),
                        e("p", { className: "text-sm text-slate-400" }, "एक ही छत के नीचे डिजिटल मार्केटिंग, बल्क कम्युनिकेशन और आधुनिक सॉफ्टवेयर समाधान")
                    ),
                    e("div", { className: "grid md:grid-cols-2 gap-6" },
                        e("div", { className: "p-5 rounded-2xl bg-slate-900/80 border border-slate-800" },
                            e("h4", { className: "text-lg font-bold text-amber-400 mb-3" }, "1. डिजिटल मीडिया एवं सोशल ब्रांडिंग"),
                            e("ul", { className: "space-y-2 text-sm text-slate-300" },
                                e("li", null, "• दैनिक HD त्योहार एवं जनसंपर्क पोस्टर डिज़ाइन"),
                                e("li", null, "• Instagram, Facebook व YouTube के लिए प्रमोशनल रील्स एडिटिंग"),
                                e("li", null, "• व्यापार व प्रत्याशी का क्लिक-टू-कॉल डिजिटल विज़िटिंग कार्ड"),
                                e("li", null, "• Google Business प्रोफाइल सेटअप एवं लोकल डिजिटल प्रचार")
                            )
                        ),
                        e("div", { className: "p-5 rounded-2xl bg-slate-900/80 border border-slate-800" },
                            e("h4", { className: "text-lg font-bold text-orange-400 mb-3" }, "2. बल्क वॉइस कॉल, SMS एवं चुनाव वॉर-रूम"),
                            e("ul", { className: "space-y-2 text-sm text-slate-300" },
                                e("li", null, "• 50,000+ मतदाताओं तक प्रत्याशी की अपनी आवाज़ में Voice Call (OBD)"),
                                e("li", null, "• TRAI DLT रजिस्ट्रेशन एवं नाम से Official Bulk SMS अभियान"),
                                e("li", null, "• बूथ-लेवल वोटर लिस्ट सर्च इंजन एवं रंगीन HD मतदान पर्ची"),
                                e("li", null, "• मोबाइल नंबर डेटा क्लीनिंग और लाइव डिलीवरी रिपोर्टिंग")
                            )
                        ),
                        e("div", { className: "p-5 rounded-2xl bg-slate-900/80 border border-slate-800" },
                            e("h4", { className: "text-lg font-bold text-blue-400 mb-3" }, "3. बिज़नेस वेबसाइट एवं ई-कॉमर्स विकास"),
                            e("ul", { className: "space-y-2 text-sm text-slate-300" },
                                e("li", null, "• स्कूल, कॉलेज, अस्पताल व शोरूम के लिए आधुनिक वेबसाइट"),
                                e("li", null, "• ऑनलाइन बुकिंग फॉर्म, UPI QR पेमेंट एवं ऑटोमेटिक रसीद पोर्टल"),
                                e("li", null, "• मोबाइल-फ्रेंडली तेज़ UI और SEO ऑप्टिमाइज़ेशन"),
                                e("li", null, "• क्लाइंट लीड मैनेजमेंट (Admin CRM) डैशबोर्ड")
                            )
                        ),
                        e("div", { className: "p-5 rounded-2xl bg-slate-900/80 border border-slate-800" },
                            e("h4", { className: "text-lg font-bold text-emerald-400 mb-3" }, "4. कस्टम सॉफ्टवेयर एवं SaaS प्रोडक्ट्स"),
                            e("ul", { className: "space-y-2 text-sm text-slate-300" },
                                e("li", null, "• SmartHRMS Cloud: कर्मचारी हाज़िरी (Punch In/Out) व सैलरी स्लिप"),
                                e("li", null, "• क्लीनिक एवं पैथोलॉजी लैब बिलिंग और मरीज़ रिकॉर्ड सॉफ्टवेयर"),
                                e("li", null, "• Python एवं FastAPI आधारित कस्टम डेटा प्रोसेसिंग टूल्स"),
                                e("li", null, "• 24x7 तकनीकी सहायता एवं क्लाउड मेंटेनेंस")
                            )
                        )
                    )
                ),
                // CLIENT TESTIMONIALS & MULTI-SECTOR SHOWCASE
                e("section", { className: "glass rounded-3xl p-8 border border-amber-500/30 space-y-6" },
                    e("div", { className: "text-center" },
                        e("span", { className: "px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold" }, "⭐ TRUSTED ACROSS SECTORS"),
                        e("h3", { className: "text-2xl font-extrabold text-white mt-2 mb-1" }, "हमारे संतुष्ट क्लाइंट्स एवं उनके अनुभव (Client Reviews)"),
                        e("p", { className: "text-sm text-slate-400" }, "राजनीति, शिक्षा, स्वास्थ्य और स्थानीय व्यापार—हर क्षेत्र में भरोसेमंद डिजिटल सेवाएं")
                    ),
                    

                    e("div", { className: "grid md:grid-cols-2 gap-5" },
                        // 1. Election & Political Client
                        e("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3" },
                            e("div", { className: "flex justify-between items-center" },
                                e("span", { className: "px-2.5 py-1 rounded-lg bg-orange-500/20 text-orange-400 text-xs font-bold" }, "🗳️ चुनाव एवं जनसंपर्क"),
                                e("span", { className: "text-amber-400 text-sm" }, "★★★★★")
                            ),
                            e("p", { className: "text-sm text-slate-300 italic" }, "\"SamTech Digital के Bulk Voice Call और बूथ-लेवल वोटर लिस्ट सर्च इंजन से हमारे क्षेत्र के 45,000+ मतदाताओं तक सटीक संदेश पहुँचा और मतदान के दिन पर्ची वितरण बेहद आसान हो गया।\""),
                            e("div", { className: "pt-2 border-t border-slate-800" },
                                e("p", { className: "font-bold text-white text-sm" }, " राजीव वर्मा   "),
                                e("p", { className: "text-xs text-slate-400" }, "जनप्रतिनिधि एवं समाजसेवी ")
                            )
                        ),

                        // 2. Education & Coaching Client
                        e("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3" },
                            e("div", { className: "flex justify-between items-center" },
                                e("span", { className: "px-2.5 py-1 rounded-lg bg-blue-500/20 text-blue-400 text-xs font-bold" }, "🎓 शिक्षा एवं कोचिंग संस्थान"),
                                e("span", { className: "text-amber-400 text-sm" }, "★★★★★")
                            ),
                            e("p", { className: "text-sm text-slate-300 italic" }, "\"हमारी एकेडमी की नई वेबसाइट और SmartHRMS स्टाफ अटेंडेंस व सैलरी स्लिप सिस्टम से हमारा पूरा प्रशासनिक काम पेपरलेस हो गया है और नए एडमिशन में 40% बढ़ोतरी हुई है।\""),
                            e("div", { className: "pt-2 border-t border-slate-800" },
                                e("p", { className: "font-bold text-white text-sm" }, "डॉ. आर. के. शर्मा"),
                                e("p", { className: "text-xs text-slate-400" }, "निदेशक, ब्राइट फ्यूचर पब्लिक स्कूल एवं एकेडमी • रायपुर (छ.ग.)")
                            )
                        ),

                        // 3. Healthcare & Clinic Client
                        e("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3" },
                            e("div", { className: "flex justify-between items-center" },
                                e("span", { className: "px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-bold" }, "🏥 स्वास्थ्य एवं पैथोलॉजी लैब"),
                                e("span", { className: "text-amber-400 text-sm" }, "★★★★★")
                            ),
                            e("p", { className: "text-sm text-slate-300 italic" }, "\"सुधीर जी की टीम ने हमारे क्लीनिक के लिए मरीज़ों का डिजिटल टोकन, OPD बिलिंग और सोशल मीडिया हेल्थ अवेयरनेस कैंपेन बहुत ही कम बजट और तेज़ समय में तैयार किया।\""),
                            e("div", { className: "pt-2 border-t border-slate-800" },
                                e("p", { className: "font-bold text-white text-sm" }, "डॉ. संजीव गुप्ता (MBBS, MD)"),
                                e("p", { className: "text-xs text-slate-400" }, "संजीवनी पॉलीक्लीनिक एवं डायग्नोस्टिक्स • मेरठ(उ.प्र.)")
                            )
                        ),

                        // 4. Retail & Local Business Client
                        e("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3" },
                            e("div", { className: "flex justify-between items-center" },
                                e("span", { className: "px-2.5 py-1 rounded-lg bg-pink-500/20 text-pink-400 text-xs font-bold" }, "🛍️ व्यापार एवं रिटेल शोरूम"),
                                e("span", { className: "text-amber-400 text-sm" }, "★★★★★")
                            ),
                            e("p", { className: "text-sm text-slate-300 italic" }, "\"हर त्योहार और सेल ऑफर पर SamTech Digital की ओर से मिलने वाले HD पोस्टर, प्रमोशनल रील्स और WhatsApp मार्केटिंग से हमारे शोरूम में ग्राहकों की संख्या लगातार बढ़ी है।\""),
                            e("div", { className: "pt-2 border-t border-slate-800" },
                                e("p", { className: "font-bold text-white text-sm" }, "राजेश अग्रवाल"),
                                e("p", { className: "text-xs text-slate-400" }, "प्रोपराइटर, अग्रवाल इलेक्ट्रॉनिक्स एवं फर्नीचर मार्ट • रायपुर")
                            )
                        ),
                        // 5. International Student Review
                        e("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3" },
                            e("div", { className: "flex justify-between items-center" },
                                e("span", { className: "px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-400 text-xs font-bold" }, "🌍 International Coding Student"),
                                e("span", { className: "text-amber-400 text-sm" }, "★★★★★")
                            ),
                            e("p", { className: "text-sm text-slate-300 italic" }, "\"सुधीर सर से ऑनलाइन Python, FastAPI और लाइव क्लाउड डिप्लॉयमेंट सीखने के बाद मैं बिना किसी डर के अपने खुद के फुल-स्टैक वेब ऐप्स बना पा रहा हूँ। उनकी समझाने की शैली बेहद आसान और प्रैक्टिकल है।\""),
                            e("div", { className: "pt-2 border-t border-slate-800" },
                                e("p", { className: "font-bold text-white text-sm" }, "रोहन देशमुख (Rohan Deshmukh)"),
                                e("p", { className: "text-xs text-slate-400" }, "CS Student & Python Developer • दुबई / यूएई (UAE)")
                            )
                        ),

                        // 6. Bengaluru Tech Hub Student Review
                        e("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3" },
                            e("div", { className: "flex justify-between items-center" },
                                e("span", { className: "px-2.5 py-1 rounded-lg bg-teal-500/20 text-teal-400 text-xs font-bold" }, "💻 Bengaluru Full-Stack Student"),
                                e("span", { className: "text-amber-400 text-sm" }, "★★★★★")
                            ),
                            e("p", { className: "text-sm text-slate-300 italic" }, "\"बेंगलुरु में रहकर कई महँगे कोर्सेस देखने के बाद मैंने सुधीर सर की लाइव क्लास जॉइन की। यहाँ किताबी थ्योरी के बजाय पहले दिन से असली Python Backend, React और AI प्रोजेक्ट्स पर काम कराया जाता है।\""),
                            e("div", { className: "pt-2 border-t border-slate-800" },
                                e("p", { className: "font-bold text-white text-sm" }, "अभिषेक कुलकर्णी (Abhishek Kulkarni)"),
                                e("p", { className: "text-xs text-slate-400" }, "Software Engineering Trainee • बेंगलुरु, कर्नाटक")
                            )
                        )

                    )
                ),

                e("div", { className: "grid md:grid-cols-2 gap-6" },
                    e("div", { className: "glass rounded-2xl p-6 border-l-4 border-orange-500" },
                        e("h4", { className: "text-lg font-bold text-blue-400" }, "सैम (Sam)"),
                        e("p", { className: "text-xs text-amber-400 font-bold mb-2" }, "Co-Founder & Full-Stack Tech Architect (B.Tech)"),
                        e("p", { className: "text-sm text-slate-300" }, "React, Python FastAPI सॉफ्टवेयर डेवलपमेंट, डेटा ऑटोमेशन और Bulk Campaign इंफ्रास्ट्रक्चर।")
                    ),
                    e("div", { className: "glass rounded-2xl p-6 border-l-4 border-blue-500" },
                        e("h4", { className: "text-lg font-bold text-blue-400" }, "जॉन (John)"),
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

                    tab === "poster" && e("div", { className: "glass rounded-3xl p-8 border border-amber-500/30" },
                    e("h3", { className: "text-2xl font-extrabold text-center mb-2 text-amber-400" }, "🎨 मुफ़्त जनसंपर्क, जन्मदिन एवं श्रद्धांजलि पोस्टर स्टूडियो"),
                    e("p", { className: "text-sm text-slate-400 text-center mb-6" }, "अवसर चुनें, दोनों फोटो अपलोड करें और १० सेकंड में असली यूपी जनसंपर्क स्टाइल HD पोस्टर डाउनलोड करें!"),
                    e("div", { className: "grid md:grid-cols-2 gap-6 items-center" },
                        e("div", { className: "space-y-3" },
                            e("select", {
                                value: poster.mode,
                                onChange: ev => {
                                    const m = ev.target.value;
                                    const defaultTitle = m === "tribute" ? "का आकस्मिक निधन अत्यंत दुखद है, विनम्र श्रद्धांजलि" : (m === "festival" ? "की समस्त क्षेत्रवासियों को हार्दिक शुभकामनाएं" : "को जन्मदिन की हार्दिक शुभकामनाएं एवं बधाई");
                                    const upd = { ...poster, mode: m, titleBadge: defaultTitle };
                                    setPoster(upd);
                                    drawPromoCanvas(upd);
                                }
                            },
                                e("option", { value: "birthday" }, "🎂 जन्मदिन बधाई पोस्टर (Birthday Layout)"),
                                e("option", { value: "tribute" }, "🪔 भावपूर्ण श्रद्धांजलि / पुण्यतिथि (Tribute Layout)"),
                                e("option", { value: "festival" }, "🎉 त्योहार एवं जनसंपर्क शुभकामना (Festival Layout)")
                            ),
                            e("input", { type: "text", placeholder: "मुख्य व्यक्ति का नाम (जिनका जन्मदिन / श्रद्धांजलि है)", value: poster.mainName, onChange: ev => { const upd = { ...poster, mainName: ev.target.value }; setPoster(upd); drawPromoCanvas(upd); } }),
                            e("input", { type: "text", placeholder: "मुख्य शीर्षक (बधाई / श्रद्धांजलि वाक्य)", value: poster.titleBadge, onChange: ev => { const upd = { ...poster, titleBadge: ev.target.value }; setPoster(upd); drawPromoCanvas(upd); } }),
                            e("input", { type: "text", placeholder: "संदेश / प्रार्थना वाक्य", value: poster.message, onChange: ev => { const upd = { ...poster, message: ev.target.value }; setPoster(upd); drawPromoCanvas(upd); } }),
                            e("input", { type: "text", placeholder: "नीचे पट्टी पर निवेदक का नाम व विधानसभा/क्षेत्र", value: poster.senderName, onChange: ev => { const upd = { ...poster, senderName: ev.target.value }; setPoster(upd); drawPromoCanvas(upd); } }),
                            e("div", { className: "grid grid-cols-2 gap-3" },
                                e("div", null,
                                    e("label", { className: "text-xs text-amber-400 font-bold block mb-1" }, "1. मुख्य व्यक्ति की फोटो *"),
                                    e("input", { type: "file", accept: "image/*", onChange: ev => handleDualPhoto(ev, "mainPhoto") })
                                ),
                                e("div", null,
                                    e("label", { className: "text-xs text-emerald-400 font-bold block mb-1" }, "2. निवेदक की फोटो (नीचे कोने में)"),
                                    e("input", { type: "file", accept: "image/*", onChange: ev => handleDualPhoto(ev, "senderPhoto") })
                                )
                            ),
                                        tab === "demo" && e("div", { className: "glass rounded-3xl p-8 border border-purple-500/40 space-y-6" },
                e("div", { className: "text-center" },
                    e("h3", { className: "text-2xl font-extrabold text-white mb-2" }, "🎯 लाइव क्लाइंट डेमो हब (Live Sales Showcase)"),
                    e("p", { className: "text-sm text-slate-400" }, "क्लाइंट की श्रेणी चुनें और तुरंत उनके व्यापार या चुनाव का लाइव सिस्टम दिखाएं")
                ),

                // 4 Client Category Buttons
                e("div", { className: "flex flex-wrap justify-center gap-3" },
                    e("button", { onClick: () => setDemoType("election"), className: "px-4 py-2 rounded-xl font-bold text-sm " + (demoType === "election" ? "bg-orange-600 text-white" : "bg-slate-800 text-slate-300") }, "🗳️ 1. नेता / चुनाव प्रत्याशी"),
                    e("button", { onClick: () => setDemoType("hrms"), className: "px-4 py-2 rounded-xl font-bold text-sm " + (demoType === "hrms" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300") }, "🏢 2. स्कूल / ऑफिस (HRMS)"),
                    e("button", { onClick: () => setDemoType("clinic"), className: "px-4 py-2 rounded-xl font-bold text-sm " + (demoType === "clinic" ? "bg-emerald-600 text-slate-950" : "bg-slate-800 text-slate-300") }, "🏥 3. डॉक्टर / क्लीनिक / लैब"),
                    e("button", { onClick: () => setDemoType("business"), className: "px-4 py-2 rounded-xl font-bold text-sm " + (demoType === "business" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300") }, "🛍️ 4. व्यापारी / शोरूम")
                ),

                // Demo Preview Panel
                e("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-700" },
                    demoType === "election" && e("div", { className: "space-y-4" },
                        e("h4", { className: "text-xl font-bold text-orange-400" }, "🗳️ चुनावी डिजिटल वॉर-रूम डेमो (विधानसभा एवं पंचायत)"),
                        e("p", { className: "text-sm text-slate-300" }, "• मतदाता का नाम या EPIC नंबर डालते ही १ सेकंड में बूथ नंबर, भाग संख्या और रंगीन मतदान पर्ची (WhatsApp शेयर के साथ)।"),
                        e("p", { className: "text-sm text-slate-300" }, "• एक साथ 50,000+ मतदाताओं को प्रत्याशी की आवाज़ में Voice Call (OBD) और Official SMS डिलीवरी रिपोर्ट।"),
                        e("div", { className: "flex flex-wrap gap-3 pt-2" },
                            e("button", { onClick: () => { setTab("poster"); setTimeout(() => drawPromoCanvas(), 50); }, className: "px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-sm" }, "🎨 लाइव चुनावी पोस्टर बनाकर दिखाएं"),
                            e("button", { onClick: () => { setForm({ ...form, service: "Bulk Voice Call, SMS & Election Tech" }); setTab("contact"); }, className: "px-5 py-2.5 rounded-xl bg-orange-600 text-white font-bold text-sm" }, "📲 इस पैकेज का कोटेशन दें")
                        )
                    ),

                    demoType === "hrms" && e("div", { className: "space-y-4" },
                        e("h4", { className: "text-xl font-bold text-blue-400" }, "🏢 SmartHRMS Cloud — स्कूल, कोचिंग और ऑफिस स्टाफ प्रबंधन"),
                        e("p", { className: "text-sm text-slate-300" }, "• रजिस्टर और Excel की झंझट खत्म: हर कर्मचारी की मोबाइल/वेब से १-क्लिक Punch-In / Punch-Out हाज़िरी।"),
                        e("p", { className: "text-sm text-slate-300" }, "• महीने के अंत में उपस्थित दिनों के आधार पर ऑटोमेटिक सैलरी कैलकुलेशन और १-क्लिक प्रिंटेबल Salary Slip (PNG/PDF)।"),
                        e("button", { onClick: () => { setForm({ ...form, service: "React + Python Full-Stack Software" }); setTab("contact"); }, className: "px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm" }, "💼 SmartHRMS डेमो बुक करें")
                    ),

                    demoType === "clinic" && e("div", { className: "space-y-4" },
                        e("h4", { className: "text-xl font-bold text-emerald-400" }, "🏥 क्लीनिक, हॉस्पिटल एवं पैथोलॉजी लैब मैनेजमेंट"),
                        e("p", { className: "text-sm text-slate-300" }, "• तेज़ OPD रजिस्ट्रेशन, ऑटोमेटिक टोकन नंबर, डिजिटल दवा की पर्ची (Prescription) और लैब टेस्ट बिलिंग।"),
                        e("p", { className: "text-sm text-slate-300" }, "• दैनिक कलेक्शन रिपोर्ट, बकाया पेमेंट ट्रैकिंग और दवा स्टॉक अलर्ट — बिना इंटरनेट के भी लोकल सर्वर पर चलने की क्षमता।"),
                        e("button", { onClick: () => { setForm({ ...form, service: "React + Python Full-Stack Software" }); setTab("contact"); }, className: "px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-sm" }, "🏥 क्लीनिक सॉफ्टवेयर बुक करें")
                    ),

                    demoType === "business" && e("div", { className: "space-y-4" },
                        e("h4", { className: "text-xl font-bold text-amber-400" }, "🛍️ व्यापारी, शोरूम एवं स्थानीय ब्रांड ग्रोथ पैकेज"),
                        e("p", { className: "text-sm text-slate-300" }, "• हर त्योहार व सेल ऑफर के लिए आपकी दुकान के नाम और फोटो वाला HD सोशल मीडिया पोस्टर और रील।"),
                        e("p", { className: "text-sm text-slate-300" }, "• आपकी दुकान की अपनी वेबसाइट, सीधा UPI QR पेमेंट कलेक्शन और आधिकारिक रसीद जनरेटर।"),
                        e("button", { onClick: () => { setForm({ ...form, service: "Digital Media & Social Branding" }); setTab("contact"); }, className: "px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-sm" }, "🛍️ बिज़नेस पैकेज बुक करें")
                    )
                )
            ),





                            e("button", { onClick: downloadPromoPoster, className: "w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 font-extrabold text-white" }, "⬇️ HD पोस्टर डाउनलोड करें (PNG)")
                        ),
                        e("div", { className: "text-center" },
                            e("canvas", { id: "samtechPosterCanvas", width: 600, height: 650, style: { maxWidth: "100%", borderRadius: "12px", border: "2px solid #facc15" } })
                        )
                    )
                ),

                tab === "partner" && e("div", { className: "glass rounded-3xl p-8 border border-indigo-500/30" },
             !partnerAuth ? e("div", { className: "max-w-sm mx-auto text-center space-y-4" },
                 e("div", { className: "text-4xl" }, "🤝"),
                 e("h3", { className: "text-xl font-bold text-white" }, "Co-Founder & Partner Portal (Amit)"),
                 e("p", { className: "text-xs text-slate-400" }, "अपने दैनिक सेल्स टास्क और क्लाइंट फॉलो-अप देखने के लिए पिन डालें"),
                e("input", { type: "password", placeholder: "अपना गुप्त Partner PIN दर्ज करें", value: partnerPin, onChange: ev => setPartnerPin(ev.target.value), className: "w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-center text-white" }),
                e("button", { onClick: () => { if (partnerPin.trim().length > 0) { setPartnerAuth(true); loadTasks(); } else { alert("❌ कृपया अपना Partner PIN दर्ज करें!"); } }, className: "w-full py-3 rounded-xl bg-indigo-600 text-white font-extrabold" }, "पार्टनर डैशबोर्ड खोलें")

             ) : e("div", { className: "space-y-8" },
                 // 1. साझेदारी और कार्य-प्रणाली गाइड (अमित जी के समझने के लिए)
                 e("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-indigo-500/40" },
                     e("h3", { className: "text-xl font-extrabold text-amber-400 mb-3" }, "📌 SamTech Digital — साझेदारी एवं कार्य-प्रणाली (50% - 50% मॉडल)"),
                     e("div", { className: "grid md:grid-cols-2 gap-4 text-sm text-slate-300" },
                         e("div", null,
                             e("strong", { className: "text-blue-400 block mb-1" }, "1. अमित जी की भूमिका (Sales & Client Field):"),
                             e("p", null, "• बाज़ार में नेताओं, स्कूलों, डॉक्टरों व व्यापारियों से मिलना और ऑर्डर लाना।"),
                             e("p", null, "• हर ऑर्डर पर 50% एडवांस (और SMS/Voice रिचार्ज का 100% एडवांस) जमा कराना।")
                         ),
                         e("div", null,
                             e("strong", { className: "text-emerald-400 block mb-1" }, "2. सुधीर जी की भूमिका (Tech & Execution):"),
                             e("p", null, "• वेबसाइट, पोस्टर स्टूडियो, Bulk Voice/SMS कैंपेन और सॉफ्टवेयर सेटअप करना।"),
                             e("p", null, "• मुनाफ़े का बँटवारा: सभी तकनीकी खर्च निकालने के बाद शुद्ध मुनाफ़ा 50% - 50%।")
                         )
                     )
                 ),

                 // 2. सुधीर जी (Admin) द्वारा नया टास्क जोड़ने का बॉक्स (केवल Admin लॉगिन होने पर दिखेगा)
                 isAdmin && e("form", { onSubmit: createPartnerTask, className: "p-5 rounded-2xl bg-slate-900 border border-amber-500/40 flex flex-wrap gap-3" },
                     e("input", { type: "text", required: true, placeholder: "अमित जी के लिए नया टास्क लिखें (जैसे: जहूराबाद प्रत्याशी से मिलना)", value: newTask.task_title, onChange: ev => setNewTask({ ...newTask, task_title: ev.target.value }), style: { flex: "2", minWidth: "220px" } }),
                     e("input", { type: "text", placeholder: "क्लाइंट का नाम / मोबाइल / नोट", value: newTask.client_info, onChange: ev => setNewTask({ ...newTask, client_info: ev.target.value }), style: { flex: "1", minWidth: "180px" } }),
                     e("button", { type: "submit", className: "px-5 py-3 rounded-xl bg-amber-500 text-slate-950 font-extrabold" }, "➕ टास्क दें")
                 ),

                 // 3. लाइव टास्क लिस्ट (अमित जी यहाँ से Done मार्क करेंगे)
                 e("div", null,
                     e("div", { className: "flex justify-between items-center mb-4" },
                         e("h4", { className: "text-lg font-bold text-white" }, "📋 आज के निर्धारित कार्य (Assigned Tasks)"),
                         e("button", { onClick: loadTasks, className: "px-3 py-1 bg-slate-800 rounded-lg text-xs text-slate-300" }, "🔄 रिफ्रेश")
                     ),
                     tasks.length === 0 ? e("p", { className: "text-sm text-slate-400" }, "अभी कोई नया टास्क पेंडिंग नहीं है।") :
                     e("div", { className: "space-y-3" },
                         tasks.map(t => e("div", { key: t.id, className: "p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap justify-between items-center gap-3" },
                             e("div", null,
                                 e("p", { className: "font-bold text-white" }, t.task_title),
                                 e("p", { className: "text-xs text-slate-400" }, (t.client_info ? t.client_info + " • " : "") + t.created_at)
                             ),
                             t.status === "Completed"
                                 ? e("span", { className: "px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold" }, "✔ पूरा हुआ (Completed)")
                                 : e("button", { onClick: () => markTaskDone(t.id), className: "px-4 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-extrabold" }, "✅ पूरा मार्क करें (Mark Done)")
                         ))
                     )
                 )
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
            ),
        

            
            tab === "demo" && e("div", { className: "glass rounded-3xl p-8 border border-purple-500/40 space-y-6" },
                e("div", { className: "text-center" },
                    e("h3", { className: "text-2xl font-extrabold text-white mb-2" }, "🎯 लाइव क्लाइंट डेमो हब (Live Sales Showcase)"),
                    e("p", { className: "text-sm text-slate-400" }, "क्लाइंट की श्रेणी चुनें और तुरंत उनके व्यापार या चुनाव का लाइव सिस्टम दिखाएं")
                ),

                e("div", { className: "flex flex-wrap justify-center gap-3" },
                    e("button", { onClick: () => setDemoType("election"), className: "px-4 py-2 rounded-xl font-bold text-sm " + (demoType === "election" ? "bg-orange-600 text-white" : "bg-slate-800 text-slate-300") }, "🗳️ 1. नेता / चुनाव प्रत्याशी"),
                    e("button", { onClick: () => setDemoType("hrms"), className: "px-4 py-2 rounded-xl font-bold text-sm " + (demoType === "hrms" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300") }, "🏢 2. स्कूल / ऑफिस (HRMS)"),
                    e("button", { onClick: () => setDemoType("clinic"), className: "px-4 py-2 rounded-xl font-bold text-sm " + (demoType === "clinic" ? "bg-emerald-600 text-slate-950" : "bg-slate-800 text-slate-300") }, "🏥 3. डॉक्टर / क्लीनिक / लैब"),
                    e("button", { onClick: () => setDemoType("business"), className: "px-4 py-2 rounded-xl font-bold text-sm " + (demoType === "business" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300") }, "🛍️ 4. व्यापारी / शोरूम")
                ),

                e("div", { className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-700" },
                    demoType === "election" && e("div", { className: "space-y-4" },
                        e("h4", { className: "text-xl font-bold text-orange-400" }, "🗳️ चुनावी डिजिटल वॉर-रूम डेमो (विधानसभा एवं पंचायत)"),
                        e("p", { className: "text-sm text-slate-300" }, "• मतदाता का नाम या EPIC नंबर डालते ही १ सेकंड में बूथ नंबर, भाग संख्या और रंगीन मतदान पर्ची (WhatsApp शेयर के साथ)।"),
                        e("p", { className: "text-sm text-slate-300" }, "• एक साथ 50,000+ मतदाताओं को प्रत्याशी की आवाज़ में Voice Call (OBD) और Official SMS डिलीवरी रिपोर्ट।"),
                        e("div", { className: "flex flex-wrap gap-3 pt-2" },
                            e("button", { onClick: () => { setTab("poster"); setTimeout(() => drawPromoCanvas(), 50); }, className: "px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-sm" }, "🎨 लाइव चुनावी पोस्टर बनाकर दिखाएं"),
                            e("button", { onClick: () => { setForm({ ...form, service: "Bulk Voice Call, SMS & Election Tech" }); setTab("contact"); }, className: "px-5 py-2.5 rounded-xl bg-orange-600 text-white font-bold text-sm" }, "📲 इस पैकेज का कोटेशन दें")
                        )
                    ),

                    demoType === "hrms" && e("div", { className: "space-y-4" },
                        e("h4", { className: "text-xl font-bold text-blue-400" }, "🏢 SmartHRMS Cloud — स्कूल, कोचिंग और ऑफिस स्टाफ प्रबंधन"),
                        e("p", { className: "text-sm text-slate-300" }, "• रजिस्टर और Excel की झंझट खत्म: हर कर्मचारी की मोबाइल/वेब से १-क्लिक Punch-In / Punch-Out हाज़िरी।"),
                        e("p", { className: "text-sm text-slate-300" }, "• महीने के अंत में उपस्थित दिनों के आधार पर ऑटोमेटिक सैलरी कैलकुलेशन और १-क्लिक प्रिंटेबल Salary Slip (PNG/PDF)।"),
                        e("button", { onClick: () => { setForm({ ...form, service: "React + Python Full-Stack Software" }); setTab("contact"); }, className: "px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm" }, "💼 SmartHRMS डेमो बुक करें")
                    ),

                    demoType === "clinic" && e("div", { className: "space-y-4" },
                        e("h4", { className: "text-xl font-bold text-emerald-400" }, "🏥 क्लीनिक, हॉस्पिटल एवं पैथोलॉजी लैब मैनेजमेंट"),
                        e("p", { className: "text-sm text-slate-300" }, "• तेज़ OPD रजिस्ट्रेशन, ऑटोमेटिक टोकन नंबर, डिजिटल दवा की पर्ची (Prescription) और लैब टेस्ट बिलिंग।"),
                        e("p", { className: "text-sm text-slate-300" }, "• दैनिक कलेक्शन रिपोर्ट, बकाया पेमेंट ट्रैकिंग और दवा स्टॉक अलर्ट — बिना इंटरनेट के भी लोकल सर्वर पर चलने की क्षमता।"),
                        e("button", { onClick: () => { setForm({ ...form, service: "React + Python Full-Stack Software" }); setTab("contact"); }, className: "px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-sm" }, "🏥 क्लीनिक सॉफ्टवेयर बुक करें")
                    ),

                    demoType === "business" && e("div", { className: "space-y-4" },
                        e("h4", { className: "text-xl font-bold text-amber-400" }, "🛍️ व्यापारी, शोरूम एवं स्थानीय ब्रांड ग्रोथ पैकेज"),
                        e("p", { className: "text-sm text-slate-300" }, "• हर त्योहार व सेल ऑफर के लिए आपकी दुकान के नाम और फोटो वाला HD सोशल मीडिया पोस्टर और रील।"),
                        e("p", { className: "text-sm text-slate-300" }, "• आपकी दुकान की अपनी वेबसाइट, सीधा UPI QR पेमेंट कलेक्शन और आधिकारिक रसीद जनरेटर।"),
                        e("button", { onClick: () => { setForm({ ...form, service: "Digital Media & Social Branding" }); setTab("contact"); }, className: "px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-sm" }, "🛍️ बिज़नेस पैकेज बुक करें")
                    )
                )
            )
            )

                        ,
            tab === "academy" && e("div", { className: "glass rounded-3xl p-8 border border-teal-500/30 space-y-8" },
                e("div", { className: "text-center" },
                    e("h3", { className: "text-2xl font-extrabold text-white mb-2" }, "🎓 SamTech Digital Academy — ऑनलाइन शिक्षक एवं लाइव क्लास"),
                    e("p", { className: "text-sm text-slate-400" }, "अनुभवी शिक्षकों से लाइव ऑनलाइन पढ़ें या शिक्षक के रूप में अपना प्रोफाइल जोड़ें")
                ),
                
                                // 🎨 VIBRANT INLINE-STYLED VISUAL MIND-MAP SYLLABUS
                e("div", {
                    style: {
                        background: "linear-gradient(145deg, #0b132b 0%, #1c2541 100%)",
                        border: "1px solid rgba(56, 189, 248, 0.35)",
                        borderRadius: "24px",
                        padding: "28px 20px",
                        boxShadow: "0 15px 35px rgba(0, 0, 0, 0.45)"
                    },
                    className: "space-y-6"
                },
                    // Center Glowing Hub Node
                    e("div", { className: "text-center" },
                        e("div", {
                            style: {
                                display: "inline-block",
                                background: "linear-gradient(90deg, #06b6d4 0%, #6366f1 50%, #10b981 100%)",
                                color: "#ffffff",
                                padding: "12px 26px",
                                borderRadius: "999px",
                                fontWeight: "800",
                                fontSize: "14px",
                                letterSpacing: "0.5px",
                                boxShadow: "0 0 25px rgba(99, 102, 241, 0.5)"
                            }
                        }, "🧠 SAMTECH DIGITAL ACADEMY — 4-WEEK VISUAL MIND-MAP (₹999/माह)"),
                        e("div", {
                            style: {
                                width: "2px",
                                height: "22px",
                                background: "linear-gradient(to bottom, #6366f1, #38bdf8)",
                                margin: "0 auto"
                            }
                        }),
                        e("p", { style: { color: "#cbd5e1", fontSize: "13px", marginTop: "4px" } },
                            "शून्य से लाइव AI वेब ऐप बनाने तक का स्टेप-बाय-स्टेप प्रैक्टिकल रोडमैप"
                        )
                    ),

                    // 4 Colorful Branch Cards
                    e("div", {
                        style: {
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                            gap: "16px"
                        }
                    },
                        [
                            {
                                week: "WEEK 1 • PYTHON CORE",
                                title: "🐍 Python Logic & Data",
                                accent: "#10b981",
                                bg: "rgba(16, 185, 129, 0.12)",
                                points: ["Variables, Loops & Functions", "Lists, Dicts & File Handling", "🛠️ Project: CLI Expense Tracker"]
                            },
                            {
                                week: "WEEK 2 • BACKEND & DB",
                                title: "⚡ FastAPI & Databases",
                                accent: "#06b6d4",
                                bg: "rgba(6, 182, 212, 0.12)",
                                points: ["REST APIs & Pydantic Models", "AsyncIO & SQLite / PostgreSQL", "🛠️ Project: Student CRM API"]
                            },
                            {
                                week: "WEEK 3 • MODERN AI AGENTS",
                                title: "🤖 Pydantic AI & MCP",
                                accent: "#a855f7",
                                bg: "rgba(168, 85, 247, 0.12)",
                                points: ["Structured JSON AI Agents", "Custom Tools & Automation", "🛠️ Project: AI WhatsApp Bot"]
                            },
                            {
                                week: "WEEK 4 • FULL-STACK CLOUD",
                                title: "🚀 React & Live Hosting",
                                accent: "#f59e0b",
                                bg: "rgba(245, 158, 11, 0.12)",
                                points: ["React UI + API Integration", "Rate Limiting & Auth Security", "🎓 Capstone: Live Cloud App!"]
                            }
                        ].map((node, idx) => e("div", {
                            key: idx,
                            style: {
                                background: node.bg,
                                border: "2px solid " + node.accent,
                                borderRadius: "18px",
                                padding: "18px",
                                boxShadow: "0 8px 20px rgba(0,0,0,0.25)"
                            },
                            className: "space-y-2.5"
                        },
                            e("span", {
                                style: {
                                    display: "inline-block",
                                    background: node.accent,
                                    color: "#030712",
                                    padding: "4px 10px",
                                    borderRadius: "999px",
                                    fontSize: "11px",
                                    fontWeight: "800"
                                }
                            }, node.week),
                            e("h4", { style: { color: "#ffffff", fontSize: "16px", fontWeight: "800", margin: "6px 0" } }, node.title),
                            e("ul", { style: { color: "#e2e8f0", fontSize: "12.5px", paddingLeft: "18px", lineHeight: "1.6" } },
                                node.points.map((pt, i) => e("li", { key: i }, pt))
                            )
                                    )),

                    // WhatsApp Share Button
                    e("div", { style: { textAlign: "center", marginTop: "24px", clear: "both" } },
                        e("button", {
                            type: "button",
                            onClick: () => shareOnWhatsApp("SamTech Digital Academy — 4-Week Python & AI Mind-Map Syllabus (₹999/माह)"),
                            style: {
                                background: "linear-gradient(90deg, #059669 0%, #10b981 100%)",
                                color: "#ffffff",
                                padding: "12px 24px",
                                borderRadius: "12px",
                                fontWeight: "800",
                                fontSize: "13px",
                                border: "none",
                                cursor: "pointer",
                                boxShadow: "0 6px 18px rgba(16, 185, 129, 0.35)"
                            }
                        }, "📲 इस सिलेबस को WhatsApp पर शेयर करें")
                    )
                )
                ),


                // शिक्षक जुड़ने का फॉर्म
                    e("form", { onSubmit: registerTeacher, className: "p-6 rounded-2xl bg-slate-900/90 border border-slate-700 grid md:grid-cols-3 gap-3" },
                    e("input", { type: "text", required: true, placeholder: "शिक्षक का नाम (जैसे: सुधीर सर)", value: teacherForm.name, onChange: ev => setTeacherForm({ ...teacherForm, name: ev.target.value }) }),
                    e("input", { type: "text", required: true, placeholder: "विषय (जैसे: Python / Maths / Physics)", value: teacherForm.subject, onChange: ev => setTeacherForm({ ...teacherForm, subject: ev.target.value }) }),
                    e("input", { type: "text", placeholder: "योग्यता (जैसे: B.Tech / M.Sc)", value: teacherForm.qualification, onChange: ev => setTeacherForm({ ...teacherForm, qualification: ev.target.value }) }),
                    e("input", { type: "text", placeholder: "मासिक फीस (जैसे: ₹500 / माह)", value: teacherForm.fee, onChange: ev => setTeacherForm({ ...teacherForm, fee: ev.target.value }) }),
                    e("input", { type: "text", placeholder: "Google Meet / Zoom लाइव क्लास लिंक (वैकल्पिक)", value: teacherForm.live_link, onChange: ev => setTeacherForm({ ...teacherForm, live_link: ev.target.value }) }),
                    e("button", { type: "submit", className: "py-3 rounded-xl bg-emerald-500 text-slate-950 font-extrabold" }, "➕ शिक्षक जोड़ें")
                ),

                // शिक्षकों की लाइव लिस्ट
                e("div", { className: "grid md:grid-cols-3 gap-5" },
                    teachers.length === 0
                        ? e("p", { className: "text-sm text-slate-400" }, "अभी पहला शिक्षक प्रोफाइल ऊपर दिए फॉर्म से जोड़ें।")
                        : teachers.map(t => e("div", { key: t.id, className: "p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3" },
                            e("div", { className: "flex justify-between items-start" },
                                e("div", null,
                                    e("h4", { className: "text-lg font-bold text-amber-400" }, t.name),
                                    e("p", { className: "text-xs text-slate-400" }, t.qualification || "Verified Educator")
                                ),
                                e("span", { className: "px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold" }, t.fee)
                            ),
                            e("p", { className: "text-sm text-white font-semibold" }, "📚 विषय: " + t.subject),
                            e("div", { className: "flex gap-2 pt-2" },
                                e("button", {
                                    onClick: () => { setForm({ ...form, service: "Online Class: " + t.subject + " (" + t.name + ")" }); setTab("contact"); },
                                    className: "flex-1 py-2 rounded-lg bg-blue-600 text-white text-xs font-bold"
                                }, "📝 डेमो क्लास बुक करें"),
                                t.live_link && e("a", {
                                    href: t.live_link,
                                    target: "_blank",
                                    className: "px-3 py-2 rounded-lg bg-orange-600 text-white text-xs font-bold"
                                }, "🎥 Join Live")
                            )
                        ))
                )
            ),

        // ⚖️🩺🔮 1, 2 & 3. LEGAL, ONLINE DOCTOR & ASTRO/VASTU CONSULTATION DESKS
        (tab === "legal" || tab === "health" || tab === "astro") ? (() => {
            const cfg = tab === "legal" ? {
                tag: "[LEGAL]",
                title: "⚖️ SamTech Legal Consultation Desk — कानूनी परामर्श केंद्र",
                sub: "सत्यापित Bar Council पंजीकृत अधिवक्ताओं (Advocates) से सिविल, क्रिमिनल, प्रॉपर्टी व साइबर मामलों पर परामर्श स्लॉट बुक करें।",
                note: "📌 सूचना: यह पोर्टल केवल नागरिकों को पंजीकृत अधिवक्ताओं से जोड़ने का माध्यम है। कानूनी सलाह केवल संबंधित अधिवक्ता द्वारा दी जाती है।",
                regTitle: "👨‍⚖️ अधिवक्ता के रूप में जुड़ें (Register Advocate)",
                namePh: "अधिवक्ता का पूरा नाम (उदा. Adv. Rajesh Sharma)",
                specPh: "विशेषज्ञता (सिविल / क्रिमिनल / प्रॉपर्टी / फैमिली)",
                qualPh: "Bar Council Reg. No. व अनुभव (उदा. BCI/1234 • 10 वर्ष)",
                feePh: "परामर्श शुल्क (उदा. ₹499 / 20 मिनट)",
                accent: "#6366f1"
            } : tab === "health" ? {
                tag: "[DOCTOR]",
                title: "🩺 SamTech Online Doctor Desk — टेलीमेडिसिन एवं स्वास्थ्य परामर्श",
                sub: "NMC / State Medical Council पंजीकृत डॉक्टरों से सामान्य स्वास्थ्य, बाल रोग, स्त्री रोग व विशेषज्ञ परामर्श बुक करें।",
                note: "🚨 अनिवार्य चिकित्सा चेतावनी: आपातकालीन (Emergency) स्थिति में ऑनलाइन प्रतीक्षा न करें—तुरंत नज़दीकी अस्पताल या 108/112 पर संपर्क करें।",
                regTitle: "👨‍⚕️ डॉक्टर के रूप में जुड़ें (Register Doctor)",
                namePh: "डॉक्टर का नाम (उदा. Dr. Anjali Verma)",
                specPh: "विशेषज्ञता (General Physician / Child / Gynae / Skin)",
                qualPh: "डिग्री व NMC/SMC Reg. No. (उदा. MBBS, MD • Reg: 45890)",
                feePh: "परामर्श शुल्क (उदा. ₹299 / परामर्श)",
                accent: "#10b981"
            } : {
                tag: "[ASTRO]",
                title: "🔮 SamTech Astro & Vastu Desk — ज्योतिष एवं वास्तु परामर्श",
                sub: "अनुभवी ज्योतिषाचार्यों एवं वास्तु विशेषज्ञों से कुंडली विश्लेषण, विवाह मिलान, शुभ मुहूर्त और वास्तु परामर्श प्राप्त करें।",
                note: "✨ सूचना: सभी परामर्श व्यक्तिगत आस्था एवं पारंपरिक ज्योतिषीय गणना पर आधारित हैं। अपने प्रश्न व जन्म विवरण तैयार रखें।",
                regTitle: "🕉️ ज्योतिषाचार्य / वास्तु विशेषज्ञ जुड़ें (Register Astrologer)",
                namePh: "आचार्य / विशेषज्ञ का नाम (उदा. Pt. Devendra Shastri)",
                specPh: "विशेषज्ञता (कुंडली / विवाह मिलान / वास्तु / अंक ज्योतिष)",
                qualPh: "अनुभव व संस्थान (उदा. ज्योतिष आचार्य • 15 वर्ष अनुभव)",
                feePh: "परामर्श शुल्क (उदा. ₹351 / 20 मिनट)",
                accent: "#f59e0b"
            };

            const filteredExperts = (teachers || []).filter(t => (t.subject || "").startsWith(cfg.tag));
                        return e("div", { className: "space-y-6" },
                // Header Banner
                e("div", {
                    style: {
                        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
                        border: "2px solid " + cfg.accent,
                        borderRadius: "20px",
                        padding: "24px"
                    },
                    className: "space-y-3"
                },
                    e("h2", { className: "text-xl font-extrabold text-white" }, cfg.title),
                    e("p", { className: "text-xs text-slate-300" }, cfg.sub),
                    e("div", { className: "text-xs text-amber-200 bg-black/30 border border-white/10 rounded-xl p-3" }, cfg.note)
                ),

                // Live Experts Directory with Online/Offline Badge
                e("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" } },
                    filteredExperts.length === 0
                        ? e("div", { className: "p-6 rounded-2xl bg-slate-900/80 border border-white/10 text-xs text-slate-400" },
                            "अभी इस श्रेणी में पहले विशेषज्ञ की प्रोफाइल जोड़ी जा रही है। नीचे दिए फॉर्म से जुड़ें या सीधे WhatsApp पर परामर्श बुक करें।"
                        )
                        : filteredExperts.map(ex => {
                            const isOnline = ex.is_online === 1 || ex.is_online === undefined;
                            const cleanSpec = (ex.subject || "").replace(cfg.tag, "").trim();
                            const bookMsg = "नमस्ते सुधीर जी, मुझे " + ex.name + " (" + cleanSpec + ") से परामर्श अपॉइंटमेंट बुक करना है।";
                            return e("div", {
                                key: ex.id,
                                style: {
                                    background: "#0f172a",
                                    border: "1px solid " + (isOnline ? "#10b981" : "rgba(255,255,255,0.12)"),
                                    borderRadius: "18px",
                                    padding: "18px"
                                },
                                className: "space-y-2.5"
                            },
                                e("div", { className: "flex items-center justify-between" },
                                    e("span", {
                                        style: {
                                            background: isOnline ? "rgba(16,185,129,0.2)" : "rgba(244,63,94,0.2)",
                                            color: isOnline ? "#34d399" : "#fda4af",
                                            padding: "3px 10px",
                                            borderRadius: "999px",
                                            fontSize: "11px",
                                            fontWeight: "800"
                                        }
                                    }, isOnline ? "🟢 LIVE ONLINE NOW" : "🔴 OFFLINE (Book Slot)"),
                                    e("button", {
                                        type: "button",
                                        onClick: async () => {
                                            const pin = partnerPin || token || prompt("Status बदलने के लिए PIN दर्ज करें:") || "";
                                            if (!pin) return;
                                            const r = await fetch("/api/teachers/" + ex.id + "/online", {
                                                method: "PATCH",
                                                headers: { "X-Auth-Token": pin.trim() }
                                            });
                                            if (r.ok) loadTeachers();
                                            else alert("❌ गलत PIN!");
                                        },
                                        style: { fontSize: "10px", padding: "3px 8px", borderRadius: "6px", background: "rgba(255,255,255,0.08)", color: "#cbd5e1", border: "none", cursor: "pointer" }
                                    }, "🔄 Online/Offline बदलें")
                                ),
                                                                e("div", { style: { display: "flex", alignItems: "center", gap: "12px", marginTop: "6px" } },
                                    e("img", {
                                        src: (ex.live_link && ex.live_link.startsWith("http") && !ex.live_link.includes("wa.me"))
                                            ? ex.live_link
                                            : ("https://ui-avatars.com" + encodeURIComponent(ex.name || "Expert")),
                                        alt: ex.name,
                                        style: {
                                            width: "56px",
                                            height: "56px",
                                            borderRadius: "999px",
                                            objectFit: "cover",
                                            border: "2px solid " + cfg.accent,
                                            flexShrink: 0
                                        }
                                    }),
                                    e("div", null,
                                        e("h3", { className: "text-base font-extrabold text-white" }, ex.name),
                                        e("p", { className: "text-xs text-cyan-300 font-semibold" }, "विशेषज्ञता: " + cleanSpec)
                                    )
                                ),

                                e("h3", { className: "text-base font-extrabold text-white" }, ex.name),
                                e("p", { className: "text-xs text-cyan-300 font-semibold" }, "विशेषज्ञता: " + cleanSpec),
                                e("p", { className: "text-xs text-slate-400" }, ex.qualification),
                                e("p", { className: "text-xs text-amber-300 font-bold" }, "शुल्क: " + ex.fee),
                                e("a", {
                                    href: "https://" + "wa.me/917619953316?text=" + encodeURIComponent(bookMsg),
                                    target: "_blank",
                                    style: {
                                        display: "inline-block",
                                        marginTop: "6px",
                                        background: isOnline ? "#059669" : "#4f46e5",
                                        color: "#ffffff",
                                        padding: "8px 14px",
                                        borderRadius: "10px",
                                        fontSize: "12px",
                                        fontWeight: "700",
                                        textDecoration: "none"
                                    }
                                }, isOnline ? "⚡ अभी लाइव परामर्श लें (WhatsApp)" : "📅 अगला स्लॉट बुक करें"),
                                tab === "health" && e("a", {
                                    href: "https://" + "meet.jit.si/SamTechClinic-" + encodeURIComponent((ex.name || "Doctor").replace(/\s+/g, "")),
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    style: {
                                        display: "inline-block",
                                        marginTop: "6px",
                                        marginLeft: "8px",
                                        background: "#0284c7",
                                        color: "#ffffff",
                                        padding: "8px 14px",
                                        borderRadius: "10px",
                                        fontSize: "12px",
                                        fontWeight: "700",
                                        textDecoration: "none"
                                    }
                                }, "🎥 Video Clinic Room"),

                            );
                            
                        })
                ),

                // Self-Registration Form (Sends Request to Admin CRM + WhatsApp, OR Direct Publish with PIN)
                e("form", {
                    onSubmit: async (ev) => {
                        ev.preventDefault();
                        const fd = new FormData(ev.target);
                        const expName = fd.get("name");
                        const expSpec = fd.get("spec");
                        const expQual = fd.get("qual");
                        const expFee = fd.get("fee");
                        const expPhone = fd.get("phone") || "Not Provided";

                        // If Admin/Partner is already logged in, publish directly
                        const activePin = partnerPin || token;
                        if (activePin) {
                            const res = await fetch("/api/teachers", {
                                method: "POST",
                                headers: { "Content-Type": "application/json", "X-Auth-Token": activePin.trim() },
                                body: JSON.stringify({
                                    name: expName,
                                    subject: cfg.tag + " " + expSpec,
                                    qualification: expQual,
                                    fee: expFee,
                                    live_link: (fd.get("photo") || "").trim() || ("https://" + "wa.me/917619953316")
                                })
                            });
                            if (res.ok) {
                                ev.target.reset();
                                loadTeachers();
                                alert("✅ प्रोफाइल सीधे पोर्टल पर लाइव हो गई!");
                                return;
                            }
                        }

                        // Otherwise save request in Admin CRM Leads + Open WhatsApp to Sudhir Ji
                        await fetch("/api/leads", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                client_name: expName + " (" + cfg.tag + ")",
                                phone: expPhone,
                                city: expQual,
                                service: cfg.tag + " Onboarding: " + expSpec,
                                budget: expFee
                            })
                        });

                        const reqMsg = "नमस्ते सुधीर जी, मैं SamTech Digital पर " + cfg.tag + " विशेषज्ञ के रूप में जुड़ना चाहता/चाहती हूँ:\n" +
                            "👤 नाम: " + expName + "\n" +
                            "📌 विशेषज्ञता: " + expSpec + "\n" +
                            "🎓 योग्यता/Reg No: " + expQual + "\n" +
                            "💰 परामर्श शुल्क: " + expFee + "\n" +
                            "📱 मोबाइल: " + expPhone;

                        ev.target.reset();
                        alert("✅ आपका आवेदन Admin डैशबोर्ड पर दर्ज हो गया है! सत्यापन के लिए अब WhatsApp पर भेजें।");
                        window.open("https://" + "api." + "whatsapp.com" + "/send?phone=917619953316&text=" + encodeURIComponent(reqMsg), "_blank");
                    },
                    className: "p-6 rounded-2xl bg-slate-900/90 border border-white/10 space-y-3"
                },
                    e("h3", { className: "text-base font-extrabold text-white" }, cfg.regTitle),
                    e("p", { className: "text-xs text-slate-400" }, "अपना विवरण भरें—आपका आवेदन सीधे Admin के पास सत्यापन हेतु पहुँच जाएगा (Admin लॉगिन होने पर सीधे लाइव होगा)।"),
                    e("div", { className: "grid md:grid-cols-2 gap-3" },
                        e("input", { name: "name", required: true, placeholder: cfg.namePh, className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white" }),
                        e("input", { name: "phone", required: true, placeholder: "आपका WhatsApp मोबाइल नंबर", className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white" }),
                        e("input", { name: "spec", required: true, placeholder: cfg.specPh, className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white" }),
                        e("input", { name: "qual", required: true, placeholder: cfg.qualPh, className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white" }),
                        e("input", { name: "photo", placeholder: "प्रोफाइल फ़ोटो लिंक (Photo URL - वैकल्पिक)", className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white" }),
                        e("input", { name: "fee", required: true, placeholder: cfg.feePh, className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white" })
                    ),
                    e("button", {
                        type: "submit",
                        style: { background: cfg.accent, color: "#ffffff", padding: "10px 20px", borderRadius: "10px", fontWeight: "700", fontSize: "12px", border: "none", cursor: "pointer" }
                    }, "📩 जुड़ने के लिए आवेदन भेजें (Submit Request)")
                ),

                // 📋 INSTANT DIGITAL PRESCRIPTION & TEST RECEIPT (ONLY FOR HEALTH TAB)
                tab === "health" && e("form", {
                    onSubmit: (ev) => {
                        ev.preventDefault();
                        const fd = new FormData(ev.target);
                        const drName = fd.get("drName");
                        const drReg = fd.get("drReg");
                        const ptName = fd.get("ptName");
                        const ptAge = fd.get("ptAge");
                        const tests = fd.get("tests") || "कोई विशेष जांच नहीं";
                        const meds = fd.get("meds");
                        const today = new Date().toLocaleDateString("en-IN");

                        const receiptText =
                            "🏥 *SAMTECH DIGITAL TELEMEDICINE — ई-परामर्श पर्ची (E-PRESCRIPTION)*\n" +
                            "📅 दिनांक: " + today + "\n" +
                            "👨‍⚕️ चिकित्सक: " + drName + " (Reg. No: " + drReg + ")\n" +
                            "👤 मरीज़ का नाम: " + ptName + " (" + ptAge + ")\n" +
                            "----------------------------------------\n" +
                            "🧪 *सुझाई गई जांचें (Recommended Tests):*\n" + tests + "\n\n" +
                            "💊 *परामर्श एवं दवाएं (Advice & Medicines):*\n" + meds + "\n" +
                            "----------------------------------------\n" +
                            "⚠️ नोट: यह परामर्श पंजीकृत चिकित्सक द्वारा ऑनलाइन दिया गया है। आपातकाल में नज़दीकी अस्पताल जाएं।\n" +
                            "🌐 पोर्टल: https://samtech-fullstack-1.onrender.com/";

                        const win = window.open("", "_blank", "width=700,height=800");
                        if (win) {
                            win.document.write(
                                "<html><head><title>SamTech E-Prescription - " + ptName + "</title></head>" +
                                "<body style='font-family:Arial,sans-serif;padding:30px;line-height:1.6;color:#111;'>" +
                                "<h2 style='color:#065f46;border-bottom:2px solid #059669;padding-bottom:8px;'>🩺 SAMTECH DIGITAL TELEMEDICINE CLINIC</h2>" +
                                "<p><strong>दिनांक:</strong> " + today + "</p>" +
                                "<p><strong>चिकित्सक:</strong> " + drName + " | <strong>NMC/State Reg. No:</strong> " + drReg + "</p>" +
                                "<p><strong>मरीज़:</strong> " + ptName + " (" + ptAge + ")</p><hr/>" +
                                "<h4>🧪 सुझाई गई जांचें (Recommended Tests):</h4><pre style='font-family:inherit;white-space:pre-wrap;background:#f1f5f9;padding:10px;border-radius:8px;'>" + tests + "</pre>" +
                                "<h4>💊 परामर्श एवं दवाएं (Medicines & Advice):</h4><pre style='font-family:inherit;white-space:pre-wrap;background:#ecfdf5;padding:10px;border-radius:8px;'>" + meds + "</pre>" +
                                "<p style='font-size:12px;color:#b91c1c;margin-top:20px;'><strong>अनिवार्य सूचना:</strong> यह डिजिटल परामर्श पंजीकृत चिकित्सक द्वारा ऑनलाइन दिया गया है। किसी भी आपातकालीन स्थिति में तुरंत नज़दीकी अस्पताल संपर्क करें।</p>" +
                                "<button onclick='window.print()' style='padding:10px 20px;background:#059669;color:#fff;border:none;border-radius:6px;font-weight:bold;cursor:pointer;margin-right:10px;'>🖨️ Print / Save PDF</button>" +
                                "<a href='https://" + "api." + "whatsapp.com" + "/send?text=" + encodeURIComponent(receiptText) + "' target='_blank' style='padding:10px 20px;background:#16a34a;color:#fff;text-decoration:none;border-radius:6px;font-weight:bold;'>📲 WhatsApp पर मरीज़ को भेजें</a>" +
                                "</body></html>"
                            );
                            win.document.close();
                        }
                    },
                    className: "p-6 rounded-2xl bg-slate-900/90 border border-emerald-500/30 space-y-3"
                },
                    e("h3", { className: "text-base font-extrabold text-emerald-300" }, "📋 डॉक्टर ई-परामर्श पर्ची (Instant Digital Prescription & Test Receipt)"),
                    e("p", { className: "text-xs text-slate-400" }, "वीडियो परामर्श के बाद डॉक्टर यहाँ जांचें व दवाएं भरकर तुरंत PDF प्रिंट या WhatsApp रसीद मरीज़ को भेज सकते हैं।"),
                    e("div", { className: "grid md:grid-cols-2 gap-3" },
                        e("input", { name: "drName", required: true, placeholder: "डॉक्टर का नाम (उदा. Dr. Anjali Verma, MBBS)", className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white" }),
                        e("input", { name: "drReg", required: true, placeholder: "NMC / State Reg. No. (अनिवार्य)", className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white" }),
                        e("input", { name: "ptName", required: true, placeholder: "मरीज़ का पूरा नाम", className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white" }),
                        e("input", { name: "ptAge", required: true, placeholder: "उम्र व लिंग (उदा. 34 वर्ष / पुरुष)", className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white" })
                    ),
                    e("textarea", { name: "tests", rows: 2, placeholder: "सुझाई गई जांचें (उदा. CBC, Blood Sugar Fasting, X-Ray Chest...)", className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white" }),
                    e("textarea", { name: "meds", required: true, rows: 3, placeholder: "सलाह व दवाएं (जैसा डॉक्टर द्वारा निर्देशित हो...)", className: "w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white" }),
                    e("button", {
                        type: "submit",
                        style: { background: "#059669", color: "#ffffff", padding: "10px 20px", borderRadius: "10px", fontWeight: "700", fontSize: "12px", border: "none", cursor: "pointer" }
                    }, "📄 परामर्श पर्ची (Receipt) बनाएं व WhatsApp पर भेजें")
                ),
                // 💳 INSTANT UPI & QR CODE PAYMENT DESK (0% COMMISSION)
                e("div", {
                    style: {
                        background: "linear-gradient(135deg, #064e3b 0%, #0f172a 100%)",
                        border: "2px solid #10b981",
                        borderRadius: "20px",
                        padding: "22px"
                    },
                    className: "space-y-4 text-center"
                },
                    e("h3", { className: "text-lg font-extrabold text-white" }, "💳 Instant Online Payment (UPI / PhonePe / GPay / QR)"),
                    e("p", { className: "text-xs text-slate-300" },
                        "अपनी बुकिंग या कक्षा की फीस का भुगतान नीचे दिए QR कोड को स्कैन करके या सीधे UPI बटन दबाकर करें (0% अतिरिक्त शुल्क)।"
                    ),
                    e("div", { style: { display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "24px" } },
                        e("img", {
                            src: "/static/upi_qr.jpeg",
                            alt: "SamTech Digital UPI QR Code",
                            style: { width: "170px", height: "170px", borderRadius: "14px", border: "3px solid #10b981", background: "#ffffff", padding: "6px" }
                        }),
                        e("div", { className: "space-y-2.5 text-left" },
                            e("p", { className: "text-xs text-emerald-300 font-bold" }, "UPI ID: sudhir.91@superyes"),
                            e("div", { className: "flex flex-wrap gap-2" },
                                e("button", {
                                    type: "button",
                                    onClick: () => openUpiPayment("SamTech Consultation / Class", 299),
                                    style: { background: "#059669", color: "#fff", padding: "8px 14px", borderRadius: "10px", fontSize: "12px", fontWeight: "700", border: "none", cursor: "pointer" }
                                }, "⚡ Pay ₹299 (Doctor)"),
                                e("button", {
                                    type: "button",
                                    onClick: () => openUpiPayment("SamTech Astro / Legal", 499),
                                    style: { background: "#4f46e5", color: "#fff", padding: "8px 14px", borderRadius: "10px", fontSize: "12px", fontWeight: "700", border: "none", cursor: "pointer" }
                                }, "⚡ Pay ₹499 (Legal/Astro)"),
                                e("button", {
                                    type: "button",
                                    onClick: () => openUpiPayment("SamTech Python AI Class", 999),
                                    style: { background: "#d97706", color: "#fff", padding: "8px 14px", borderRadius: "10px", fontSize: "12px", fontWeight: "700", border: "none", cursor: "pointer" }
                                }, "🎓 Pay ₹999 (Academy)")
                            ),
                            e("a", {
                                href: "https://" + "api." + "whatsapp.com" + "/send?text=" + encodeURIComponent("नमस्ते सुधीर जी, मैंने SamTech Digital पर पेमेंट कर दिया है। मेरा नाम: ___ | सेवा/क्लास: ___ | UTR/Ref No.: ___"),
                                target: "_blank",
                                style: {
                                    display: "inline-block",
                                    marginTop: "6px",
                                    background: "#16a34a",
                                    color: "#ffffff",
                                    padding: "9px 16px",
                                    borderRadius: "10px",
                                    fontSize: "12px",
                                    fontWeight: "700",
                                    textDecoration: "none"
                                }
                            }, "✅ पेमेंट के बाद UTR रसीद WhatsApp पर भेजें")
                        )
                    )
                )

            );
        })() :


                        
            tab === "blog" && e("div", { className: "glass rounded-3xl p-8 border border-pink-500/30 space-y-8" },
                e("div", { className: "text-center" },
                    e("h3", { className: "text-2xl font-extrabold text-white mb-2" }, "📰 SamTech Digital ब्लॉग एवं मीडिया अपडेट्स"),
                    e("p", { className: "text-sm text-slate-400" }, "डिजिटल प्रचार रणनीति, चुनावी तकनीक और बिज़नेस ग्रोथ से जुड़े हमारे विशेष लेख")
                ),

            // अमित जी (Partner) या Admin के लिए नया ब्लॉग लिखने का फॉर्म
                (partnerAuth || isAdmin) ? e("form", { onSubmit: publishBlog, className: "p-6 rounded-2xl bg-slate-900/90 border border-pink-500/40 space-y-3" },
                    e("h4", { className: "text-base font-bold text-amber-400" }, "✍️ नया ब्लॉग लेख पब्लिश करें"),
                    e("div", { className: "grid md:grid-cols-2 gap-3" },
                        e("input", { type: "text", required: true, placeholder: "लेख का शीर्षक (Blog Title)", value: blogForm.title, onChange: ev => setBlogForm({ ...blogForm, title: ev.target.value }) }),
                        e("select", { value: blogForm.category, onChange: ev => setBlogForm({ ...blogForm, category: ev.target.value }) },
                            e("option", null, "Digital Media & Election"),
                            e("option", null, "Business Growth Tips"),
                            e("option", null, "Software & AI Tech"),
                            e("option", null, "Agency Case Study")
                        )
                    ),
                    e("textarea", {
                        rows: 4,
                        required: true,
                        placeholder: "यहाँ अपना पूरा लेख लिखें...",
                        value: blogForm.content,
                        onChange: ev => setBlogForm({ ...blogForm, content: ev.target.value }),
                        style: { width: "100%", background: "#030612", border: "1px solid #334155", color: "#fff", padding: "0.8rem", borderRadius: "10px" }
                    }),
                    e("button", { type: "submit", className: "px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 font-extrabold text-white" }, "🚀 ब्लॉग पब्लिश करें")
                ) : e("p", { className: "text-center text-xs text-slate-400" }, "💡 नया लेख पब्लिश करने के लिए ऊपर '🤝 Partner Hub' या '🔐 Admin' से लॉगिन करें।"),

                // पब्लिश किए गए ब्लॉग पोस्ट्स की सूची
                e("div", { className: "space-y-3" },
                    blogs.length === 0
                        ? e("p", { className: "text-sm text-slate-400" }, "अभी पहला लेख जल्द ही पब्लिश किया जाएगा।")
                        : blogs.map((b, idx) => {
                        const isExpanded = openBlogId === (b.id || idx);
                        return e("div", {
                            key: b.id || idx,
                            style: {
                                background: "#0f172a",
                                border: "1px solid " + (isExpanded ? "#38bdf8" : "rgba(255,255,255,0.12)"),
                                borderRadius: "14px",
                                padding: "14px 18px"
                            },
                            className: "space-y-2.5"
                        },
                            // Numbered Clickable Blog Title Link
                            e("div", {
                                onClick: () => setOpenBlogId(isExpanded ? null : (b.id || idx)),
                                style: { display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", gap: "10px" }
                            },
                                e("h3", {
                                    style: { color: "#38bdf8", fontSize: "15px", fontWeight: "800", textDecoration: "underline", margin: 0 }
                                }, (idx + 1) + ". " + b.title),
                                e("span", {
                                    style: { fontSize: "11px", color: "#94a3b8", whiteSpace: "nowrap" }
                                }, isExpanded ? "▲ बंद करें" : "📖 पूरा पढ़ें")
                            ),
                            // Full Content opens ONLY when clicked
                            isExpanded && e("div", { className: "space-y-3 pt-2 border-t border-white/10" },
                                e("p", { style: { color: "#e2e8f0", fontSize: "13px", whiteSpace: "pre-line", lineHeight: "1.65" } }, b.content),
                                e("div", { className: "flex flex-wrap items-center justify-between gap-2 pt-1" },
                                    e("span", { className: "text-xs text-amber-300" }, "✍️ लेखक: " + (b.author || "Sudhir Kumar Mishra") + " • " + (b.created_at || "")),
                                    e("button", {
                                        type: "button",
                                        onClick: () => shareOnWhatsApp("📖 " + b.title),
                                        style: { background: "#059669", color: "#fff", padding: "6px 12px", borderRadius: "8px", fontSize: "11px", fontWeight: "700", border: "none", cursor: "pointer" }
                                    }, "📲 WhatsApp पर शेयर करें")
                                )
                            )
                        );
                    })

                )
            ),

            
            tab === "podcast" && e("div", { className: "glass rounded-3xl p-8 border border-rose-500/30 space-y-8" },
                e("div", { className: "text-center space-y-2" },
                    e("h3", { className: "text-2xl font-extrabold text-white" }, "🎙️ SamTech Talk & Podcast Studio"),
                    e("p", { className: "text-sm text-slate-400" }, "व्यापारियों, डॉक्टरों, शिक्षकों और जनप्रतिनिधियों के साथ विशेष संवाद"),
                    e("button", {
                        onClick: () => { setForm({ ...form, service: "Podcast Interview & Video Shoot" }); setTab("contact"); },
                        className: "px-5 py-2 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs"
                    }, "🎤 अपना पॉडकास्ट इंटरव्यू बुक करें")
                ),

                (partnerAuth || isAdmin) && e("form", { onSubmit: publishPodcast, className: "p-6 rounded-2xl bg-slate-900/90 border border-rose-500/40 grid md:grid-cols-2 gap-3" },
                    e("input", { type: "text", required: true, placeholder: "एपिसोड का शीर्षक (जैसे: चुनाव में डिजिटल मीडिया की भूमिका)", value: podForm.title, onChange: ev => setPodForm({ ...podForm, title: ev.target.value }) }),
                    e("input", { type: "text", required: true, placeholder: "अतिथि का नाम व पद (Guest Name)", value: podForm.guest_name, onChange: ev => setPodForm({ ...podForm, guest_name: ev.target.value }) }),
                    e("input", { type: "text", required: true, placeholder: "YouTube वीडियो या MP3 ऑडियो लिंक", value: podForm.media_url, onChange: ev => setPodForm({ ...podForm, media_url: ev.target.value }) }),
                    e("input", { type: "text", placeholder: "संक्षिप्त विवरण (1-2 लाइन)", value: podForm.summary, onChange: ev => setPodForm({ ...podForm, summary: ev.target.value }) }),
                    e("button", { type: "submit", className: "md:col-span-2 py-3 rounded-xl bg-rose-600 text-white font-extrabold" }, "🎙️ पॉडकास्ट एपिसोड पब्लिश करें")
                ),

                e("div", { className: "grid md:grid-cols-2 gap-6" },
                    podcasts.length === 0
                        ? e("p", { className: "text-sm text-slate-400" }, "पहला पॉडकास्ट एपिसोड जल्द ही यहाँ प्रसारित होगा।")
                        // : podcasts.map(p => e("div", { key: p.id, className: "p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3" },
                        //     e("span", { className: "text-xs text-rose-400 font-bold" }, "🎙️ EPISODE • " + p.created_at),
                        //     e("h4", { className: "text-lg font-bold text-white" }, p.title),
                        //     e("p", { className: "text-xs text-amber-400 font-bold" }, "अतिथि: " + p.guest_name),
                        //     p.summary && e("p", { className: "text-sm text-slate-300" }, p.summary),
                        //     e("a", { href: p.media_url, target: "_blank", className: "inline-block px-4 py-2 rounded-lg bg-rose-600 text-white text-xs font-bold" }, "▶️ एपिसोड देखें / सुनें")
                        // ))
                        : podcasts.map(p => {
                            // YouTube लिंक से Video ID निकालना ताकि सीधे पेज पर चले
                            let ytId = "";
                            if (p.media_url.includes("v=")) {
                                ytId = p.media_url.split("v=")[1].split("&")[0];
                            } else if (p.media_url.includes("youtu.be/")) {
                                ytId = p.media_url.split("youtu.be/")[1].split("?")[0];
                            } else if (p.media_url.includes("/live/")) {
                                ytId = p.media_url.split("/live/")[1].split("?")[0];
                            }

                            return e("div", { key: p.id, className: "p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3" },
                                e("span", { className: "text-xs text-rose-400 font-bold" }, "🔴 LIVE / EPISODE • " + p.created_at),
                                e("h4", { className: "text-lg font-bold text-white" }, p.title),
                                e("p", { className: "text-xs text-amber-400 font-bold" }, "अतिथि: " + p.guest_name),
                                ytId ? e("iframe", {
                                    src: "https://www.youtube." + "com/embed/" + ytId,

                                    style: { width: "100%", height: "215px", borderRadius: "12px", border: "1px solid #334155" },
                                    allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                                    allowFullScreen: true
                                }) : (p.media_url && p.media_url.toLowerCase().endsWith(".mp3"))
                                ? e("audio", { controls: true, src: p.media_url, style: { width: "100%" } })
                                    : e("a", {
                                    href: p.media_url,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "inline-block px-4 py-2 rounded-xl bg-rose-600/20 border border-rose-500/40 text-rose-300 text-xs font-bold"
                                }, "🎧 पूरा एपिसोड सुनें (Listen Episode) ↗"),

                                p.summary && e("p", { className: "text-sm text-slate-300" }, p.summary),
                                e("button", {
                                type: "button",
                                onClick: () => shareOnWhatsApp("🎙️ टेक पॉडकास्ट: " + p.title),
                                className: "px-3 py-1.5 rounded-lg bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold mr-2"
                                }, "📲 WhatsApp पर शेयर करें"),

                                (partnerAuth || isAdmin) && e("button", {
                                    onClick: () => removePodcast(p.id),
                                    className: "px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold"
                                }, "🗑️ हटाएं (Delete)")

                            );
                        })

                )
            ),

            tab === "gallery" && e("div", { className: "glass rounded-3xl p-8 border border-cyan-500/30 space-y-6" },
                e("div", { className: "text-center" },
                    e("span", { className: "px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold" }, "🎨 OUR CREATIVE & TECH PORTFOLIO"),
                    e("h3", { className: "text-2xl font-extrabold text-white mt-2 mb-1" }, "📸 SamTech Digital फोटो गैलरी एवं प्रोजेक्ट शोकेस"),
                    e("p", { className: "text-sm text-slate-400" }, "हमारे द्वारा तैयार किए गए चुनावी पोस्टर, सोशल मीडिया कैंपेन, लाइव क्लास और सॉफ्टवेयर की झलकियाँ")
                ),

                e("div", { className: "grid md:grid-cols-3 gap-5" },
                    [
                        {
                            img: "/static/gallery/work1.jpg",
                            tag: "🗳️ चुनावी पोस्टर एवं ब्रांडिंग",
                            title: "विधानसभा एवं पंचायत जनसंपर्क पोस्टर डिज़ाइन",
                            desc: "उच्च गुणवत्ता वाले HD प्रचार पोस्टर और सोशल मीडिया क्रिएटिव्स"
                        },
                        {
                            img: "/static/gallery/work2.jpg",
                            tag: "💻 फुल-स्टैक सॉफ्टवेयर",
                            title: "SmartHRMS एवं क्लीनिक मैनेजमेंट डैशबोर्ड",
                            desc: "मोबाइल और कंप्यूटर पर चलने वाले आधुनिक क्लाउड सॉफ्टवेयर"
                        },
                        {
                            img: "/static/gallery/work3.jpg",
                            tag: "🎓 ऑनलाइन कोडिंग क्लास",
                            title: "Python, FastAPI & AI लाइव प्रैक्टिकल बैच",
                            desc: "छात्रों को जीरो से लाइव प्रोजेक्ट बनाने का प्रशिक्षण"
                        }
                    ].map((item, idx) => e("div", { key: idx, className: "rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden space-y-3" },
                        e("img", {
                            src: item.img,
                            alt: item.title,
                            onError: (ev) => { ev.target.src = "https://unsplash.com"; },
                            style: { width: "100%", height: "200px", objectFit: "cover" }
                        }),
                        e("div", { className: "p-4 space-y-1.5" },
                            e("span", { className: "text-xs text-amber-400 font-bold" }, item.tag),
                            e("h4", { className: "text-base font-bold text-white" }, item.title),
                            e("p", { className: "text-xs text-slate-400" }, item.desc)
                        )
                    ))
                )
            ),

            
            tab === "contract" && e("div", { className: "glass rounded-3xl p-8 border border-emerald-500/40 space-y-6" },
                e("div", { className: "text-center" },
                    e("span", { className: "px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold" }, "⚖️ DIGITAL SERVICE AGREEMENT (IT ACT 2000 COMPLIANT)"),
                    e("h3", { className: "text-2xl font-extrabold text-white mt-2 mb-1" }, "📜 SamTech Digital — ऑनलाइन कार्य अनुबंध (Client E-Contract)"),
                    e("p", { className: "text-sm text-slate-400" }, "कार्य प्रारंभ करने से पहले नीचे दी गई शर्तों को पढ़ें और अपना डिजिटल हस्ताक्षर दर्ज करें")
                ),

                // एजेंसी की स्पष्ट शर्तें (Terms & Conditions Box)
                e("div", { className: "p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs text-slate-300 leading-relaxed" },
                    e("h4", { className: "text-sm font-bold text-amber-400 mb-2" }, "📌 कार्य की मुख्य शर्तें (Terms & Conditions):"),
                    e("p", null, "1. भुगतान शर्त (Payment Policy): कार्य शुरू करने से पहले कुल तय राशि का 50% एडवांस देय होगा, और शेष 50% प्रोजेक्ट डिलीवरी / लाइव होने के समय देय होगा।"),
                    e("p", null, "2. समय-सीमा व सामग्री (Timeline & Content): क्लाइंट द्वारा आवश्यक डेटा, फ़ोटो, लोगो या विवरण समय पर उपलब्ध कराने के बाद ही डिलीवरी समय-सीमा लागू होगी।"),
                    e("p", null, "3. संशोधन (Revisions): प्रोजेक्ट के दौरान अधिकतम 2 निःशुल्क डिज़ाइन/फ़ीचर संशोधन (Minor Revisions) शामिल हैं; अतिरिक्त नए मॉड्यूल के लिए अलग शुल्क लागू होगा।"),
                    e("p", null, "4. चुनावी व कानूनी जिम्मेदारी (Compliance): Bulk SMS, Voice Call या किसी भी प्रचार सामग्री की विषय-वस्तु (Content) और चुनाव आयोग / TRAI नियमों के अनुपालन की पूर्ण जिम्मेदारी क्लाइंट की होगी।"),
                    e("p", null, "5. गोपनीयता व स्वामित्व (Confidentiality & IP): पूर्ण भुगतान प्राप्त होने के बाद वेबसाइट/सॉफ्टवेयर का उपयोग अधिकार क्लाइंट को हस्तांतरित होगा।")
                ),

                // क्लाइंट डिजिटल साइन फॉर्म
                e("form", { onSubmit: submitContract, className: "grid md:grid-cols-2 gap-4" },
                    e("input", { type: "text", required: true, placeholder: "क्लाइंट का पूरा नाम *", value: contractForm.client_name, onChange: ev => setContractForm({ ...contractForm, client_name: ev.target.value }) }),
                    e("input", { type: "text", placeholder: "कंपनी / स्कूल / क्लीनिक / दल का नाम", value: contractForm.organization, onChange: ev => setContractForm({ ...contractForm, organization: ev.target.value }) }),
                    e("input", { type: "tel", required: true, placeholder: "मोबाइल / WhatsApp नंबर *", value: contractForm.phone, onChange: ev => setContractForm({ ...contractForm, phone: ev.target.value }) }),
                    e("select", { value: contractForm.service_name, onChange: ev => setContractForm({ ...contractForm, service_name: ev.target.value }) },
                        e("option", null, "React + Python Full-Stack Software"),
                        e("option", null, "Bulk Voice Call, SMS & Election Tech"),
                        e("option", null, "Digital Media & Social Branding"),
                        e("option", null, "Website & Cloud Deployment Package")
                    ),
                    e("input", { type: "text", placeholder: "तय कुल राशि (जैसे: ₹15,000 + GST)", value: contractForm.agreed_amount, onChange: ev => setContractForm({ ...contractForm, agreed_amount: ev.target.value }) }),
                    e("input", { type: "text", required: true, placeholder: "डिजिटल हस्ताक्षर (अपना पूरा नाम लिखें) *", value: contractForm.digital_signature, onChange: ev => setContractForm({ ...contractForm, digital_signature: ev.target.value }) }),

                    e("label", { className: "md:col-span-2 flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-200 cursor-pointer" },
                        e("input", {
                            type: "checkbox",
                            checked: contractForm.accepted,
                            onChange: ev => setContractForm({ ...contractForm, accepted: ev.target.checked }),
                            style: { width: "18px", height: "18px" }
                        }),
                        "मैं प्रमाणित करता/करती हूँ कि मैंने SamTech Digital की उपरोक्त सभी शर्तों को पढ़ व समझ लिया है और मैं इनसे पूर्णतः सहमत हूँ।"
                    ),

                    e("button", { type: "submit", className: "md:col-span-2 py-3.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-sm" }, "✍️ डिजिटल कॉन्ट्रैक्ट स्वीकार करें और WhatsApp पर कॉपी भेजें")
                )
            ),


        e("footer", { className: "text-center py-6 border-t border-slate-900 text-xs text-slate-500" }, "© 2026 SamTech Digital | React 18 & Python FastAPI | Founders: Sam & John"),
                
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
        }, "▶️ Live प्रचार वीडियो देखें"),
         // 💬 24x7 FLOATING AI ENQUIRY CHAT WIDGET (BOTTOM-LEFT)
        (() => {
            const [chatOpen, setChatOpen] = React.useState(false);
            const [chatInput, setChatInput] = React.useState("");
            const [chatLogs, setChatLogs] = React.useState([
                { from: "bot", text: "🙏 हर हर महादेव! मैं SamTech Digital सहायक हूँ। आप किस बारे में जानकारी चाहते हैं?\n• 🎓 Python & AI Class (₹999)\n• 🩺 Online Doctor & Video Clinic\n• ⚖️ Legal सलाह\n• 🔮 Astro & Vastu (आचार्य सुमीत मिश्रा जी)\n• 💻 Website / AI बनवाना" }
            ]);

            function getInstantReply(q) {
                const s = q.toLowerCase();
                if (s.includes("python") || s.includes("class") || s.includes("course") || s.includes("999") || s.includes("academy") || s.includes("कोर्स") || s.includes("क्लास")) {
                    return "🎓 *SamTech Digital Academy:*\n• फीस: मात्र ₹999/माह (100% Live Practical Class)\n• सिलेबस: Python, FastAPI, AI Agents व Live Cloud App\n• मुफ़्त 30-मिनट Demo Class के लिए 'Online Academy' टैब खोलें या WhatsApp करें: +91 7619953316";
                }
                if (s.includes("doctor") || s.includes("health") || s.includes("dr") || s.includes("dava") || s.includes("डॉक्टर") || s.includes("दवा") || s.includes("इलाज")) {
                    return "🩺 *SamTech Online Doctor & Video Clinic:*\n• पंजीकृत डॉक्टरों से Live Video Consultation उपलब्ध है।\n• परामर्श के बाद तुरंत Digital Prescription व जांच की PDF/WhatsApp रसीद मिलती है।\n• ऊपर 'Online Doctor' टैब पर क्लिक करें या WhatsApp करें: +91 7619953316";
                }
                if (s.includes("legal") || s.includes("vakil") || s.includes("advocate") || s.includes("kanun") || s.includes("वकील") || s.includes("कानून")) {
                    return "⚖️ *SamTech Legal Consultation Desk:*\n• सिविल, क्रिमिनल, प्रॉपर्टी व पारिवारिक मामलों के लिए Bar Council पंजीकृत अधिवक्ताओं से स्लॉट बुक करें।\n• ऊपर 'Legal सलाह' टैब खोलें या WhatsApp करें: +91 7619953316";
                }
                if (s.includes("astro") || s.includes("vastu") || s.includes("kundli") || s.includes("jyotish") || s.includes("sumeet") || s.includes("ज्योतिष") || s.includes("वास्तु") || s.includes("कुंडली")) {
                    return "🔮 *SamTech Astro & Vastu Desk:*\n• आचार्य पंडित सुमीत मिश्रा जी से कुंडली विश्लेषण, विवाह मिलान, शुभ मुहूर्त व वास्तु परामर्श उपलब्ध है (₹351)।\n• ऊपर 'Astro & Vastu' टैब पर क्लिक करें या WhatsApp करें: +91 7619953316";
                }
                if (s.includes("pay") || s.includes("upi") || s.includes("qr") || s.includes("fee") || s.includes("fees") || s.includes("पेमेंट") || s.includes("फीस")) {
                    return "💳 *Instant Payment (0% Extra Charge):*\n• आप हमारी UPI ID: sudhir.91@superyes या पोर्टल पर दिए QR कोड से सीधे भुगतान कर सकते हैं।\n• भुगतान के बाद UTR नंबर WhatsApp (+91 7619953316) पर भेजें।";
                }
                if (s.includes("website") || s.includes("software") || s.includes("ai") || s.includes("app") || s.includes("वेबसाइट") || s.includes("सॉफ्टवेयर")) {
                    return "💻 *Custom Website, AI Agent & Digital Branding:*\n• हम व्यापारियों, स्कूलों, डॉक्टरों व जनप्रतिनिधियों के लिए 48 घंटे में लाइव वेबसाइट और 24x7 AI सेल्स असिस्टेंट बनाते हैं।\n• सीधे सुधीर कुमार मिश्रा जी (B.Tech) से बात करें: +91 7619953316";
                }
                return "🙏 धन्यवाद! आपके प्रश्न के लिए हमारे संस्थापक सुधीर कुमार मिश्रा जी (+91 7619953316) सीधे आपकी सहायता करेंगे। नीचे 'WhatsApp पर बात करें' बटन दबाएं या ऊपर दिए टैब्स (Academy, Doctor, Legal, Astro) देखें।";
            }

            function handleSend(ev) {
                ev.preventDefault();
                if (!chatInput.trim()) return;
                const userText = chatInput.trim();
                const reply = getInstantReply(userText);
                setChatLogs(prev => [...prev, { from: "user", text: userText }, { from: "bot", text: reply }]);
                setChatInput("");
            }

            return e("div", { style: { position: "fixed", bottom: "20px", left: "20px", zIndex: 9999 } },
                chatOpen && e("div", {
                    style: {
                        width: "320px",
                        maxWidth: "88vw",
                        background: "#0f172a",
                        border: "2px solid #06b6d4",
                        borderRadius: "20px",
                        boxShadow: "0 15px 40px rgba(0,0,0,0.65)",
                        overflow: "hidden",
                        marginBottom: "12px"
                    }
                },
                    e("div", {
                        style: {
                            background: "linear-gradient(90deg, #0284c7, #4f46e5)",
                            color: "#ffffff",
                            padding: "12px 16px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            fontWeight: "800",
                            fontSize: "13px"
                        }
                    },
                        e("span", null, "🤖 SamTech 24x7 Enquiry Desk"),
                        e("button", {
                            type: "button",
                            onClick: () => setChatOpen(false),
                            style: { background: "transparent", border: "none", color: "#fff", fontSize: "16px", cursor: "pointer" }
                        }, "✖")
                    ),
                    e("div", { style: { height: "230px", overflowY: "auto", padding: "12px", display: "flex", flexDirection: "column", gap: "8px" } },
                        chatLogs.map((m, i) => e("div", {
                            key: i,
                            style: {
                                alignSelf: m.from === "user" ? "flex-end" : "flex-start",
                                background: m.from === "user" ? "#2563eb" : "#1e293b",
                                color: "#f8fafc",
                                padding: "8px 12px",
                                borderRadius: "12px",
                                fontSize: "12px",
                                whiteSpace: "pre-line",
                                maxWidth: "88%",
                                lineHeight: "1.45"
                            }
                        }, m.text))
                    ),
                    e("div", { style: { padding: "6px 12px", background: "#020617", borderTop: "1px solid rgba(255,255,255,0.08)", textAlign: "center" } },
                        e("a", {
                            href: "https://" + "api." + "whatsapp.com" + "/send?phone=917619953316&text=" + encodeURIComponent("नमस्ते सुधीर जी, मुझे SamTech Digital के बारे में जानकारी चाहिए।"),
                            target: "_blank",
                            style: { color: "#34d399", fontSize: "11px", fontWeight: "700", textDecoration: "none" }
                        }, "📲 सीधे सुधीर जी से WhatsApp पर बात करें (+91 7619953316)")
                    ),
                    e("form", { onSubmit: handleSend, style: { display: "flex", padding: "8px", gap: "6px", background: "#0f172a", borderTop: "1px solid rgba(255,255,255,0.1)" } },
                        e("input", {
                            value: chatInput,
                            onChange: ev => setChatInput(ev.target.value),
                            placeholder: "अपना प्रश्न लिखें...",
                            style: { flex: 1, padding: "8px 10px", borderRadius: "10px", background: "#1e293b", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", fontSize: "12px" }
                        }),
                        e("button", {
                            type: "submit",
                            style: { background: "#06b6d4", color: "#030712", padding: "8px 12px", borderRadius: "10px", fontWeight: "800", fontSize: "12px", border: "none", cursor: "pointer" }
                        }, "भेजें")
                    )
                ),
                e("button", {
                    type: "button",
                    onClick: () => setChatOpen(!chatOpen),
                    style: {
                        background: "linear-gradient(90deg, #06b6d4, #4f46e5)",
                        color: "#ffffff",
                        padding: "12px 18px",
                        borderRadius: "999px",
                        fontWeight: "800",
                        fontSize: "13px",
                        border: "2px solid rgba(255,255,255,0.25)",
                        boxShadow: "0 10px 25px rgba(6, 182, 212, 0.45)",
                        cursor: "pointer"
                    }
                }, chatOpen ? "✖ बंद करें" : "💬 Enquiry / Help Desk")
            );
        })()

    );
}

ReactDOM.createRoot(document.getElementById("root")).render(e(App));
