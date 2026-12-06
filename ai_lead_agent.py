import os
from pydantic import BaseModel

try:
    from pydantic_ai import Agent
except ImportError:
    Agent = None


class LeadAnalysis(BaseModel):
    category: str
    urgency_score: int
    whatsapp_reply: str


async def analyze_lead_smart(client_message: str) -> LeadAnalysis:
    """Runs Pydantic AI Agent if GEMINI_API_KEY is set, otherwise uses deterministic fallback."""
    if os.getenv("GEMINI_API_KEY") and Agent is not None:
        lead_agent = Agent(
            "google-gla:gemini-2.5-flash",
            output_type=LeadAnalysis,
            system_prompt=(
                "You are a senior sales & tech assistant for SamTech Digital. "
                "Use tools to check active courses and services before replying in polite Hindi."
            ),
        )

        @lead_agent.tool_plain
        def get_samtech_catalog() -> str:
            """Fetch current SamTech Digital services, pricing, and live Python class details."""
            return (
                "1. Live Python & AI Coding Class: ₹999/month (Free 30-min Demo today). "
                "2. Full-Stack Web & Custom Software (React + FastAPI): Starting ₹8,000. "
                "3. Bulk Voice Call, Election Tech & Digital Branding: Custom packages."
            )

        result = await lead_agent.run(client_message)
        return result.output

    msg_lower = client_message.lower()
    if any(k in msg_lower for k in ["python", "class", "course", "coding", "student"]):
        return LeadAnalysis(
            category="Live Python & AI Coding Class",
            urgency_score=9,
            whatsapp_reply="नमस्ते! SamTech Digital की Live Python & AI Class (₹999/माह) में आपका स्वागत है। आज की 30-मिनट मुफ़्त डेमो क्लास के लिए संपर्क करें: +91 7619953316",
        )
    if any(k in msg_lower for k in ["election", "chunav", "voice", "sms", "poster"]):
        return LeadAnalysis(
            category="Election Tech & Bulk Voice/SMS",
            urgency_score=9,
            whatsapp_reply="नमस्ते! चुनावी प्रचार, Bulk Voice Call और HD पोस्टर पैकेज के लिए SamTech Digital से जुड़ें: +91 7619953316",
        )
    return LeadAnalysis(
        category="Custom Full-Stack Software & Web App",
        urgency_score=8,
        whatsapp_reply="नमस्ते! SamTech Digital में आपका स्वागत है। आपकी वेबसाइट/सॉफ्टवेयर आवश्यकता के लिए हमारी टीम शीघ्र संपर्क करेगी: +91 7619953316",
    )


if __name__ == "__main__":
    import asyncio

    out = asyncio.run(analyze_lead_smart("Mujhe Python coding class join karni hai"))
    print(out.model_dump_json(indent=2))
