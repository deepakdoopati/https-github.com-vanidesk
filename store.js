/* ============================================================
   VaniDesk — Multi-Tenant Store, Roles, Plans & Persistence
   Supports Admin + Isolated Client User Workspaces
   (Client-side localStorage for zero-install demos; ready for Supabase RLS)
   ============================================================ */
(function (global) {
  const VD = (global.VD = global.VD || {});
  const STORAGE_KEY = "vanidesk_state_v2";

  VD.LANGUAGES = [
    { code: "en-IN", short: "English", native: "English (India)", greeting: "Hello! Good day", backchannels: ["Sure", "Got it", "Makes sense", "Okay"] },
    { code: "hi-IN", short: "Hindi", native: "हिन्दी (Hinglish)", greeting: "Namaste ji!", backchannels: ["Haan ji", "Achha ji", "Bilkul ji", "Theek hai ji"] },
    { code: "te-IN", short: "Telugu", native: "తెలుగు (Tenglish)", greeting: "Namaskaram andi!", backchannels: ["Avunu andi", "Sare andi", "Artham ayindi", "Chala manchidi"] },
    { code: "ta-IN", short: "Tamil", native: "தமிழ் (Tanglish)", greeting: "Vanakkam!", backchannels: ["Sari", "Puriyudhu", "Romba nalladhu", "Aamaam"] },
    { code: "kn-IN", short: "Kannada", native: "ಕನ್ನಡ (Kanglish)", greeting: "Namaskara!", backchannels: ["Haudu", "Sari", "Artha aythu", "Tumbaa chennagide"] },
    { code: "ml-IN", short: "Malayalam", native: "മലയാളം (Manglish)", greeting: "Namaskaram!", backchannels: ["Athe", "Sheri", "Manasilayi", "Nallathaanu"] },
    { code: "mr-IN", short: "Marathi", native: "मराठी", greeting: "Namaskar!", backchannels: ["Ho ji", "Barobar", "Samajla", "Chhan"] }
  ];

  VD.AMBIENT_MODES = [
    { id: "quiet", label: "Quiet Room", desc: "Crystal clear silence" },
    { id: "office", label: "Soft Office", desc: "Subtle calm workspace hum" },
    { id: "call_center", label: "Call Center", desc: "Gentle warm room tone" },
    { id: "cafe", label: "Cafe / Lobby", desc: "Airy background murmur" }
  ];

  VD.PLANS = [
    { id: "trial", name: "Free Trial", priceMonthly: 0, ratePerMin: 5, includedCredits: 250, maxAgents: 2 },
    { id: "starter", name: "Starter", priceMonthly: 999, ratePerMin: 4.5, includedCredits: 1000, maxAgents: 5 },
    { id: "growth", name: "Growth", priceMonthly: 2499, ratePerMin: 4.0, includedCredits: 3000, maxAgents: 20 }
  ];

  VD.TEMPLATES = [
    {
      id: "telugu_property",
      icon: "🏡",
      name: "Telugu Property / General Enquiry (తెలుగు)",
      personaName: "Lakshmi",
      businessName: "SriSai Homes",
      language: "te-IN",
      goal: "Speak warmly in simple Telugu/Tenglish, understand customer requirement & budget, and book a quick site visit or callback.",
      greeting: "నమస్కారం అండి! నేను లక్ష్మి మాట్లాడుతున్నాను SriSai Homes నుండి. మీ ఎంక్వైరీ గురించి ఒక నిమిషం మాట్లాడవచ్చా అండి?",
      questions: [
        "మీరు 2BHK చూస్తున్నారా, 3BHK, లేక ప్లాట్ ఆ అండి?",
        "మీ బడ్జెట్ ఎంత వరకు అనుకుంటున్నారు?",
        "ఈ శనివారం లేదా ఆదివారం ఉదయం సైట్ విజిట్‌కు రాగలరా అండి?"
      ],
      faqs: [
        { q: "price / cost / budget / rate / dhara / ధర / రేట్ / ఎంత", a: "2BHK ₹62 లక్షల నుండి మరియు 3BHK ₹85 లక్షల నుండి ప్రారంభమవుతాయి అండి. బ్యాంక్ లోన్ సౌకర్యం కూడా ఉంది." },
        { q: "location / where / area / ekkada / ఎక్కడ / ఏరియా", a: "మా ప్రాజెక్ట్ మెయిన్ రోడ్ దగ్గర ఉంది, మెట్రో స్టేషన్‌కు 10 నిమిషాల దూరంలో ఉంటుంది అండి." },
        { q: "timing / open / hours / ఎప్పుడు / టైమింగ్", a: "ప్రతిరోజూ ఉదయం 9 నుండి రాత్రి 8 వరకు ఓపెన్ ఉంటుంది అండి." }
      ],
      whatsappTemplate: "నమస్కారం {{name}} గారు! {{business}} నుండి {{agent}} మాట్లాడిన వివరాలు & లోకేషన్ పిన్ ఇక్కడ పంపిస్తున్నాము. ఏమైనా సందేహాలు ఉంటే ఇక్కడ రిప్లై చేయండి!",
      suggestedTone: "Warm, respectful Telugu/Tenglish"
    },
    {
      id: "real_estate",
      icon: "🏠",
      name: "Property Site Visit",
      personaName: "Meera",
      businessName: "GreenNest Homes",
      language: "en-IN",
      goal: "Qualify new property enquiries, ask preferred BHK/budget/location, and book a free weekend site visit.",
      greeting: "Hello! This is Meera calling from GreenNest Homes regarding your recent property enquiry. Is this a good time for a quick minute?",
      questions: [
        "Are you looking for a 2BHK, 3BHK, or a residential plot?",
        "Do you have an approximate budget range in mind?",
        "When would be convenient for a quick site visit — this Saturday or Sunday morning?"
      ],
      faqs: [
        { q: "price / cost / budget", a: "Our 2BHK apartments start from ₹68 Lakhs and 3BHK from ₹92 Lakhs, with easy bank loan support available." },
        { q: "location / where / area", a: "We are located near the main IT corridor highway, about 10 minutes from the metro station." },
        { q: "possession / ready / handover", a: "Phase 1 is ready-to-move and Phase 2 handover is scheduled within 12 months." }
      ],
      whatsappTemplate: "Hi {{name}}, thanks for speaking with {{agent}} from {{business}}! Here are the project brochure & Google Maps pin for your site visit. Reply here if you'd like to adjust your slot.",
      suggestedTone: "Warm, polite, concise"
    },
    {
      id: "clinic",
      icon: "🏥",
      name: "Clinic Appointment Reminder",
      personaName: "Ananya",
      businessName: "CarePlus Family Clinic",
      language: "en-IN",
      goal: "Remind patients of upcoming checkups, confirm attendance, or help reschedule smoothly.",
      greeting: "Hello! I'm Ananya calling from CarePlus Family Clinic to quickly confirm your upcoming consultation. Am I speaking at a good time?",
      questions: [
        "Would you like to confirm your appointment slot, or would you prefer to reschedule?",
        "Which day and morning or evening slot works best for you?"
      ],
      faqs: [
        { q: "fee / charge / consultation", a: "A standard doctor consultation is ₹500, and follow-ups within 7 days are free." },
        { q: "timing / open / hours", a: "The clinic is open Monday to Saturday from 9 AM to 8 PM, and Sunday mornings from 10 AM to 1 PM." }
      ],
      whatsappTemplate: "Hi {{name}}, this is {{business}}. Your appointment details are confirmed! Call us anytime if you need to reschedule.",
      suggestedTone: "Calm, caring, clear"
    },
    {
      id: "education",
      icon: "🎓",
      name: "Course Enquiry & Demo",
      personaName: "Rohan",
      businessName: "SkillBridge Academy",
      language: "hi-IN",
      goal: "Call students or parents who filled out an admission/demo form and book a free demo class.",
      greeting: "Namaste ji! Main Rohan bol raha hoon SkillBridge Academy se aapki course enquiry ke baare mein. Kya 1 minute baat ho sakti hai?",
      questions: [
        "Aap student hain ya parent — aur kis course mein interest hai?",
        "Kya main aapki free demo class is week schedule kar doon?"
      ],
      faqs: [
        { q: "fee / fees / emi / discount", a: "Course fees start from ₹4,999 with zero-cost monthly EMI options available." },
        { q: "online / offline / mode", a: "We offer both live online classes and offline classroom batches with full recordings." }
      ],
      whatsappTemplate: "Hi {{name}}, thanks for talking to {{agent}} at {{business}}! Here is your free demo class link and course syllabus brochure.",
      suggestedTone: "Friendly, encouraging, respectful"
    },
    {
      id: "reminder",
      icon: "💳",
      name: "Friendly Payment / Renewal Reminder",
      personaName: "Kavya",
      businessName: "BrightFix Services",
      language: "en-IN",
      goal: "Politely remind customers of upcoming renewal or invoice due dates and share a payment link over WhatsApp.",
      greeting: "Hello! This is Kavya from BrightFix Services with a quick courtesy reminder about your upcoming renewal. Do you have 30 seconds?",
      questions: [
        "Would you like me to send the instant UPI / renewal link on WhatsApp right now?",
        "When do you expect to complete it so I can update our records?"
      ],
      faqs: [
        { q: "amount / how much / bill", a: "I'll send the exact itemized invoice link to your WhatsApp so you can verify everything before paying." },
        { q: "already paid / done", a: "Thank you so much! I'll mark it for immediate verification and send you a confirmation." }
      ],
      whatsappTemplate: "Hi {{name}}, here is your quick renewal invoice & UPI link from {{business}}. Please ignore if already paid!",
      suggestedTone: "Polite, zero-pressure"
    },
    {
      id: "auto",
      icon: "🚗",
      name: "Test Drive Booking",
      personaName: "Vikram",
      businessName: "CityDrive Motors",
      language: "en-IN",
      goal: "Follow up on new car or EV enquiries and book a doorstep or showroom test drive.",
      greeting: "Hello! I'm Vikram calling from CityDrive Motors about your recent test drive enquiry. Is now a good time to talk?",
      questions: [
        "Which model or fuel type (EV, Petrol, Hybrid) are you most interested in?",
        "Would you prefer a doorstep test drive or visiting our showroom?"
      ],
      faqs: [
        { q: "price / on-road / emi", a: "On-road pricing starts around ₹8.5 Lakhs with exchange bonuses and low-interest EMI options." }
      ],
      whatsappTemplate: "Hi {{name}}, thanks for speaking with {{agent}} at {{business}}! Reply here to confirm your test drive slot.",
      suggestedTone: "Energetic, helpful"
    }
  ];

  function uid(prefix) {
    return (prefix || "id") + "_" + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  }

  function isoMinutesAgo(mins) {
    return new Date(Date.now() - mins * 60000).toISOString();
  }

  // Deterministic lightweight hash fallback (real SHA-256 is also computed asynchronously in auth.js)
  function quickHash(str) {
    const s = "vd_salt_2026::" + String(str || "");
    let h1 = 0xdeadbeef ^ s.length;
    let h2 = 0x41c6ce57 ^ s.length;
    for (let i = 0; i < s.length; i++) {
      const ch = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return "qh_" + (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
  }

  function createDefaultState() {
    const adminId = "usr_admin";
    const tSriSai = "tn_srisai";
    const tGreenNest = "tn_greennest";
    const tCarePlus = "tn_careplus";

    return {
      session: {
        userId: null,         // Logged-out by default so login/signup screen greets clearly!
        activeTenantId: null, // For Admin impersonation ("Open as Client")
        impersonating: false
      },
      platform: {
        brandName: "VaniDesk",
        supportPhone: "+919000000000",
        supportEmail: "support@vanidesk.local",
        googleClientId: "", // Paste your free Google Cloud OAuth Client ID (xxx.apps.googleusercontent.com)
        allowSelfSignup: true,
        autoApproveTrial: true,
        defaultTrialCredits: 250,
        ratePerMin: 5
      },
      tenants: [
        {
          id: tSriSai,
          businessName: "SriSai Homes",
          ownerName: "Srinivas Rao",
          phone: "+919848011122",
          email: "srisai@vanidesk.local",
          plan: "growth",
          status: "active", // active | pending | suspended
          credits: 2640,
          totalCalls: 42,
          totalMinutes: 72,
          preferredLanguage: "te-IN",
          createdAt: isoMinutesAgo(1440 * 12)
        },
        {
          id: tGreenNest,
          businessName: "GreenNest Homes",
          ownerName: "Vikas Sharma",
          phone: "+919876500112",
          email: "greennest@vanidesk.local",
          plan: "starter",
          status: "active",
          credits: 780,
          totalCalls: 19,
          totalMinutes: 44,
          preferredLanguage: "hi-IN",
          createdAt: isoMinutesAgo(1440 * 6)
        },
        {
          id: tCarePlus,
          businessName: "CarePlus Family Clinic",
          ownerName: "Dr. Sneha Reddy",
          phone: "+919811220033",
          email: "careplus@vanidesk.local",
          plan: "trial",
          status: "pending", // Ready for Admin to test Approve in 1 click!
          credits: 250,
          totalCalls: 3,
          totalMinutes: 5,
          preferredLanguage: "en-IN",
          createdAt: isoMinutesAgo(95)
        }
      ],
      users: [
        {
          id: adminId,
          role: "admin",
          name: "Platform Admin",
          email: "admin@vanidesk.local",
          phone: "+919000000000",
          tenantId: null,
          passwordHash: quickHash("Admin@123"),
          status: "active",
          createdAt: isoMinutesAgo(1440 * 30)
        },
        {
          id: "usr_srisai",
          role: "user",
          name: "Srinivas Rao",
          email: "srisai@vanidesk.local",
          phone: "+919848011122",
          tenantId: tSriSai,
          passwordHash: quickHash("Client@123"),
          status: "active",
          createdAt: isoMinutesAgo(1440 * 12)
        },
        {
          id: "usr_greennest",
          role: "user",
          name: "Vikas Sharma",
          email: "greennest@vanidesk.local",
          phone: "+919876500112",
          tenantId: tGreenNest,
          passwordHash: quickHash("Client@123"),
          status: "active",
          createdAt: isoMinutesAgo(1440 * 6)
        },
        {
          id: "usr_careplus",
          role: "user",
          name: "Dr. Sneha Reddy",
          email: "careplus@vanidesk.local",
          phone: "+919811220033",
          tenantId: tCarePlus,
          passwordHash: quickHash("Client@123"),
          status: "pending",
          createdAt: isoMinutesAgo(95)
        }
      ],
      ui: {
        tab: "home",
        uiLang: "en",
        theme: "light",
        largeText: false,
        searchQuery: "",
        inboxFilter: "all",
        selectedLeadId: null,
        mobileInboxView: "list",
        adminSubTab: "clients" // clients | audit | settings
      },
      settings: {
        callerMemory: true,
        autoReschedule: true,
        globalDncEnabled: true,
        callingWindowStart: "09:00",
        callingWindowEnd: "21:00",
        defaultCountryCode: "+91",
        maxCallsPerDayPerPerson: 3,
        aiProvider: "builtin",
        aiApiKey: "",
        aiModel: "",
        ollamaEndpoint: "http://localhost:11434",
        webhookUrl: "",
        webhookSecret: "",
        recordMicAudio: false,
        businessName: "SriSai Homes"
      },
      agents: [
        {
          id: "ag_lakshmi_te",
          tenantId: tSriSai,
          icon: "🏡",
          name: "Lakshmi",
          role: "తెలుగు ఎంక్వైరీ అసిస్టెంట్",
          businessName: "SriSai Homes",
          language: "te-IN",
          voiceName: "",
          voiceRate: 0.98,
          voicePitch: 1.02,
          ambient: "call_center",
          ambientVolume: 0.12,
          status: "live",
          channels: { instant: true, bulk: true, inbound: true },
          strictness: 3,
          goal: "Speak warmly in simple Telugu/Tenglish, understand requirement & budget, and book a quick callback or site visit.",
          greeting: "నమస్కారం అండి! నేను లక్ష్మి మాట్లాడుతున్నాను SriSai Homes నుండి. మీ ఎంక్వైరీ గురించి ఒక నిమిషం మాట్లాడవచ్చా అండి?",
          questions: [
            "మీరు 2BHK చూస్తున్నారా, 3BHK, లేక ప్లాట్ ఆ అండి?",
            "మీ బడ్జెట్ ఎంత వరకు అనుకుంటున్నారు?",
            "ఈ శనివారం లేదా ఆదివారం ఉదయం సైట్ విజిట్‌కు రాగలరా అండి?"
          ],
          facts: [
            "2BHK ₹62 లక్షల నుండి మరియు 3BHK ₹85 లక్షల నుండి ప్రారంభం.",
            "మెయిన్ రోడ్ దగ్గర, మెట్రో స్టేషన్‌కు 10 నిమిషాల దూరం."
          ],
          faqs: [
            { q: "price / cost / budget / rate / dhara / ధర / రేట్ / ఎంత", a: "2BHK ₹62 లక్షల నుండి మరియు 3BHK ₹85 లక్షల నుండి ప్రారంభమవుతాయి అండి. బ్యాంక్ లోన్ సౌకర్యం కూడా ఉంది." },
            { q: "location / where / area / ekkada / ఎక్కడ / ఏరియా", a: "మా ప్రాజెక్ట్ మెయిన్ రోడ్ దగ్గర ఉంది, మెట్రో స్టేషన్‌కు 10 నిమిషాల దూరంలో ఉంటుంది అండి." }
          ],
          whatsappTemplate: "నమస్కారం {{name}} గారు! {{business}} నుండి {{agent}} మాట్లాడిన వివరాలు & లోకేషన్ పిన్ ఇక్కడ పంపిస్తున్నాము.",
          suggestions: [],
          updatedAt: isoMinutesAgo(15)
        },
        {
          id: "ag_meera_realty",
          tenantId: tGreenNest,
          icon: "🏠",
          name: "Meera",
          role: "Property Site Visit Assistant",
          businessName: "GreenNest Homes",
          language: "hi-IN",
          voiceName: "",
          voiceRate: 1.0,
          voicePitch: 1.0,
          ambient: "call_center",
          ambientVolume: 0.14,
          status: "live",
          channels: { instant: true, bulk: true, inbound: true },
          strictness: 3,
          goal: "Qualify new property enquiries, capture BHK, budget & area preference, and book a free weekend site visit.",
          greeting: "Namaste ji! Main Meera bol rahi hoon GreenNest Homes se. Aapne property ke baare mein enquiry ki thi — kya 1 minute baat ho sakti hai?",
          questions: [
            "Aap 2BHK dekh rahe hain, 3BHK, ya residential plot?",
            "Aapka approximate budget kitna hai?",
            "Kya hum is Saturday ya Sunday morning site visit rakh sakte hain?"
          ],
          facts: [
            "2BHK apartments start from ₹68 Lakhs; 3BHK from ₹92 Lakhs.",
            "Location: Near Main IT Highway, 10 minutes from Metro Station."
          ],
          faqs: [
            { q: "price / cost / budget / rate", a: "Hamare 2BHK ₹68 Lakhs se aur 3BHK ₹92 Lakhs se start hote hain, bank loan option ke saath." },
            { q: "location / where / area", a: "Project Main IT Highway ke paas hai, Metro Station se sirf 10 minute door." }
          ],
          whatsappTemplate: "Namaste {{name}} ji! {{business}} se {{agent}} ki taraf se project brochure aur site visit location pin yahan hai.",
          suggestions: [],
          updatedAt: isoMinutesAgo(90)
        },
        {
          id: "ag_ananya_clinic",
          tenantId: tCarePlus,
          icon: "🏥",
          name: "Ananya",
          role: "Clinic Appointment Assistant",
          businessName: "CarePlus Family Clinic",
          language: "en-IN",
          voiceName: "",
          voiceRate: 0.98,
          voicePitch: 1.04,
          ambient: "quiet",
          ambientVolume: 0.08,
          status: "test",
          channels: { instant: true, bulk: true, inbound: true },
          strictness: 2,
          goal: "Confirm upcoming doctor visits, answer clinic fee/timing questions, and help reschedule smoothly.",
          greeting: "Hello! This is Ananya calling from CarePlus Family Clinic regarding your upcoming appointment. Is this a good time?",
          questions: [
            "Would you like to confirm your scheduled appointment or reschedule to another day?",
            "Morning or evening — which timing suits you best?"
          ],
          facts: [
            "Standard consultation fee is ₹500 (free follow-up within 7 days).",
            "Open Mon–Sat 9 AM to 8 PM; Sun 10 AM to 1 PM."
          ],
          faqs: [
            { q: "fee / charge / cost", a: "A standard consultation is ₹500, and follow-ups within 7 days are free." },
            { q: "timing / hours / open", a: "We are open Monday to Saturday, 9 AM to 8 PM, and Sunday morning 10 AM to 1 PM." }
          ],
          whatsappTemplate: "Hi {{name}}, your appointment update from {{business}} is confirmed. Reply here anytime to reschedule!",
          suggestions: [],
          updatedAt: isoMinutesAgo(240)
        }
      ],
      campaigns: [
        {
          id: "cmp_srisai_telugu",
          tenantId: tSriSai,
          name: "Hyderabad 2BHK Telugu Leads",
          agentId: "ag_lakshmi_te",
          mode: "bulk",
          status: "active",
          total: 2,
          called: 1,
          connected: 1,
          booked: 0,
          createdAt: isoMinutesAgo(120)
        },
        {
          id: "cmp_weekend_revival",
          tenantId: tGreenNest,
          name: "Weekend Site Visit Follow-up",
          agentId: "ag_meera_realty",
          mode: "bulk",
          status: "active",
          total: 3,
          called: 2,
          connected: 2,
          booked: 1,
          createdAt: isoMinutesAgo(180)
        }
      ],
      leads: [
        {
          id: "ld_ramesh_te",
          tenantId: tSriSai,
          name: "Ramesh Goud",
          phone: "+919848012345",
          source: "Telugu Lead Ad (Instant)",
          channel: "instant",
          agentId: "ag_lakshmi_te",
          agentName: "Lakshmi",
          language: "te-IN",
          outcome: "hot",
          summary: "తెలుగులో మాట్లాడారు — 2BHK ధర & మెట్రో లోకేషన్ అడిగారు. WhatsApp లో బ్రోచర్ పంపమని కోరారు.",
          extracted: { "Requirement": "2BHK Apartment", "Language": "తెలుగు", "Follow-up": "Send on WhatsApp" },
          durationSec: 68,
          audioUrl: null,
          isSample: true,
          updatedAt: isoMinutesAgo(8),
          notes: "Call Saturday morning to confirm site visit.",
          transcript: [
            { role: "ai", text: "నమస్కారం అండి! నేను లక్ష్మి మాట్లాడుతున్నాను SriSai Homes నుండి. మీ ఎంక్వైరీ గురించి ఒక నిమిషం మాట్లాడవచ్చా అండి?", time: "11:12" },
            { role: "user", text: "అవును అండి చెప్పండి, 2BHK ధర ఎంత? ఎక్కడ ఉంది?", time: "11:12" },
            { role: "ai", text: "అవును అండి! 2BHK ₹62 లక్షల నుండి ప్రారంభమవుతాయి అండి. మెట్రో స్టేషన్‌కు 10 నిమిషాల దూరంలో ఉంటుంది. వివరాలు WhatsApp లో పంపాలా అండి?", time: "11:13" },
            { role: "user", text: "సరే అండి, WhatsApp లో పంపండి.", time: "11:13" }
          ]
        },
        {
          id: "ld_padma_te",
          tenantId: tSriSai,
          name: "Padmavathi K",
          phone: "+919849054321",
          source: "Hyderabad 2BHK Telugu Leads",
          channel: "bulk",
          agentId: "ag_lakshmi_te",
          agentName: "Lakshmi",
          language: "te-IN",
          outcome: "pending",
          summary: "కాల్ చేయడానికి సిద్ధంగా ఉంది (Waiting in queue).",
          extracted: {},
          durationSec: 0,
          audioUrl: null,
          isSample: true,
          updatedAt: isoMinutesAgo(55),
          notes: "",
          transcript: []
        },
        {
          id: "ld_aman",
          tenantId: tGreenNest,
          name: "Aman Verma",
          phone: "+919876543210",
          source: "Meta Lead Ad (Instant)",
          channel: "instant",
          agentId: "ag_meera_realty",
          agentName: "Meera",
          language: "hi-IN",
          outcome: "booked",
          summary: "Interested in a 2BHK near IT Highway around ₹85L–₹90L. Confirmed site visit for Saturday 11:00 AM.",
          extracted: { "Requirement": "2BHK Apartment", "Budget": "₹85L – ₹90L", "Visit Slot": "Saturday, 11:00 AM" },
          durationSec: 112,
          audioUrl: null,
          isSample: true,
          updatedAt: isoMinutesAgo(18),
          notes: "Send Google Maps pin before Saturday.",
          transcript: [
            { role: "ai", text: "Namaste ji! Main Meera bol rahi hoon GreenNest Homes se. Kya 1 minute baat ho sakti hai?", time: "10:42" },
            { role: "user", text: "Haan ji boliye, 2BHK dekh raha hoon, budget 85 se 90 lakh.", time: "10:42" },
            { role: "ai", text: "Bahut achha ji! Kya Saturday morning 11 baje site visit ke liye free hain?", time: "10:43" },
            { role: "user", text: "Haan Saturday 11 AM theek rahega. Location WhatsApp kar dijiye.", time: "10:43" }
          ]
        },
        {
          id: "ld_karthik",
          tenantId: tGreenNest,
          name: "Karthik Nair",
          phone: "+919900112255",
          source: "CSV Campaign",
          channel: "bulk",
          agentId: "ag_meera_realty",
          agentName: "Meera",
          language: "en-IN",
          outcome: "followup",
          summary: "Currently in a meeting. Asked to call back tomorrow evening around 6 PM.",
          extracted: { "Callback": "Tomorrow, 6:00 PM" },
          durationSec: 28,
          audioUrl: null,
          isSample: true,
          updatedAt: isoMinutesAgo(140),
          notes: "Auto-reschedule active.",
          transcript: [
            { role: "ai", text: "Hello! This is Meera calling from GreenNest Homes. Is this a good time?", time: "08:30" },
            { role: "user", text: "In a meeting, please call tomorrow evening around 6 PM.", time: "08:30" }
          ]
        },
        {
          id: "ld_suresh",
          tenantId: tGreenNest,
          name: "Suresh Rao",
          phone: "+919123456789",
          source: "CSV Campaign",
          channel: "bulk",
          agentId: "ag_meera_realty",
          agentName: "Meera",
          language: "en-IN",
          outcome: "pending",
          summary: "Waiting in campaign queue — ready to call.",
          extracted: {},
          durationSec: 0,
          audioUrl: null,
          isSample: true,
          updatedAt: isoMinutesAgo(180),
          notes: "",
          transcript: []
        },
        {
          id: "ld_priya",
          tenantId: tCarePlus,
          name: "Priya Reddy",
          phone: "+919811223344",
          source: "Website Form (Instant)",
          channel: "instant",
          agentId: "ag_ananya_clinic",
          agentName: "Ananya",
          language: "en-IN",
          outcome: "hot",
          summary: "Asked about Sunday morning clinic timings and consultation fee; requested WhatsApp location.",
          extracted: { "Preferred Time": "Evening slot", "Interest": "General Checkup" },
          durationSec: 74,
          audioUrl: null,
          isSample: true,
          updatedAt: isoMinutesAgo(64),
          notes: "",
          transcript: [
            { role: "ai", text: "Hello! This is Ananya calling from CarePlus Family Clinic regarding your enquiry.", time: "09:55" },
            { role: "user", text: "Are you open on Sundays and what is the fee?", time: "09:55" },
            { role: "ai", text: "Open Sunday mornings 10 AM to 1 PM; standard consultation is ₹500 with free 7-day follow-up.", time: "09:56" }
          ]
        }
      ],
      dncList: [
        { tenantId: tSriSai, phone: "+919000000001", reason: "Requested opt-out", addedAt: isoMinutesAgo(1440) },
        { tenantId: tGreenNest, phone: "+919000000002", reason: "Requested opt-out", addedAt: isoMinutesAgo(720) }
      ],
      auditLogs: [
        { id: "log_1", actor: "System", action: "Platform initialized with Admin + 3 Client demo workspaces", at: isoMinutesAgo(300) },
        { id: "log_2", actor: "Dr. Sneha Reddy", action: "New client signup pending approval: CarePlus Family Clinic", at: isoMinutesAgo(95) },
        { id: "log_3", actor: "Lakshmi (AI)", action: "Completed Telugu call with Ramesh Goud (Hot lead)", at: isoMinutesAgo(8) }
      ],
      webhookLogs: []
    };
  }

  let listeners = [];

  function loadState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      return {
        ...base,
        ...parsed,
        session: { ...base.session, ...(parsed.session || {}) },
        platform: { ...base.platform, ...(parsed.platform || {}) },
        ui: { ...base.ui, ...(parsed.ui || {}) },
        settings: { ...base.settings, ...(parsed.settings || {}) }
      };
    } catch (err) {
      console.warn("Could not load saved state, resetting:", err);
      return createDefaultState();
    }
  }

  VD.state = loadState();
  VD.uid = uid;
  VD.quickHash = quickHash;

  VD.save = function () {
    try {
      const clone = JSON.parse(JSON.stringify(VD.state, (k, v) => {
        if (k === "audioUrl" && typeof v === "string" && v.startsWith("blob:")) return null;
        return v;
      }));
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(clone));
    } catch (err) {
      console.warn("LocalStorage save warning:", err);
    }
    listeners.forEach((fn) => fn(VD.state));
  };

  VD.subscribe = function (fn) {
    listeners.push(fn);
    return () => { listeners = listeners.filter((l) => l !== fn); };
  };

  VD.logAudit = function (actor, action) {
    VD.state.auditLogs.unshift({
      id: uid("log"),
      actor: actor || (VD.getCurrentUser() && VD.getCurrentUser().name) || "System",
      action,
      at: new Date().toISOString()
    });
    VD.state.auditLogs = VD.state.auditLogs.slice(0, 60);
  };

  /* ---------- Multi-Tenant & Role Helpers ---------- */
  VD.getCurrentUser = function () {
    const id = VD.state.session && VD.state.session.userId;
    if (!id) return null;
    return VD.state.users.find((u) => u.id === id) || null;
  };

  VD.isAdmin = function () {
    const u = VD.getCurrentUser();
    return Boolean(u && u.role === "admin");
  };

  VD.getActiveTenantId = function () {
    const u = VD.getCurrentUser();
    if (!u) return null;
    if (u.role === "admin") {
      return VD.state.session.activeTenantId || (VD.state.tenants[0] && VD.state.tenants[0].id) || null;
    }
    return u.tenantId;
  };

  VD.getActiveTenant = function () {
    const tid = VD.getActiveTenantId();
    return VD.state.tenants.find((t) => t.id === tid) || null;
  };

  VD.getPlan = function (planId) {
    return VD.PLANS.find((p) => p.id === planId) || VD.PLANS[0];
  };

  // STRICT tenant-scoped selectors — Client A NEVER sees Client B's records!
  VD.currentAgents = function () {
    const tid = VD.getActiveTenantId();
    if (!tid) return [];
    return VD.state.agents.filter((a) => a.tenantId === tid);
  };

  VD.currentLeads = function () {
    const tid = VD.getActiveTenantId();
    if (!tid) return [];
    return VD.state.leads.filter((l) => l.tenantId === tid);
  };

  VD.currentCampaigns = function () {
    const tid = VD.getActiveTenantId();
    if (!tid) return [];
    return VD.state.campaigns.filter((c) => c.tenantId === tid);
  };

  VD.currentDncList = function () {
    const tid = VD.getActiveTenantId();
    if (!tid) return [];
    return VD.state.dncList.filter((d) => d.tenantId === tid);
  };

  VD.getAgent = function (id) {
    const mine = VD.currentAgents();
    return mine.find((a) => a.id === id) || mine[0] || null;
  };

  VD.resetDemoData = function () {
    const prevUser = VD.getCurrentUser();
    VD.state = createDefaultState();
    if (prevUser) {
      const match = VD.state.users.find((u) => u.email === prevUser.email);
      if (match) {
        VD.state.session.userId = match.id;
        VD.state.session.activeTenantId = match.tenantId || VD.state.tenants[0].id;
      }
    }
    VD.save();
  };

  VD.clearAllSampleLeads = function () {
    const tid = VD.getActiveTenantId();
    VD.state.leads = VD.state.leads.filter((l) => l.tenantId !== tid || !l.isSample);
    const mine = VD.currentLeads();
    VD.state.ui.selectedLeadId = mine[0] ? mine[0].id : null;
    VD.save();
  };

  VD.normalizePhone = function (phone) {
    const raw = String(phone || "").replace(/[^\d+]/g, "");
    if (!raw) return "";
    if (raw.startsWith("+")) return raw;
    const digits = raw.replace(/\D/g, "");
    if (digits.length === 10) return (VD.state.settings.defaultCountryCode || "+91") + digits;
    if (digits.length > 10) return "+" + digits;
    return digits;
  };

  VD.isDnc = function (phone) {
    if (!VD.state.settings.globalDncEnabled) return false;
    const norm = VD.normalizePhone(phone);
    const tail = norm.slice(-10);
    return VD.currentDncList().some((entry) => VD.normalizePhone(entry.phone).slice(-10) === tail);
  };

  VD.addDnc = function (phone, reason) {
    const tid = VD.getActiveTenantId();
    const norm = VD.normalizePhone(phone);
    if (!norm || !tid) return;
    if (!VD.isDnc(norm)) {
      VD.state.dncList.unshift({
        tenantId: tid,
        phone: norm,
        reason: reason || "User requested stop calling",
        addedAt: new Date().toISOString()
      });
    }
    VD.state.leads.forEach((l) => {
      if (l.tenantId === tid && VD.normalizePhone(l.phone).slice(-10) === norm.slice(-10)) {
        l.outcome = "dnc";
        l.updatedAt = new Date().toISOString();
      }
    });
    VD.save();
  };

  VD.removeDnc = function (phone) {
    const tid = VD.getActiveTenantId();
    const tail = VD.normalizePhone(phone).slice(-10);
    VD.state.dncList = VD.state.dncList.filter((e) => e.tenantId !== tid || VD.normalizePhone(e.phone).slice(-10) !== tail);
    VD.save();
  };

  VD.formatRelative = function (iso) {
    if (!iso) return "";
    const diff = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
    if (diff < 60) return "just now";
    if (diff < 3600) return Math.floor(diff / 60) + "m ago";
    if (diff < 86400) return Math.floor(diff / 3600) + "h ago";
    return Math.floor(diff / 86400) + "d ago";
  };

  VD.formatDuration = function (sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  };

  VD.getLanguageMeta = function (code) {
    return VD.LANGUAGES.find((l) => l.code === code) || VD.LANGUAGES[0];
  };
})(window);
