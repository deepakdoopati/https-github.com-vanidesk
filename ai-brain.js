/* ============================================================
   VaniDesk — Free AI Brain & Indian Cultural Enhancer
   Works 100% FREE with zero API keys (built-in engine),
   AND optionally connects to free-tier Gemini / Groq / OpenRouter / Ollama!
   ============================================================ */
(function (global) {
  const VD = (global.VD = global.VD || {});

  const OPT_OUT_PATTERNS = /\b(stop calling|do not call|don'?t call|dnd|remove my number|mat call|call mat|number hata|unsubscribe|not interested at all|leave me alone|call cheyyakandi|cheyakandi|aapandi|voddu)\b|(కాల్ చేయకండి|ఆపండి|వద్దు|నంబర్ తీసేయండి|ఫోన్ చేయకండి)/i;
  const CALLBACK_PATTERNS = /\b(call.*later|busy|meeting|driving|tomorrow|next week|baad mein|sham ko|evening|kal call|abhi busy|not a good time|taruvata|repu|sayantram|ipudu busy)\b|(తర్వాత|రేపు|బిజీ|సాయంత్రం|మీటింగ్|ఇప్పుడు కుదరదు)/i;
  const BOOKED_PATTERNS = /\b(book|confirm|schedule|fix|saturday|sunday|monday|tuesday|wednesday|thursday|friday|tomorrow|10\s*am|11\s*am|12\s*pm|\d{1,2}\s*(am|pm)|visit|slot|demo|appointment|fix cheyyandi|book cheyyandi|vasthanu|vastanu)\b|(బుక్|ఫిక్స్|శనివారం|ఆదివారం|సోమవారం|మంగళవారం|బుధవారం|గురువారం|శుక్రవారం|రేపు|ఉదయం|వస్తాను)/i;
  const POSITIVE_PATTERNS = /\b(yes|yeah|sure|interested|ok|okay|great|good|send|whatsapp|details|brochure|location|haan|ji|avunu|sari|sare|ho|bilkul|haudu|athe|tell me|sounds good|cheppandi|pampandi)\b|(అవును|సరే|చెప్పండి|పంపండి|మంచిది|ఆసక్తి)/i;
  const NEGATIVE_PATTERNS = /\b(no thanks|not interested|wrong number|already bought|don'?t need|nahi chahiye|skip|avasaram ledu|kadu)\b|(అవసరం లేదు|ఇంట్రెస్ట్ లేదు|రాంగ్ నంబర్)/i;
  const BUDGET_PATTERN = /(₹?\s?\d+(?:\.\d+)?\s?(?:k|l|lakh|lakhs|cr|crore|crores|thousand|rs|inr|\$|లక్షలు|లక్షల|కోట్లు|కోటి))/i;
  const SLOT_PATTERN = /\b((?:today|tomorrow|saturday|sunday|monday|tuesday|wednesday|thursday|friday)(?:\s+(?:morning|afternoon|evening|at))?(?:\s+\d{1,2}(?::\d{2})?\s*(?:am|pm)?)?|\d{1,2}(?::\d{2})?\s*(?:am|pm))\b|((?:రేపు|శనివారం|ఆదివారం|ఈరోజు)(?:\s+(?:ఉదయం|మధ్యాహ్నం|సాయంత్రం))?(?:\s+\d{1,2}(?::\d{2})?)?)/i;
  const BHK_PATTERN = /\b([1-5]\s?bhk|plot|villa|studio|flat|apartment)\b|(ప్లాట్|విల్లా|ఫ్లాట్)/i;

  function redactSensitive(text) {
    // Protects user privacy if connected to external APIs (similar to PII redaction)
    return String(text || "")
      .replace(/\b\d{4}\s?\d{4}\s?\d{4}\b/g, "[REDACTED-ID]")
      .replace(/\b[A-Z]{5}\d{4}[A-Z]\b/gi, "[REDACTED-PAN]")
      .replace(/\b\d{13,19}\b/g, "[REDACTED-CARD]")
      .replace(/\b(otp|cvv|pin)\s*(is|:)?\s*\d{3,6}\b/gi, "$1 [REDACTED]");
  }

  VD.redactSensitive = redactSensitive;

  /**
   * Free unlimited "Enhance for Natural Speech" rewriter (no credits charged!)
   */
  VD.enhanceScriptForLanguage = function (agent) {
    const lang = agent.language || "en-IN";
    const name = agent.name || "Meera";
    const biz = agent.businessName || "our team";

    let greeting = agent.greeting || "";
    if (lang === "hi-IN") {
      if (!/namaste|ji/i.test(greeting)) {
        greeting = `Namaste ji! Main ${name} bol rahi hoon ${biz} se. Kya 1 minute baat ho sakti hai?`;
      } else if (!/\bji\b/i.test(greeting)) {
        greeting = greeting.replace(/namaste/i, "Namaste ji");
      }
      greeting = greeting.replace(/\btum\b/gi, "aap").replace(/\btumhara\b/gi, "aapka");
    } else if (lang === "te-IN") {
      if (!/నమస్కారం|namaskaram|andi|అండి/i.test(greeting)) {
        greeting = `నమస్కారం అండి! నేను ${name} మాట్లాడుతున్నాను ${biz} నుండి. ఒక నిమిషం మాట్లాడవచ్చా అండి?`;
      }
    } else if (lang === "ta-IN") {
      if (!/vanakkam/i.test(greeting)) {
        greeting = `Vanakkam! Naan ${name}, ${biz}-la irundhu pesaren. Oru nimisham pesalama?`;
      }
    } else if (lang === "kn-IN") {
      if (!/namaskara/i.test(greeting)) {
        greeting = `Namaskara! Naanu ${name}, ${biz} inda maatadthiddini. Ondu nimisha maatadbahuda?`;
      }
    } else if (lang === "ml-IN") {
      if (!/namaskaram/i.test(greeting)) {
        greeting = `Namaskaram! Njan ${name}, ${biz}-il ninnaanu vilikkunnathu. Oru minute samsaarikkaamo?`;
      }
    } else if (lang === "mr-IN") {
      if (!/namaskar/i.test(greeting)) {
        greeting = `Namaskar! Mi ${name}, ${biz} madhun bolat aahe. Ek minute bolu shakto ka?`;
      }
    } else {
      if (!/hello|hi|good/i.test(greeting)) {
        greeting = `Hello! This is ${name} calling from ${biz}. Is this a good time for a quick minute?`;
      }
    }

    const cleanQuestions = (agent.questions || [])
      .map((q) => String(q || "").trim())
      .filter(Boolean)
      .map((q) => (q.endsWith("?") ? q : q + "?"));

    return { greeting, questions: cleanQuestions };
  };

  /**
   * Extract structured lead fields from a user utterance or full transcript
   */
  VD.extractFieldsFromText = function (text, existing) {
    const out = { ...(existing || {}) };
    const t = String(text || "");
    const b = t.match(BUDGET_PATTERN);
    if (b) out["Budget"] = b[1].trim();

    const s = t.match(SLOT_PATTERN);
    if (s) out["Preferred Slot"] = s[1].trim();

    const bhk = t.match(BHK_PATTERN);
    if (bhk) out["Requirement"] = bhk[1].toUpperCase();

    if (/whatsapp/i.test(t)) out["Follow-up"] = "Send on WhatsApp";
    if (CALLBACK_PATTERNS.test(t)) out["Callback"] = s ? s[1].trim() : "Requested later callback";
    if (/online/i.test(t)) out["Mode"] = "Online";
    if (/offline|showroom|visit|clinic/i.test(t)) out["Mode"] = "In-person";
    return out;
  };

  function findBestFaq(agent, userText) {
    const lower = String(userText || "").toLowerCase();
    const faqs = agent.faqs || [];
    const matches = [];
    for (const faq of faqs) {
      const keywords = String(faq.q || "")
        .split(/[\/,|;]+/)
        .map((k) => k.trim().toLowerCase())
        .filter((k) => k.length >= 2);
      if (keywords.some((kw) => lower.includes(kw))) {
        matches.push(faq.a);
      }
      if (matches.length >= 2) break;
    }
    return matches.length ? matches.join(" ") : null;
  }

  function findMatchingFact(agent, userText) {
    const lower = String(userText || "").toLowerCase();
    const words = lower.split(/\W+/).filter((w) => w.length >= 4);
    let best = null;
    let bestScore = 0;
    for (const fact of agent.facts || []) {
      const fl = fact.toLowerCase();
      let score = 0;
      for (const w of words) {
        if (fl.includes(w)) score++;
      }
      if (score > bestScore) {
        bestScore = score;
        best = fact;
      }
    }
    return bestScore >= 1 ? best : null;
  }

  function pickBackchannel(langCode) {
    const meta = VD.getLanguageMeta(langCode);
    const list = meta.backchannels || ["Got it"];
    return list[Math.floor(Math.random() * list.length)];
  }

  function builtinReply(agent, history, userText, stepIndex) {
    const t = String(userText || "").trim();
    const lang = agent.language || "en-IN";
    const questions = (agent.questions || []).filter(Boolean);
    const ack = pickBackchannel(lang);
    let suggestion = null;

    // 1. DNC / Opt-out always takes top priority
    if (OPT_OUT_PATTERNS.test(t)) {
      return {
        reply: lang === "te-IN"
          ? "సరే అండి, మీ నంబర్‌ని వెంటనే Do-Not-Call లిస్ట్‌లో చేరుస్తున్నాను. ఇకపై కాల్ రాదు. ధన్యవాదాలు!"
          : lang === "hi-IN"
            ? "Bilkul ji, main aapka number turant Do-Not-Call list mein daal rahi hoon. Aapko dobara call nahi aayegi. Dhanyawaad!"
            : "Of course, I'm immediately adding your number to our Do-Not-Call list so you won't receive further calls. Thank you and have a good day!",
        endCall: true,
        outcome: "dnc",
        suggestion: null
      };
    }

    // 2. Callback / busy
    if (CALLBACK_PATTERNS.test(t) && !/confirm|book|yes|ఫిక్స్|బుక్/i.test(t)) {
      return {
        reply: lang === "te-IN"
          ? "ఏం పర్లేదు అండి! మీకు వీలైనప్పుడు మళ్ళీ కాల్ చేస్తాము. మీ సమయానికి ధన్యవాదాలు!"
          : lang === "hi-IN"
            ? "Koi baat nahi ji! Main auto-callback note kar rahi hoon. Aapke convenient time par dobara call kar lenge. Dhanyawaad!"
            : "No problem at all! I've scheduled a polite reminder to call you back at a better time. Have a great day!",
        endCall: true,
        outcome: "followup",
        suggestion: null
      };
    }

    // 3. Direct negative
    if (NEGATIVE_PATTERNS.test(t)) {
      return {
        reply: lang === "te-IN"
          ? "అర్థమైంది అండి, మీ సమయం ఇచ్చినందుకు ధన్యవాదాలు. భవిష్యత్తులో ఎప్పుడైనా అవసరం అయితే సంప్రదించండి!"
          : lang === "hi-IN"
            ? "Samajh gayi ji, aapka time dene ke liye dhanyawaad. Agar future mein zaroorat ho toh zaroor bataiye!"
            : "Understood, thank you so much for your time! Feel free to reach out anytime in the future. Have a wonderful day.",
        endCall: true,
        outcome: "missed",
        suggestion: null
      };
    }

    // 4. FAQ / Facts match
    const faqAns = findBestFaq(agent, t);
    const factAns = !faqAns ? findMatchingFact(agent, t) : null;
    if (faqAns || factAns) {
      const answer = faqAns || factAns;
      const nextQ = questions[stepIndex] || null;
      return {
        reply: nextQ
          ? `${ack}! ${answer} ${nextQ}`
          : lang === "te-IN"
            ? `${ack}! ${answer} పూర్తి వివరాలు మరియు లోకేషన్ WhatsApp లో పంపాలా అండి?`
            : `${ack}! ${answer} Would you like me to send full details and location on WhatsApp right now?`,
        endCall: false,
        outcome: null,
        advanceQuestion: Boolean(nextQ),
        suggestion: null
      };
    }

    // 5. User asked a question we didn't recognize → auto-suggest adding to FAQs!
    if (t.includes("?") || /\b(what|when|where|how|why|kya|kitna|kab|kahan|eppudu|evlo|yenu|enta|entha|ekkada)\b|(ఏమిటి|ఎంత|ఎక్కడ|ఎప్పుడు|ఎలా)/i.test(t)) {
      suggestion = t;
      const nextQ = questions[stepIndex] || "";
      return {
        reply: lang === "te-IN"
          ? `${ack}! మంచి ప్రశ్న అడిగారు. మా టీమ్ పూర్తి సమాధానం వెంటనే WhatsApp లో పంపిస్తుంది. ${nextQ}`.trim()
          : `${ack}, that's a great question! Let me have our team share the exact answer with you on WhatsApp right after this call. ${nextQ}`.trim(),
        endCall: false,
        outcome: null,
        advanceQuestion: Boolean(nextQ),
        suggestion
      };
    }

    // 6. Booking confirmed / WhatsApp requested
    if (BOOKED_PATTERNS.test(t) && stepIndex >= Math.min(1, questions.length)) {
      const slotMatch = t.match(SLOT_PATTERN);
      const slotStr = slotMatch ? (slotMatch[1] || slotMatch[2]) : (lang === "te-IN" ? "మీరు చెప్పిన సమయం" : "your preferred slot");
      return {
        reply: lang === "te-IN"
          ? `${ack}! ${slotStr} నోట్ చేసుకున్నాను అండి. వివరాలు & లోకేషన్ వెంటనే WhatsApp లో పంపిస్తున్నాము. ధన్యవాదాలు!`
          : lang === "hi-IN"
            ? `${ack}! Maine ${slotStr} note kar liya hai. Details aur location WhatsApp pe bhej rahi hoon. Aapka din shubh ho!`
            : `${ack}! I've noted ${slotStr} for you and prepared the details to send on WhatsApp. Thank you so much for your time!`,
        endCall: true,
        outcome: "booked",
        suggestion: null
      };
    }

    // 7. Walk through script questions
    if (stepIndex < questions.length) {
      return {
        reply: `${ack}! ${questions[stepIndex]}`,
        endCall: false,
        outcome: null,
        advanceQuestion: true,
        suggestion: null
      };
    }

    // 8. Wrap up warmly
    return {
      reply: lang === "te-IN"
        ? `${ack}! మీ వివరాలన్నీ నోట్ చేసుకున్నాను అండి. బ్రోచర్ మరియు పూర్తి వివరాలు WhatsApp లో పంపిస్తాను. ధన్యవాదాలు!`
        : lang === "hi-IN"
          ? `${ack}! Maine aapki sab details note kar li hain. Kya main brochure aur confirmation WhatsApp pe bhej doon? Dhanyawaad ji!`
          : `${ack}! I've noted everything down clearly. I'll send the summary & next steps straight to your WhatsApp. Thank you for speaking with me!`,
      endCall: true,
      outcome: POSITIVE_PATTERNS.test(t) ? "hot" : "followup",
      suggestion: null
    };
  }

  /**
   * Optional Free-Tier Cloud / Local LLM Callers
   * - Gemini API (Google AI Studio free tier)
   * - Groq (free tier ultra-fast Llama)
   * - OpenRouter (:free models)
   * - Ollama (100% free local server on your computer)
   */
  function buildSystemPrompt(agent, memoryNote) {
    const langMeta = VD.getLanguageMeta(agent.language);
    const factsText = (agent.facts || []).map((f) => "- " + f).join("\n") || "- None provided yet";
    const faqText = (agent.faqs || []).map((f) => `- Q: ${f.q} -> A: ${f.a}`).join("\n") || "- None";
    const qText = (agent.questions || []).map((q, i) => `${i + 1}. ${q}`).join("\n");
    return [
      `You are ${agent.name}, a warm, natural, human-sounding voice calling assistant for ${agent.businessName}.`,
      `Primary language: ${langMeta.native}. Mirror the caller's code-switching naturally (e.g. Hinglish/Tenglish/English).`,
      `Goal: ${agent.goal}`,
      `Script Strictness: ${agent.strictness}/5 (1=conversational, 5=stick close to questions).`,
      `Rules: Keep every reply SHORT (1 to 2 spoken sentences max, phone-call style, no bullet points, no markdown). Never invent prices/facts not listed below. If caller asks to stop calling, politely confirm Do-Not-Call and end with [END:dnc]. If busy/call later, confirm callback and end with [END:followup]. If slot booked/confirmed, end with [END:booked]. If clearly uninterested, end with [END:missed].`,
      memoryNote ? `Caller memory from earlier calls: ${memoryNote}` : "",
      `Key Facts:\n${factsText}`,
      `FAQs:\n${faqText}`,
      `Questions to cover:\n${qText}`
    ].filter(Boolean).join("\n\n");
  }

  function parseEndTag(raw) {
    const m = String(raw || "").match(/\[END:(dnc|booked|hot|followup|missed)\]/i);
    const cleaned = String(raw || "").replace(/\[END:[^\]]+\]/gi, "").trim();
    return {
      reply: cleaned,
      endCall: Boolean(m),
      outcome: m ? m[1].toLowerCase() : null
    };
  }

  async function callOptionalLLM(agent, history, userText, memoryNote) {
    const s = VD.state.settings;
    const provider = s.aiProvider || "builtin";
    if (provider === "builtin") return null;

    const systemPrompt = buildSystemPrompt(agent, memoryNote);
    const safeHistory = history.slice(-10).map((m) => ({
      role: m.role === "ai" ? "assistant" : "user",
      content: redactSensitive(m.text)
    }));
    safeHistory.push({ role: "user", content: redactSensitive(userText) });

    if (provider === "gemini") {
      if (!s.aiApiKey) return null;
      const model = s.aiModel || "gemini-2.5-flash";
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(s.aiApiKey)}`;
      const contents = safeHistory.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }]
      }));
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { maxOutputTokens: 140, temperature: 0.6 }
        })
      });
      if (!res.ok) throw new Error("Gemini HTTP " + res.status);
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) return null;
      return parseEndTag(text);
    }

    if (provider === "groq" || provider === "openrouter") {
      if (!s.aiApiKey) return null;
      const url = provider === "groq"
        ? "https://api.groq.com/openai/v1/chat/completions"
        : "https://openrouter.ai/api/v1/chat/completions";
      const model = s.aiModel || (provider === "groq" ? "llama-3.1-8b-instant" : "meta-llama/llama-3.2-3b-instruct:free");
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${s.aiApiKey}`
      };
      const res = await fetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify({
          model,
          messages: [{ role: "system", content: systemPrompt }, ...safeHistory],
          max_tokens: 140,
          temperature: 0.6
        })
      });
      if (!res.ok) throw new Error(`${provider} HTTP ${res.status}`);
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content;
      if (!text) return null;
      return parseEndTag(text);
    }

    if (provider === "ollama") {
      const endpoint = (s.ollamaEndpoint || "http://localhost:11434").replace(/\/+$/, "");
      const model = s.aiModel || "llama3.2";
      const res = await fetch(`${endpoint}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          stream: false,
          messages: [{ role: "system", content: systemPrompt }, ...safeHistory]
        })
      });
      if (!res.ok) throw new Error("Ollama HTTP " + res.status);
      const data = await res.json();
      const text = data?.message?.content;
      if (!text) return null;
      return parseEndTag(text);
    }

    return null;
  }

  VD.generateReply = async function ({ agent, history, userText, stepIndex, memoryNote }) {
    try {
      const llmRes = await callOptionalLLM(agent, history, userText, memoryNote);
      if (llmRes && llmRes.reply) {
        return { ...llmRes, engine: VD.state.settings.aiProvider, advanceQuestion: false, suggestion: null };
      }
    } catch (err) {
      console.warn("Optional free LLM unavailable, falling back smoothly to built-in free AI:", err);
    }
    const local = builtinReply(agent, history, userText, stepIndex);
    return { ...local, engine: "builtin" };
  };

  /**
   * Generate post-call outcome, 2-line summary, and extracted fields
   */
  VD.analyzeCall = function (transcript, explicitOutcome) {
    const userMsgs = transcript.filter((m) => m.role === "user").map((m) => m.text);
    const fullUser = userMsgs.join(" ");
    let extracted = {};
    for (const msg of userMsgs) {
      extracted = VD.extractFieldsFromText(msg, extracted);
    }

    let outcome = explicitOutcome;
    if (!outcome) {
      if (OPT_OUT_PATTERNS.test(fullUser)) outcome = "dnc";
      else if (CALLBACK_PATTERNS.test(fullUser)) outcome = "followup";
      else if (BOOKED_PATTERNS.test(fullUser)) outcome = "booked";
      else if (NEGATIVE_PATTERNS.test(fullUser)) outcome = "missed";
      else if (POSITIVE_PATTERNS.test(fullUser)) outcome = "hot";
      else if (userMsgs.length === 0) outcome = "missed";
      else outcome = "followup";
    }

    const parts = [];
    if (outcome === "dnc") parts.push("Caller asked not to be called again. Automatically added to Global DNC across all channels.");
    else if (outcome === "booked") parts.push("Call resulted in a confirmed slot / booking.");
    else if (outcome === "hot") parts.push("Caller showed strong interest and engaged with key details.");
    else if (outcome === "followup") parts.push("Caller requested a follow-up or needs more info.");
    else parts.push("Call ended without confirmation or went unanswered.");

    const kvPairs = Object.entries(extracted).map(([k, v]) => `${k}: ${v}`);
    if (kvPairs.length) parts.push("Captured — " + kvPairs.join(", ") + ".");

    return {
      outcome,
      extracted,
      summary: parts.join(" ")
    };
  };

  VD.getProviderLabel = function () {
    const p = VD.state.settings.aiProvider || "builtin";
    const map = {
      builtin: "Free Built-in AI",
      gemini: "Gemini Free Tier",
      groq: "Groq Free Tier",
      openrouter: "OpenRouter Free",
      ollama: "Local Ollama (Free)"
    };
    return map[p] || "Free Built-in AI";
  };
})(window);
