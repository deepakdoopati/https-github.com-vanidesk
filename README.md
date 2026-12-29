# VaniDesk — Simple, Free AI Voice Assistant & Calling Hub

**VaniDesk** is a zero-install, zero-cost AI voice assistant & telecalling web application inspired by Outpero — redesigned with a **simpler, calmer, 5-tab UI** that anyone can understand and use in under 3 minutes.

---

## How to Run (Zero Install Needed!)

- **Option 1 (Recommended — persistent microphone permissions):**  
  Double-click **`start.bat`** inside `f:\Antigravity Projects\vanidesk\`. It uses built-in Windows PowerShell to open **`http://localhost:8080/`** automatically (no Node.js, Python, or npm required).
- **Option 2 (Instant open):**  
  Open **`index.html`** directly in Google Chrome or Microsoft Edge.

---

## Why It's Easier Than Outpero

| Outpero Friction | How VaniDesk Simplifies It |
| :--- | :--- |
| Each AI employee locked to 1 channel (`Instant` OR `Bulk` OR `Inbound`) | **Unified Agent:** One agent handles Instant, Bulk, and Inbound together |
| 3-part silent activation gate + 2 speeds of publishing | Single **`Save & Go Live`** button + clear status badge |
| Upfront ₹649/mo number + DigiLocker KYC before testing | **Free instant browser voice test call** right on first open |
| Split `Leads & Results` + `All Conversations` screens | **One WhatsApp-style Inbox** with 1-click actions |
| Micro-charges (₹0.20/chat test, 0.2 credits/script gen) | **₹0 cost:** unlimited script edits, cultural enhance & testing |
| Global DNC missing on Instant calls | **Global DNC enforced across ALL channels** |
| `Caller Memory` & `Auto-Reschedule` OFF by default | **Smart defaults ON out of the box** |
| 108 MCP dev tools mixed with SMB navigation | Hidden inside a clean, optional **Advanced** drawer in Settings |

---

## Admin & Client User Access (Ready to Demo!)

- **Platform Admin:** `admin@vanidesk.local` / `Admin@123`
  - Manage client accounts, approve pending signups, pause/reactivate, add ₹500 credits, create new client accounts, view Activity Log, customize platform branding & WhatsApp sales number, and click **Open Workspace** to jump into any client's isolated account.
- **Telugu Client (`SriSai Homes`):** `srisai@vanidesk.local` / `Client@123`
- **Hindi Client (`GreenNest Homes`):** `greennest@vanidesk.local` / `Client@123`
- **Pending Trial Client (`CarePlus Family Clinic`):** `careplus@vanidesk.local` / `Client@123` (demonstrates the approval gate + 1-click WhatsApp Admin contact!)
- **Self-Serve Signup:** Clients can register their own isolated workspace directly from the Sign In screen.

> **Important Security Note for Real Paying Clients:** This zero-install build stores accounts and data locally in your browser (`localStorage`), which is ideal for live client demos, pitching, and single-device prototypes. Before launching publicly on the internet with real paying clients, connect **Supabase Auth + Postgres Row-Level Security** (free tier) + **Razorpay** so passwords, wallets, and client data are securely isolated on a server.

---

## 100% Free Resources Used

### Built-In (Zero API Keys Required)
- **Voice Listening (STT):** Browser **Web Speech API** (`en-IN`, `hi-IN`, `te-IN`, `ta-IN`, `kn-IN`, `ml-IN`, `mr-IN`) — best in Chrome/Edge
- **Voice Speaking (TTS):** Browser **Web Speech Synthesis** with voice picker, speed control & preview
- **Barge-In Interruption:** Stop speaking instantly when the caller interrupts
- **Background Sound Synthesizer:** Built-in **Web Audio API** (Quiet, Soft Office, Call Center, Cafe) — no external MP3 files
- **Local Audio Recording:** Optional browser `MediaRecorder` playback inside Inbox
- **Smart Local AI Brain:** Script stages, FAQ/Fact lookup, cultural greeting enhancer, DND opt-out detection, structured field capture (budget, slot, BHK, callback), auto-summary, and unknown-question FAQ suggestions
- **WhatsApp Follow-ups:** Free click-to-chat **`wa.me`** links with auto-filled templates
- **Calendar Booking:** Free **Google Calendar** quick-add link + universal **`.ics`** download
- **Local Storage:** All agents, leads, campaigns, notes, and DNC list stay privately on your device

### Optional Free-Tier Upgrades (in `Settings → Advanced`)
- **Google Gemini API** (free tier via Google AI Studio)
- **Groq API** (ultra-fast free tier Llama models)
- **OpenRouter** (`:free` models)
- **Local Ollama** (100% free & private on your computer)
- **Webhooks** (connect free tiers of Make, Zapier, n8n, Pabbly, or Google Apps Script)

---

## Moving to Real Indian Phone Calls (Later)
Browser voice calling is completely free for demos, training, inbound web widgets, and assisted workflows. When you later decide to connect real outbound `+91` PSTN phone calls:
- Follow **TRAI TCCCPR** rules: **140-series** for promotional/sales calls (with DND scrubbing) and **160-series** (`1600` BFSI/Gov, `1601` non-BFSI) for service/transactional calls.
- Recommended India-compliant telephony providers: **Vobiz**, **Exotel**, or **Plivo India**.
- Recommended orchestration layer: **LiveKit Agents** or **Pipecat** hosted in AWS Mumbai (`ap-south-1`) paired with **Sarvam AI** or **Cartesia** voices.
