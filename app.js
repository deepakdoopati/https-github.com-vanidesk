/* ============================================================
   VaniDesk — Simple 5-Tab UI Controller
   Tabs: Home · Agents · Calls & Campaigns · Inbox · Settings
   Designed so ANY user (non-technical SMB owner to developer)
   can understand & benefit in under 3 minutes!
   ============================================================ */
(function (global) {
  const VD = (global.VD = global.VD || {});

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    agents: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>',
    calls: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    inbox: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    settings: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
    admin: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
  };

  const I18N = {
    en: {
      brandTag: "Free AI Calling",
      navHome: "Home",
      navAgents: "Agents",
      navCalls: "Calls & Lists",
      navInbox: "Inbox",
      navSettings: "Settings",
      navAdmin: "Admin",
      adminTitle: "Admin Console",
      adminSub: "Manage client accounts, plans, credits, approvals, and platform branding.",
      signOut: "Sign Out",
      tryTestCall: "Try Free Test Call",
      searchPh: "Search leads, agents, or calls...",
      heroEyebrow: "✨ 100% Free · Zero Setup · తెలుగు + 7 Languages",
      heroTitle: "Talk to leads automatically — simple for everyone.",
      heroText: "One AI assistant handles instant leads, bulk lists, and incoming calls together. Test free right now in Telugu, Hindi, or English.",
      startTestBtn: "📞 Start Free Test Call",
      createAgentBtn: "＋ Create Agent",
      quickCallLabel: "Quick call:",
      kpiCalls: "Calls Handled",
      kpiBooked: "Booked Slots",
      kpiHot: "Hot Leads",
      kpiWaiting: "Waiting Queue",
      quickActionsTitle: "Quick actions",
      tileTestTitle: "Test by Voice",
      tileTestSub: "Live browser call with captions — ₹0.",
      tileListTitle: "Add Leads / CSV",
      tileListSub: "Instant call or bulk list with DNC safety.",
      tileInboxTitle: "Open Inbox",
      tileInboxSub: "Summaries, WhatsApp & Calendar in 1 place.",
      recentTitle: "Recent conversations",
      viewAll: "View all",
      yourAgents: "Your AI Agents",
      manage: "Manage",
      agentsTitle: "Your AI Agents",
      agentsSub: "One agent works across Instant, Bulk & Inbound calls.",
      callsTitle: "Calls & Lists",
      callsSub: "Add a lead, upload CSV, or test incoming calls — protected by Global DNC.",
      inboxTitle: "Inbox",
      inboxSub: "Tap any person to read their summary, send WhatsApp, or book Calendar.",
      backToInbox: "← Back to Inbox",
      settingsTitle: "Settings",
      settingsSub: "Simple smart defaults are ON. Expand Advanced below only if needed.",
      outcomeBooked: "Booked",
      outcomeHot: "Hot",
      outcomeFollowup: "Follow up",
      outcomePending: "Waiting",
      outcomeMissed: "No Deal",
      outcomeDnc: "Do Not Call",
      filterAll: "All",
      chatsCount: "chats",
      langSwitchBtn: "తెలుగు",
      sendWhatsApp: "💬 WhatsApp (Free)",
      gcalBtn: "📅 Calendar",
      exportCsv: "⬇ Export CSV"
    },
    te: {
      brandTag: "ఉచిత AI కాలింగ్",
      navHome: "హోమ్",
      navAgents: "ఏజెంట్లు",
      navCalls: "కాల్స్",
      navInbox: "ఇన్‌బాక్స్",
      navSettings: "సెట్టింగ్స్",
      navAdmin: "అడ్మిన్",
      adminTitle: "అడ్మిన్ కన్సోల్",
      adminSub: "క్లయింట్ ఖాతాలు, ప్లాన్స్, క్రెడిట్స్ మరియు అప్రూవల్స్ అన్నీ ఇక్కడి నుండి నిర్వహించండి.",
      signOut: "లాగ్ అవుట్",
      tryTestCall: "ఉచిత టెస్ట్ కాల్ చేయండి",
      searchPh: "లీడ్స్, ఏజెంట్లు లేదా కాల్స్ వెతకండి...",
      heroEyebrow: "✨ 100% ఉచితం · సెటప్ అవసరం లేదు · తెలుగు + 7 భాషలు",
      heroTitle: "లీడ్స్‌తో ఆటోమేటిక్‌గా మాట్లాడండి — అందరికీ చాలా సులభం.",
      heroText: "ఒకే AI అసిస్టెంట్ ఇన్‌స్టంట్ కాల్స్, బల్క్ లిస్టులు, ఇన్‌కమింగ్ కాల్స్ అన్నీ చూసుకుంటుంది. తెలుగు, హిందీ, లేదా ఇంగ్లీష్‌లో ఇప్పుడే ఉచితంగా టెస్ట్ చేయండి.",
      startTestBtn: "📞 ఉచిత టెస్ట్ కాల్",
      createAgentBtn: "＋ కొత్త ఏజెంట్",
      quickCallLabel: "వెంటనే కాల్:",
      kpiCalls: "పూర్తయిన కాల్స్",
      kpiBooked: "బుక్ అయినవి",
      kpiHot: "ఆసక్తి ఉన్నవారు",
      kpiWaiting: "వేచి ఉన్నవి",
      quickActionsTitle: "త్వరిత చర్యలు",
      tileTestTitle: "వాయిస్‌తో టెస్ట్ చేయండి",
      tileTestSub: "మీ బ్రౌజర్‌లోనే ఉచిత లైవ్ కాల్.",
      tileListTitle: "లీడ్స్ / CSV చేర్చండి",
      tileListSub: "DNC భద్రతతో సులభంగా కాల్స్ చేయండి.",
      tileInboxTitle: "ఇన్‌బాక్స్ తెరవండి",
      tileInboxSub: "సారాంశం, WhatsApp & క్యాలెండర్ అన్నీ ఒకే చోట.",
      recentTitle: "తాజా సంభాషణలు",
      viewAll: "అన్నీ చూడండి",
      yourAgents: "మీ AI ఏజెంట్లు",
      manage: "నిర్వహించండి",
      agentsTitle: "మీ AI ఏజెంట్లు",
      agentsSub: "ఒకే ఏజెంట్ ఇన్‌స్టంట్, బల్క్ & ఇన్‌బౌండ్ కాల్స్ అన్నీ చేస్తుంది.",
      callsTitle: "కాల్స్ & లిస్టులు",
      callsSub: "కొత్త లీడ్ చేర్చండి, CSV అప్‌లోడ్ చేయండి లేదా ఇన్‌కమింగ్ కాల్ టెస్ట్ చేయండి.",
      inboxTitle: "ఇన్‌బాక్స్",
      inboxSub: "సారాంశం చదవడానికి, WhatsApp లేదా క్యాలెండర్ పంపడానికి ఎవరినైనా క్లిక్ చేయండి.",
      backToInbox: "← వెనక్కి",
      settingsTitle: "సెట్టింగ్స్",
      settingsSub: "సులభమైన సేఫ్టీ ఆప్షన్స్ ముందుగానే ఆన్‌లో ఉన్నాయి.",
      outcomeBooked: "బుక్ అయింది",
      outcomeHot: "ఆసక్తి",
      outcomeFollowup: "ఫాలో అప్",
      outcomePending: "వేచి ఉంది",
      outcomeMissed: "లేదు",
      outcomeDnc: "కాల్ చేయవద్దు",
      filterAll: "అన్నీ",
      chatsCount: "సంభాషణలు",
      langSwitchBtn: "English",
      sendWhatsApp: "💬 WhatsApp (ఉచితం)",
      gcalBtn: "📅 క్యాలెండర్",
      exportCsv: "⬇ CSV డౌన్‌లోడ్"
    }
  };

  function tr(key) {
    const lang = (VD.state && VD.state.ui && VD.state.ui.uiLang) || "en";
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function getOutcomeLabel(outcome) {
    const map = {
      booked: tr("outcomeBooked"),
      hot: tr("outcomeHot"),
      followup: tr("outcomeFollowup"),
      pending: tr("outcomePending"),
      missed: tr("outcomeMissed"),
      dnc: tr("outcomeDnc")
    };
    return map[outcome] || outcome;
  }

  const OUTCOME_META = {
    booked: { label: "Booked", cls: "badge-success" },
    hot: { label: "Hot", cls: "badge-primary" },
    followup: { label: "Follow up", cls: "badge-warning" },
    pending: { label: "Waiting", cls: "badge-info" },
    missed: { label: "No Deal", cls: "badge-neutral" },
    dnc: { label: "Do Not Call", cls: "badge-danger" }
  };

  const NAV_TABS = [
    { id: "home", key: "navHome", icon: ICONS.home },
    { id: "agents", key: "navAgents", icon: ICONS.agents },
    { id: "calls", key: "navCalls", icon: ICONS.calls },
    { id: "inbox", key: "navInbox", icon: ICONS.inbox },
    { id: "settings", key: "navSettings", icon: ICONS.settings }
  ];

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initials(name) {
    return String(name || "?")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0])
      .join("")
      .toUpperCase();
  }

  function toast(message, type) {
    const root = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = "toast" + (type ? " toast-" + type : "");
    el.textContent = message;
    root.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.2s";
      setTimeout(() => el.remove(), 220);
    }, 3100);
  }

  function setTab(tabId) {
    VD.state.ui.tab = tabId;
    VD.save();
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeModal() {
    const root = document.getElementById("modal-root");
    root.classList.add("hidden");
    root.innerHTML = "";
    if (activeCallCleanup) {
      activeCallCleanup();
      activeCallCleanup = null;
    }
  }

  function openModal({ title, bodyHtml, footerHtml, wide, onClose }) {
    const root = document.getElementById("modal-root");
    root.innerHTML = `
      <div class="modal-backdrop" data-close-modal="1"></div>
      <div class="modal-panel ${wide ? "modal-wide" : ""}">
        <div class="modal-head">
          <h2 class="modal-title">${esc(title)}</h2>
          <button class="btn btn-ghost btn-sm" type="button" data-close-modal="1" aria-label="Close">✕</button>
        </div>
        <div class="modal-body" id="modal-body">${bodyHtml}</div>
        ${footerHtml ? `<div class="modal-foot" id="modal-foot">${footerHtml}</div>` : ""}
      </div>
    `;
    root.classList.remove("hidden");
    root.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => {
        if (onClose) onClose();
        closeModal();
      });
    });
  }

  let activeCallCleanup = null;

  /* ---------- Navigation & Shell Sync ---------- */
  function renderNav() {
    const cur = VD.state.ui.tab;
    const isAdmin = VD.isAdmin();
    const impersonating = Boolean(VD.state.session && VD.state.session.impersonating);
    const activeTenant = VD.getActiveTenant();
    const currentUser = VD.getCurrentUser();
    const myLeads = VD.currentLeads();
    const myAgents = VD.currentAgents();
    const pendingCount = myLeads.filter((l) => l.outcome === "pending").length;
    const hotCount = myLeads.filter((l) => l.outcome === "hot" || l.outcome === "booked").length;

    const tabsToShow = isAdmin && !impersonating
      ? [{ id: "admin", key: "navAdmin", icon: ICONS.admin }, ...NAV_TABS]
      : [...NAV_TABS];

    const desktopNav = document.getElementById("desktop-nav");
    desktopNav.innerHTML = tabsToShow.map((t) => {
      let badge = "";
      if (t.id === "admin") {
        const pendingClients = VD.state.tenants.filter((x) => x.status === "pending").length;
        if (pendingClients > 0) badge = `<span class="nav-badge">${pendingClients}</span>`;
      } else if (t.id === "agents") badge = `<span class="nav-badge">${myAgents.length}</span>`;
      else if (t.id === "calls" && pendingCount > 0) badge = `<span class="nav-badge">${pendingCount}</span>`;
      else if (t.id === "inbox" && hotCount > 0) badge = `<span class="nav-badge">${hotCount}</span>`;
      return `<button type="button" class="nav-item ${cur === t.id ? "active" : ""}" data-nav="${t.id}">${t.icon}<span>${tr(t.key)}</span>${badge}</button>`;
    }).join("");

    const mobileTabs = isAdmin && !impersonating
      ? [{ id: "admin", key: "navAdmin", icon: ICONS.admin }, NAV_TABS[0], NAV_TABS[1], NAV_TABS[3], NAV_TABS[4]]
      : NAV_TABS;
    const mobileNav = document.getElementById("mobile-nav");
    mobileNav.innerHTML = mobileTabs.map((t) => `
      <button type="button" class="mobile-nav-btn ${cur === t.id ? "active" : ""}" data-nav="${t.id}">
        ${t.icon}
        <span>${tr(t.key)}</span>
      </button>
    `).join("");

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.nav === "inbox") VD.state.ui.mobileInboxView = "list";
        setTab(btn.dataset.nav);
      });
    });

    // Sync user badge & brand
    const brandNameEl = document.querySelector(".sidebar .brand-name");
    if (brandNameEl) brandNameEl.textContent = VD.state.platform.brandName || "VaniDesk";
    const userChip = document.getElementById("sidebar-user-chip");
    if (userChip && currentUser) {
      userChip.innerHTML = `
        <div class="user-chip-name">${isAdmin ? "👑" : "👤"} ${esc(currentUser.name)}</div>
        <div class="user-chip-role">${isAdmin ? "Platform Admin" : esc(activeTenant ? activeTenant.businessName : "Client")}</div>
      `;
    }
    const signOutBtn = document.getElementById("sidebar-signout-btn");
    if (signOutBtn) signOutBtn.textContent = tr("signOut");

    // Sync impersonation banner
    const impBar = document.getElementById("impersonation-bar");
    if (impBar) {
      if (isAdmin && impersonating && activeTenant) {
        impBar.classList.remove("hidden");
        impBar.innerHTML = `
          <span>👁️ Viewing client workspace: <strong>${esc(activeTenant.businessName)}</strong> (${esc(activeTenant.ownerName)})</span>
          <button type="button" class="btn btn-sm" id="exit-imp-btn" style="background:#fff;color:#78350f;border:0">← Back to Admin</button>
        `;
        document.getElementById("exit-imp-btn")?.addEventListener("click", () => {
          VD.exitImpersonation();
          renderApp();
        });
      } else {
        impBar.classList.add("hidden");
        impBar.innerHTML = "";
      }
    }

    // Apply localized static shell copy
    const langBtnLabel = document.getElementById("ui-lang-label");
    if (langBtnLabel) langBtnLabel.textContent = tr("langSwitchBtn");
    const brandTag = document.querySelector(".sidebar .brand-tag");
    if (brandTag) brandTag.textContent = tr("brandTag");
    const searchEl = document.getElementById("global-search");
    if (searchEl) searchEl.placeholder = tr("searchPh");
    const sideTestBtn = document.getElementById("sidebar-test-btn");
    if (sideTestBtn) {
      sideTestBtn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg><span>${tr("tryTestCall")}</span>`;
    }

    // Apply theme & large text
    document.body.classList.toggle("theme-dark", VD.state.ui.theme === "dark");
    document.body.classList.toggle("large-text", Boolean(VD.state.ui.largeText));
    document.getElementById("theme-icon").textContent = VD.state.ui.theme === "dark" ? "☀" : "☾";
    document.getElementById("accessibility-toggle").classList.toggle("active", Boolean(VD.state.ui.largeText));

    const provLabel = VD.getProviderLabel();
    document.getElementById("sidebar-brain-label").textContent = provLabel;
    document.getElementById("sidebar-cost-label").textContent =
      VD.state.settings.aiProvider === "builtin" ? "₹0 cost · Works offline" : "Free-tier API + local fallback";
    document.getElementById("global-status-pill").innerHTML = `<span class="pulse-dot"></span><span>${esc(provLabel)}</span>`;
  }

  /* ============================================================
     TAB 1: HOME
     ============================================================ */
  function renderHome() {
    const myLeads = VD.currentLeads();
    const myAgents = VD.currentAgents();
    const totalCalls = myLeads.filter((l) => l.durationSec > 0 || l.outcome !== "pending").length;
    const bookedCount = myLeads.filter((l) => l.outcome === "booked").length;
    const hotCount = myLeads.filter((l) => l.outcome === "hot").length;
    const pendingCount = myLeads.filter((l) => l.outcome === "pending").length;
    const suggestions = myAgents.flatMap((a) => (a.suggestions || []).map((q) => ({ agentId: a.id, agentName: a.name, q })));
    const recent = [...myLeads].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 4);
    const liveAgent = myAgents.find((a) => a.status === "live") || myAgents[0];

    const teAgent = myAgents.find((a) => a.language === "te-IN");
    const hiAgent = myAgents.find((a) => a.language === "hi-IN");
    const enAgent = myAgents.find((a) => a.language === "en-IN");

    return `
      <div class="stack-md">
        <section class="hero-banner">
          <div class="hero-eyebrow">${tr("heroEyebrow")}</div>
          <h1 class="hero-title">${tr("heroTitle")}</h1>
          <p class="hero-text">${tr("heroText")}</p>
          <div class="hero-cta-row">
            <button type="button" class="btn btn-hero-light btn-lg" id="home-test-btn">${tr("startTestBtn")}</button>
            <button type="button" class="btn btn-hero-glass btn-lg" id="home-new-agent-btn">${tr("createAgentBtn")}</button>
          </div>
          <div class="hero-lang-strip">
            <span class="hero-lang-label">${tr("quickCallLabel")}</span>
            ${teAgent ? `<button type="button" class="lang-call-btn" data-call-agent="${esc(teAgent.id)}">📞 తెలుగు (${esc(teAgent.name)})</button>` : ""}
            ${hiAgent ? `<button type="button" class="lang-call-btn" data-call-agent="${esc(hiAgent.id)}">📞 हिन्दी (${esc(hiAgent.name)})</button>` : ""}
            ${enAgent ? `<button type="button" class="lang-call-btn" data-call-agent="${esc(enAgent.id)}">📞 English (${esc(enAgent.name)})</button>` : ""}
          </div>
        </section>

        ${suggestions.length ? `
          <div class="callout callout-warning">
            <span>💡</span>
            <div style="flex:1">
              <strong>Auto-suggested improvement:</strong>
              ${esc(suggestions[0].agentName)} needs an answer for <em>"${esc(suggestions[0].q)}"</em>.
              <button class="btn btn-sm btn-primary" style="margin-left:8px" data-fix-suggestion="${esc(suggestions[0].agentId)}" data-q="${esc(suggestions[0].q)}">Add answer</button>
            </div>
          </div>
        ` : ""}

        <div class="grid-4">
          <div class="stat-card">
            <div class="stat-label">📞 ${tr("kpiCalls")}</div>
            <div class="stat-value">${totalCalls}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">✅ ${tr("kpiBooked")}</div>
            <div class="stat-value" style="color:var(--success)">${bookedCount}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">🔥 ${tr("kpiHot")}</div>
            <div class="stat-value" style="color:var(--primary)">${hotCount}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">⏳ ${tr("kpiWaiting")}</div>
            <div class="stat-value">${pendingCount}</div>
          </div>
        </div>

        <section class="stack-sm">
          <h2 class="card-title">${tr("quickActionsTitle")}</h2>
          <div class="grid-3">
            <button type="button" class="action-tile" id="tile-test">
              <div class="action-icon">🎙️</div>
              <div>
                <div class="action-title">${tr("tileTestTitle")}</div>
                <div class="action-sub">${tr("tileTestSub")}</div>
              </div>
            </button>
            <button type="button" class="action-tile" id="tile-list">
              <div class="action-icon">📋</div>
              <div>
                <div class="action-title">${tr("tileListTitle")}</div>
                <div class="action-sub">${tr("tileListSub")}</div>
              </div>
            </button>
            <button type="button" class="action-tile" id="tile-inbox">
              <div class="action-icon">💬</div>
              <div>
                <div class="action-title">${tr("tileInboxTitle")}</div>
                <div class="action-sub">${tr("tileInboxSub")}</div>
              </div>
            </button>
          </div>
        </section>

        <div class="grid-2">
          <section class="card">
            <div class="card-header">
              <h3 class="card-title">${tr("recentTitle")}</h3>
              <button type="button" class="btn btn-sm" data-nav="inbox">${tr("viewAll")}</button>
            </div>
            <div class="stack-sm">
              ${recent.length ? recent.map((l) => {
                const om = OUTCOME_META[l.outcome] || OUTCOME_META.pending;
                return `
                  <button type="button" class="action-tile" style="padding:11px 13px" data-open-lead="${esc(l.id)}">
                    <div class="lead-avatar" style="width:36px;height:36px;font-size:0.8rem">${esc(initials(l.name))}</div>
                    <div style="flex:1;min-width:0">
                      <div class="row-between" style="gap:6px">
                        <strong style="font-size:0.93rem">${esc(l.name)}</strong>
                        <span class="badge ${om.cls}">${esc(getOutcomeLabel(l.outcome))}</span>
                      </div>
                      <div class="inbox-snippet" style="margin-top:2px">${esc(l.summary || "Waiting to call")}</div>
                    </div>
                  </button>
                `;
              }).join("") : `<div class="empty-state">No calls yet.</div>`}
            </div>
          </section>

          <section class="card">
            <div class="card-header">
              <h3 class="card-title">${tr("yourAgents")}</h3>
              <button type="button" class="btn btn-sm btn-primary" id="home-manage-agents">${tr("manage")}</button>
            </div>
            <div class="stack-sm">
              ${myAgents.map((a) => {
                const lang = VD.getLanguageMeta(a.language);
                return `
                  <div class="toggle-row" style="background:var(--surface-2)">
                    <div class="row" style="min-width:0">
                      <div class="agent-avatar" style="width:40px;height:40px;font-size:1.2rem">${esc(a.icon || "🤖")}</div>
                      <div style="min-width:0">
                        <div class="row" style="gap:6px;flex-wrap:wrap">
                          <strong>${esc(a.name)}</strong>
                          <span class="badge ${a.status === "live" ? "badge-success" : "badge-info"}">${a.status === "live" ? "● Live" : "Test"}</span>
                        </div>
                        <div class="toggle-sub">${esc(lang.short)} · ${esc(a.businessName)}</div>
                      </div>
                    </div>
                    <button type="button" class="btn btn-sm btn-primary" data-call-agent="${esc(a.id)}">Call</button>
                  </div>
                `;
              }).join("")}
            </div>
          </section>
        </div>
      </div>
    `;
  }

  /* ============================================================
     TAB 2: AGENTS (Unified! One Agent -> All 3 Channels)
     ============================================================ */
  function renderAgents() {
    const q = (VD.state.ui.searchQuery || "").toLowerCase().trim();
    const list = VD.currentAgents().filter((a) => !q || `${a.name} ${a.role} ${a.businessName} ${a.goal}`.toLowerCase().includes(q));

    return `
      <div class="stack-lg">
        <div class="page-header">
          <div>
            <h1 class="page-title">${tr("agentsTitle")}</h1>
            <p class="page-subtitle">${tr("agentsSub")}</p>
          </div>
          <div class="header-actions">
            <button type="button" class="btn btn-primary btn-lg" id="btn-create-agent">${tr("createAgentBtn")}</button>
          </div>
        </div>

        <div class="grid-2">
          ${list.map((a) => {
            const lang = VD.getLanguageMeta(a.language);
            const badge = a.status === "live"
              ? `<span class="badge badge-success">● Live</span>`
              : a.status === "paused"
                ? `<span class="badge badge-warning">Paused</span>`
                : `<span class="badge badge-info">Test Mode</span>`;
            const c = a.channels || { instant: true, bulk: true, inbound: true };
            return `
              <article class="card agent-card">
                <div class="row-between" style="align-items:flex-start">
                  <div class="row">
                    <div class="agent-avatar">${esc(a.icon || "🤖")}</div>
                    <div>
                      <div class="row" style="gap:8px">
                        <h3 style="margin:0;font-size:1.12rem">${esc(a.name)}</h3>
                        ${badge}
                      </div>
                      <div style="font-size:0.86rem;color:var(--text-muted)">${esc(a.role)} · ${esc(a.businessName)}</div>
                    </div>
                  </div>
                  <button type="button" class="btn btn-ghost btn-sm" data-toggle-agent="${esc(a.id)}">${a.status === "live" ? "Pause" : "Go Live"}</button>
                </div>

                <p style="margin:0;font-size:0.9rem;color:var(--text-muted)">${esc(a.goal)}</p>

                <div class="agent-meta">
                  <span class="badge badge-neutral">🌐 ${esc(lang.native)}</span>
                  <span class="badge badge-neutral">🎧 ${esc((VD.AMBIENT_MODES.find((m) => m.id === a.ambient) || {}).label || "Quiet Room")}</span>
                  <span class="badge badge-neutral">❓ ${(a.questions || []).length} questions</span>
                  <span class="badge badge-neutral">📚 ${(a.faqs || []).length} FAQs</span>
                </div>

                <div class="row-wrap" style="gap:6px">
                  <span style="font-size:0.74rem;color:var(--text-soft);font-weight:700">CHANNELS:</span>
                  <span class="channel-pill ${c.instant ? "on" : ""}">⚡ Instant</span>
                  <span class="channel-pill ${c.bulk ? "on" : ""}">📋 Bulk</span>
                  <span class="channel-pill ${c.inbound ? "on" : ""}">📞 Inbound</span>
                </div>

                ${(a.suggestions && a.suggestions.length) ? `
                  <div class="callout callout-warning" style="padding:9px 11px;font-size:0.8rem">
                    <span>💡</span>
                    <span>${a.suggestions.length} suggested FAQ improvement(s) from calls. <button class="btn btn-sm" style="padding:2px 7px" data-edit-agent="${esc(a.id)}">Review</button></span>
                  </div>
                ` : ""}

                <div class="agent-card-footer">
                  <button type="button" class="btn btn-primary btn-sm" data-call-agent="${esc(a.id)}">📞 Free Test Call</button>
                  <button type="button" class="btn btn-sm" data-edit-agent="${esc(a.id)}">✏️ Edit</button>
                  <button type="button" class="btn btn-sm" data-enhance-agent="${esc(a.id)}">✨ Enhance Script</button>
                  <button type="button" class="btn btn-ghost btn-sm" data-del-agent="${esc(a.id)}" style="margin-left:auto;color:var(--danger)">Delete</button>
                </div>
              </article>
            `;
          }).join("")}
        </div>

        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Start fast from a ready-made template</h3>
              <p class="card-desc">Click any card to create a working agent in seconds — 100% free.</p>
            </div>
          </div>
          <div class="grid-3">
            ${VD.TEMPLATES.map((t) => `
              <button type="button" class="action-tile" data-use-template="${esc(t.id)}">
                <div class="action-icon">${t.icon}</div>
                <div>
                  <div class="action-title">${esc(t.name)}</div>
                  <div class="action-sub">${esc(t.suggestedTone)} · ${esc(VD.getLanguageMeta(t.language).short)}</div>
                </div>
              </button>
            `).join("")}
          </div>
        </section>
      </div>
    `;
  }

  /* ============================================================
     TAB 3: CALLS & CAMPAIGNS (Unified Instant + Bulk + Inbound)
     ============================================================ */
  function renderCalls() {
    const s = VD.state;
    const myLeads = VD.currentLeads();
    const myAgents = VD.currentAgents();
    const myCampaigns = VD.currentCampaigns();
    const myDnc = VD.currentDncList();
    const withinWindow = VD.isWithinCallingWindow();
    const pendingLeads = myLeads.filter((l) => l.outcome === "pending");
    const agentOptions = myAgents.map((a) => `<option value="${esc(a.id)}">${esc(a.icon || "🤖")} ${esc(a.name)} — ${esc(VD.getLanguageMeta(a.language).short)}</option>`).join("");

    return `
      <div class="stack-lg">
        <div class="page-header">
          <div>
            <h1 class="page-title">${tr("callsTitle")}</h1>
            <p class="page-subtitle">${tr("callsSub")}</p>
          </div>
          <div class="header-actions">
            <span class="badge ${withinWindow ? "badge-success" : "badge-warning"}" style="padding:7px 12px;font-size:0.82rem">
              ${withinWindow ? "🟢 Inside calling hours" : "🌙 Outside calling hours"} (${esc(s.settings.callingWindowStart)}–${esc(s.settings.callingWindowEnd)})
            </span>
          </div>
        </div>

        <div class="grid-2">
          <!-- Instant Lead Call -->
          <section class="card stack-md">
            <div>
              <h2 class="card-title">⚡ Instant Lead Call</h2>
              <p class="card-desc">Add a new enquiry (from website, Meta Ad, or phone note) and test calling them right away.</p>
            </div>
            <form id="instant-lead-form" class="stack-sm">
              <div class="grid-2" style="gap:10px">
                <div class="field">
                  <label for="il-name">Lead Name</label>
                  <input class="input" id="il-name" placeholder="e.g., Arjun Mehta" required />
                </div>
                <div class="field">
                  <label for="il-phone">Phone Number</label>
                  <input class="input" id="il-phone" placeholder="9876543210" required />
                </div>
              </div>
              <div class="grid-2" style="gap:10px">
                <div class="field">
                  <label for="il-agent">Which Agent</label>
                  <select class="select" id="il-agent">${agentOptions}</select>
                </div>
                <div class="field">
                  <label for="il-source">Source</label>
                  <input class="input" id="il-source" value="Website Form (Instant)" />
                </div>
              </div>
              <div class="row-wrap">
                <button type="submit" class="btn btn-primary">📞 Add &amp; Call Now (Free Test)</button>
                <button type="button" class="btn" id="il-queue-btn">＋ Add to Queue Only</button>
              </div>
            </form>
          </section>

          <!-- Inbound Reception Simulator -->
          <section class="card stack-md">
            <div>
              <h2 class="card-title">📞 Inbound Receptionist</h2>
              <p class="card-desc">Experience how the exact same agent answers incoming customer calls 24/7 on the first ring.</p>
            </div>
            <div class="field">
              <label for="inb-agent">Choose Agent to Answer</label>
              <select class="select" id="inb-agent">${agentOptions}</select>
            </div>
            <div class="callout callout-info">
              <span>🛡️</span>
              <span>Caller memory is <strong>${s.settings.callerMemory ? "ON" : "OFF"}</strong>. Repeat callers are greeted personally, and opt-outs automatically block future calls across all channels.</span>
            </div>
            <button type="button" class="btn btn-success btn-block" id="btn-sim-inbound">🎧 Simulate Incoming Call (Free)</button>
          </section>
        </div>

        <!-- Bulk CSV Campaign Uploader -->
        <section class="card stack-md">
          <div class="card-header" style="margin-bottom:0">
            <div>
              <h2 class="card-title">📋 Bulk List / CSV Campaign</h2>
              <p class="card-desc">Upload a CSV file or paste names &amp; phone numbers. Do-Not-Call numbers are skipped automatically.</p>
            </div>
            <button type="button" class="btn btn-sm" id="btn-sample-csv">⬇ Download Sample CSV</button>
          </div>
          <div class="grid-2">
            <div class="stack-sm">
              <div class="field">
                <label for="cmp-name">Campaign Name</label>
                <input class="input" id="cmp-name" value="Follow-up Call List" />
              </div>
              <div class="field">
                <label for="cmp-agent">Use Agent</label>
                <select class="select" id="cmp-agent">${agentOptions}</select>
              </div>
              <div class="field">
                <label for="cmp-file">Upload CSV File (optional)</label>
                <input type="file" id="cmp-file" accept=".csv,.txt" class="input" />
              </div>
            </div>
            <div class="field">
              <label for="cmp-paste">Or paste contacts directly (one per line: Name, Phone)</label>
              <textarea class="textarea" id="cmp-paste" style="min-height:145px" placeholder="Rahul Sharma, +919820011223&#10;Lakshmi Devi, +919848011224&#10;9811099887"></textarea>
            </div>
          </div>
          <div class="row-wrap">
            <button type="button" class="btn btn-primary" id="btn-import-csv">Import to Waiting Queue</button>
            <span style="font-size:0.82rem;color:var(--text-muted)">DNC blocked automatically: ${myDnc.length} number(s) protected.</span>
          </div>
        </section>

        <!-- Active Queue & Campaigns -->
        <section class="card stack-md">
          <div class="card-header" style="margin-bottom:0">
            <div>
              <h2 class="card-title">Waiting Queue (${pendingLeads.length})</h2>
              <p class="card-desc">Click Call on any contact to run a free live call session and auto-log results into your Inbox.</p>
            </div>
            ${pendingLeads.length ? `<button type="button" class="btn btn-primary btn-sm" id="btn-call-next">▶ Call Next in Queue</button>` : ""}
          </div>
          ${pendingLeads.length ? `
            <div class="table-wrap">
              <table>
                <thead>
                  <tr><th>Name</th><th>Phone</th><th>Agent</th><th>Source</th><th>Action</th></tr>
                </thead>
                <tbody>
                  ${pendingLeads.map((l) => `
                    <tr>
                      <td><strong>${esc(l.name)}</strong></td>
                      <td>${esc(l.phone)}</td>
                      <td>${esc(l.agentName)}</td>
                      <td><span class="badge badge-neutral">${esc(l.source || "List")}</span></td>
                      <td>
                        <div class="row" style="gap:6px">
                          <button type="button" class="btn btn-primary btn-sm" data-call-lead="${esc(l.id)}">Call</button>
                          <button type="button" class="btn btn-ghost btn-sm" data-dnc-phone="${esc(l.phone)}">Block</button>
                        </div>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          ` : `<div class="empty-state"><div class="empty-icon">✅</div>Your waiting queue is clear! Add a lead or upload a CSV above.</div>`}
        </section>

        <!-- Campaign History -->
        ${myCampaigns.length ? `
          <section class="card stack-sm">
            <h3 class="card-title">Recent Campaigns</h3>
            ${myCampaigns.map((c) => {
              const pct = c.total ? Math.min(100, Math.round((c.called / c.total) * 100)) : 0;
              return `
                <div style="padding:12px;border:1px solid var(--border);border-radius:var(--radius-sm)">
                  <div class="row-between" style="margin-bottom:8px">
                    <div>
                      <strong>${esc(c.name)}</strong>
                      <div style="font-size:0.8rem;color:var(--text-muted)">${c.called} / ${c.total} called · ${c.booked || 0} booked</div>
                    </div>
                    <span class="badge badge-info">${pct}%</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                </div>
              `;
            }).join("")}
          </section>
        ` : ""}
      </div>
    `;
  }

  /* ============================================================
     TAB 4: INBOX (WhatsApp-Simple Split View)
     ============================================================ */
  function renderInbox() {
    const s = VD.state;
    const myLeads = VD.currentLeads();
    const filter = s.ui.inboxFilter || "all";
    const q = (s.ui.searchQuery || "").toLowerCase().trim();

    const filtered = myLeads
      .filter((l) => filter === "all" || l.outcome === filter)
      .filter((l) => !q || `${l.name} ${l.phone} ${l.summary} ${l.agentName}`.toLowerCase().includes(q))
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

    let selected = filtered.find((l) => l.id === s.ui.selectedLeadId) || filtered[0] || null;
    if (selected) s.ui.selectedLeadId = selected.id;

    const filterChips = [
      { id: "all", label: tr("filterAll") },
      { id: "booked", label: getOutcomeLabel("booked") },
      { id: "hot", label: getOutcomeLabel("hot") },
      { id: "followup", label: getOutcomeLabel("followup") },
      { id: "pending", label: getOutcomeLabel("pending") },
      { id: "dnc", label: getOutcomeLabel("dnc") }
    ];

    const selectedAgent = selected ? VD.getAgent(selected.agentId) : null;
    const waHref = selected ? VD.buildWhatsAppLink(selected, selectedAgent) : "#";
    const gcalHref = selected ? VD.buildGoogleCalendarLink(selected, selectedAgent) : "#";
    const isBlocked = selected ? VD.isDnc(selected.phone) : false;
    const mobileView = s.ui.mobileInboxView === "detail" && selected ? "mobile-view-detail" : "mobile-view-list";

    return `
      <div class="stack-md">
        <div class="page-header" style="margin-bottom:4px">
          <div>
            <h1 class="page-title">${tr("inboxTitle")}</h1>
            <p class="page-subtitle">${tr("inboxSub")}</p>
          </div>
          <div class="header-actions">
            <button type="button" class="btn btn-sm" id="btn-export-csv">${tr("exportCsv")}</button>
          </div>
        </div>

        <div class="chip-bar">
          ${filterChips.map((f) => {
            const count = f.id === "all" ? myLeads.length : myLeads.filter((l) => l.outcome === f.id).length;
            return `<button type="button" class="chip ${filter === f.id ? "active" : ""}" data-inbox-filter="${f.id}">${f.label} (${count})</button>`;
          }).join("")}
        </div>

        <div class="inbox-layout ${mobileView}">
          <div class="inbox-list">
            <div class="inbox-list-head">
              <strong style="font-size:0.86rem;color:var(--text-muted)">${filtered.length} ${tr("chatsCount")}</strong>
            </div>
            <div class="inbox-items">
              ${filtered.length ? filtered.map((l) => {
                const om = OUTCOME_META[l.outcome] || OUTCOME_META.pending;
                return `
                  <button type="button" class="inbox-item ${selected && selected.id === l.id ? "active" : ""}" data-select-lead="${esc(l.id)}">
                    <div class="lead-avatar">${esc(initials(l.name))}</div>
                    <div class="inbox-item-body">
                      <div class="inbox-item-top">
                        <span class="inbox-name">${esc(l.name)}</span>
                        <span class="inbox-time">${esc(VD.formatRelative(l.updatedAt))}</span>
                      </div>
                      <div class="inbox-snippet">${esc(l.summary || "Waiting to call")}</div>
                      <div class="row" style="gap:6px;margin-top:5px">
                        <span class="badge ${om.cls}" style="font-size:0.68rem;padding:2px 7px">${esc(getOutcomeLabel(l.outcome))}</span>
                        <span style="font-size:0.72rem;color:var(--text-soft)">${esc(l.agentName)}</span>
                      </div>
                    </div>
                  </button>
                `;
              }).join("") : `<div class="empty-state">No contacts match this filter.</div>`}
            </div>
          </div>

          <div class="inbox-detail">
            ${selected ? `
              <button type="button" class="btn btn-sm mobile-inbox-back" id="mobile-inbox-back-btn">${tr("backToInbox")}</button>
              <div class="row-between" style="align-items:flex-start">
                <div class="row">
                  <div class="lead-avatar" style="width:44px;height:44px;font-size:1rem">${esc(initials(selected.name))}</div>
                  <div>
                    <h2 style="margin:0;font-size:1.2rem">${esc(selected.name)}</h2>
                    <div style="font-size:0.84rem;color:var(--text-muted)">${esc(selected.phone)} · ${VD.formatDuration(selected.durationSec)}</div>
                  </div>
                </div>
                <select class="select" style="width:auto;min-width:136px" id="detail-outcome" aria-label="Lead outcome">
                  ${Object.entries(OUTCOME_META).map(([k]) => `<option value="${k}" ${selected.outcome === k ? "selected" : ""}>${esc(getOutcomeLabel(k))}</option>`).join("")}
                </select>
              </div>

              <!-- 1-Click Free Action Buttons -->
              <div class="row-wrap">
                <a class="btn btn-whatsapp btn-sm" href="${waHref}" target="_blank" rel="noopener">${tr("sendWhatsApp")}</a>
                <a class="btn btn-sm" href="${gcalHref}" target="_blank" rel="noopener">${tr("gcalBtn")}</a>
                <button type="button" class="btn btn-sm" id="detail-ics-btn">⬇ .ics</button>
                <a class="btn btn-sm" href="tel:${esc(selected.phone)}">📱 Call</a>
                <button type="button" class="btn btn-primary btn-sm" data-call-lead="${esc(selected.id)}">🎙️ AI Call</button>
                <button type="button" class="btn ${isBlocked ? "btn-success" : "btn-danger"} btn-sm" id="detail-dnc-btn">
                  ${isBlocked ? "✓ Unblock" : "🚫 DNC"}
                </button>
              </div>

              ${selected.audioUrl ? `
                <div class="card" style="padding:12px;background:var(--surface-2)">
                  <div style="font-size:0.78rem;font-weight:700;margin-bottom:6px">Recorded Call Audio (Local)</div>
                  <audio controls src="${esc(selected.audioUrl)}" style="width:100%"></audio>
                </div>
              ` : ""}

              <div class="callout callout-info">
                <span>📝</span>
                <div><strong>Summary:</strong> ${esc(selected.summary || "No call completed yet.")}</div>
              </div>

              ${selected.extracted && Object.keys(selected.extracted).length ? `
                <div>
                  <div style="font-size:0.78rem;font-weight:700;color:var(--text-soft);text-transform:uppercase;margin-bottom:8px">Captured Details</div>
                  <div class="kv-grid">
                    ${Object.entries(selected.extracted).map(([k, v]) => `
                      <div class="kv-card"><div class="kv-key">${esc(k)}</div><div class="kv-val">${esc(v)}</div></div>
                    `).join("")}
                  </div>
                </div>
              ` : ""}

              <div>
                <div style="font-size:0.78rem;font-weight:700;color:var(--text-soft);text-transform:uppercase;margin-bottom:8px">Conversation Transcript</div>
                <div class="transcript-box">
                  ${selected.transcript && selected.transcript.length ? selected.transcript.map((m) => `
                    <div class="bubble ${m.role === "ai" ? "bubble-ai" : "bubble-user"}">
                      <div class="bubble-meta">${m.role === "ai" ? esc(selected.agentName) : esc(selected.name)} · ${esc(m.time || "")}</div>
                      <div>${esc(m.text)}</div>
                    </div>
                  `).join("") : `<div class="empty-state" style="padding:18px">No transcript yet — click "Call with AI" above to start a free conversation!</div>`}
                </div>
              </div>

              <div class="field">
                <label for="detail-notes">Private Team Notes (auto-saved)</label>
                <textarea class="textarea" id="detail-notes" style="min-height:68px" placeholder="Add follow-up notes here...">${esc(selected.notes || "")}</textarea>
              </div>

              <div class="row-between">
                <span style="font-size:0.76rem;color:var(--text-soft)">Updated ${esc(VD.formatRelative(selected.updatedAt))}</span>
                <button type="button" class="btn btn-ghost btn-sm" id="detail-delete-btn" style="color:var(--danger)">Delete Contact</button>
              </div>
            ` : `<div class="empty-state"><div class="empty-icon">💬</div>Select a conversation from the left to view details.</div>`}
          </div>
        </div>
      </div>
    `;
  }

  /* ============================================================
     TAB 5: SETTINGS (Simple Defaults + Optional Advanced Drawer)
     ============================================================ */
  function renderSettings() {
    const st = VD.state.settings;
    const myDnc = VD.currentDncList();
    const activeTenant = VD.getActiveTenant();
    const plan = activeTenant ? VD.getPlan(activeTenant.plan) : VD.PLANS[0];
    const adminWaDigits = String(VD.normalizePhone(VD.state.platform.supportPhone || "+919000000000")).replace(/\D/g, "");
    const topupWa = `https://wa.me/${adminWaDigits}?text=${encodeURIComponent(`Hi Admin, please top up credits for ${activeTenant ? activeTenant.businessName : "my account"} (${activeTenant ? activeTenant.email : ""}).`)}`;
    const sampleCurl = `curl -X POST "${st.webhookUrl || "https://your-webhook.example/lead-intake"}" \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Aman","phone":"+919876543210","source":"Meta Lead Ad"}'`;

    return `
      <div class="stack-lg">
        <div class="page-header">
          <div>
            <h1 class="page-title">${tr("settingsTitle")}</h1>
            <p class="page-subtitle">${tr("settingsSub")}</p>
          </div>
          <div class="header-actions">
            <button type="button" class="btn btn-danger btn-sm" id="st-signout-btn">${tr("signOut")}</button>
          </div>
        </div>

        ${activeTenant ? `
          <section class="card stack-sm" style="border-color:var(--primary-border);background:var(--primary-soft)">
            <div class="row-between">
              <div>
                <div style="font-size:0.78rem;font-weight:700;color:var(--primary);text-transform:uppercase">My Plan &amp; Wallet</div>
                <h2 class="card-title" style="margin-top:2px">${esc(activeTenant.businessName)} · ${esc(plan.name)}</h2>
                <div style="font-size:0.86rem;color:var(--text-muted);margin-top:2px">
                  Credits: <strong>₹${Number(activeTenant.credits || 0).toLocaleString("en-IN")}</strong> · Calls used: <strong>${activeTenant.totalCalls || 0}</strong> · Rate: <strong>₹${VD.state.platform.ratePerMin || plan.ratePerMin}/min</strong> (browser tests ₹0)
                </div>
              </div>
              <a class="btn btn-whatsapp btn-sm" href="${topupWa}" target="_blank" rel="noopener">💬 Request Top-Up</a>
            </div>
          </section>
        ` : ""}

        <section class="card stack-md">
          <h2 class="card-title">Smart Everyday Defaults (All Free)</h2>
          <div class="grid-2">
            <div class="field">
              <label for="st-biz">Your Business Name</label>
              <input class="input" id="st-biz" value="${esc(st.businessName)}" />
            </div>
            <div class="field">
              <label for="st-cc">Default Country Code</label>
              <input class="input" id="st-cc" value="${esc(st.defaultCountryCode)}" placeholder="+91" />
            </div>
          </div>

          <div class="grid-2">
            <div class="field">
              <label for="st-win-start">Allowed Calling Hours — Start</label>
              <input class="input" type="time" id="st-win-start" value="${esc(st.callingWindowStart)}" />
            </div>
            <div class="field">
              <label for="st-win-end">Allowed Calling Hours — End</label>
              <input class="input" type="time" id="st-win-end" value="${esc(st.callingWindowEnd)}" />
            </div>
          </div>

          <div class="stack-sm">
            <div class="toggle-row">
              <div>
                <div class="toggle-title">Caller Memory</div>
                <div class="toggle-sub">Remember past calls and preferences automatically (ON by default).</div>
              </div>
              <label class="switch"><input type="checkbox" id="st-memory" ${st.callerMemory ? "checked" : ""} /><span class="switch-slider"></span></label>
            </div>
            <div class="toggle-row">
              <div>
                <div class="toggle-title">Auto-Reschedule on "Call Me Later"</div>
                <div class="toggle-sub">Politely mark busy callers for follow-up instead of dropping them.</div>
              </div>
              <label class="switch"><input type="checkbox" id="st-resched" ${st.autoReschedule ? "checked" : ""} /><span class="switch-slider"></span></label>
            </div>
            <div class="toggle-row">
              <div>
                <div class="toggle-title">Global Do-Not-Call Protection</div>
                <div class="toggle-sub">Blocks opted-out numbers across <strong>BOTH Bulk Lists AND Instant Calls</strong>.</div>
              </div>
              <label class="switch"><input type="checkbox" id="st-dnc" ${st.globalDncEnabled ? "checked" : ""} /><span class="switch-slider"></span></label>
            </div>
            <div class="toggle-row">
              <div>
                <div class="toggle-title">Record Microphone Audio on Test Calls</div>
                <div class="toggle-sub">Saves local playback inside Inbox for this session (stays 100% on your device).</div>
              </div>
              <label class="switch"><input type="checkbox" id="st-record" ${st.recordMicAudio ? "checked" : ""} /><span class="switch-slider"></span></label>
            </div>
          </div>

          <div class="row-wrap">
            <button type="button" class="btn btn-primary" id="st-save-basic">Save Settings</button>
          </div>
        </section>

        <!-- Global Do-Not-Call Manager -->
        <section class="card stack-md">
          <div class="card-header" style="margin-bottom:0">
            <div>
              <h2 class="card-title">🚫 Global Do-Not-Call List (${myDnc.length})</h2>
              <p class="card-desc">Numbers here can never be called by any agent or campaign in this workspace.</p>
            </div>
          </div>
          <div class="row-wrap">
            <input class="input" id="dnc-add-input" style="max-width:260px" placeholder="+9198XXXXXXXX" />
            <button type="button" class="btn btn-danger btn-sm" id="dnc-add-btn">Add to DNC</button>
          </div>
          <div class="stack-sm">
            ${myDnc.length ? myDnc.map((e) => `
              <div class="toggle-row">
                <div>
                  <strong>${esc(e.phone)}</strong>
                  <div class="toggle-sub">${esc(e.reason)} · ${esc(VD.formatRelative(e.addedAt))}</div>
                </div>
                <button type="button" class="btn btn-sm" data-undnc="${esc(e.phone)}">Remove</button>
              </div>
            `).join("") : `<div style="color:var(--text-muted);font-size:0.88rem">No blocked numbers yet.</div>`}
          </div>
        </section>

        <!-- Data & Backup -->
        <section class="card stack-sm">
          <h2 class="card-title">Your Data (100% Private, Stored in Your Browser)</h2>
          <p class="card-desc">Export anytime, wipe sample demo contacts, or restore defaults.</p>
          <div class="row-wrap" style="margin-top:8px">
            <button type="button" class="btn btn-sm" id="btn-export-json">⬇ Backup JSON</button>
            <button type="button" class="btn btn-sm" id="btn-export-csv-s">⬇ Export Leads CSV</button>
            <button type="button" class="btn btn-sm" id="btn-clear-samples">Clear Sample Leads</button>
            <button type="button" class="btn btn-danger btn-sm" id="btn-reset-demo">Reset Demo Data</button>
          </div>
        </section>

        <!-- Hidden-by-default Advanced Drawer (Keeps main UI peaceful!) -->
        <details class="drawer">
          <summary>🔧 Advanced: Connect Free Cloud AI, Webhooks &amp; India Compliance</summary>
          <div class="drawer-body stack-lg">
            <div class="callout callout-success">
              <span>✨</span>
              <span><strong>Optional!</strong> Everything works 100% free without keys using the built-in AI &amp; browser voice engine. Add any free-tier key below to make replies even smarter (auto-falls back to built-in AI if offline).</span>
            </div>

            <div class="stack-sm">
              <h3 class="card-title">1. Free AI Brain Provider</h3>
              <div class="grid-2">
                <div class="field">
                  <label for="adv-provider">AI Engine</label>
                  <select class="select" id="adv-provider">
                    <option value="builtin" ${st.aiProvider === "builtin" ? "selected" : ""}>Free Built-in AI (Zero keys, offline)</option>
                    <option value="gemini" ${st.aiProvider === "gemini" ? "selected" : ""}>Google Gemini API (Free tier key)</option>
                    <option value="groq" ${st.aiProvider === "groq" ? "selected" : ""}>Groq API (Ultra-fast free tier)</option>
                    <option value="openrouter" ${st.aiProvider === "openrouter" ? "selected" : ""}>OpenRouter (:free models)</option>
                    <option value="ollama" ${st.aiProvider === "ollama" ? "selected" : ""}>Local Ollama (100% free on PC)</option>
                  </select>
                </div>
                <div class="field">
                  <label for="adv-model">Model Name (optional)</label>
                  <input class="input" id="adv-model" value="${esc(st.aiModel)}" placeholder="e.g., gemini-2.5-flash / llama-3.1-8b-instant" />
                </div>
              </div>
              <div class="grid-2">
                <div class="field">
                  <label for="adv-key">API Key (stored only in your browser)</label>
                  <input class="input" type="password" id="adv-key" value="${esc(st.aiApiKey)}" placeholder="Leave blank for Built-in AI or Ollama" />
                </div>
                <div class="field">
                  <label for="adv-ollama">Ollama Endpoint (if using Ollama)</label>
                  <input class="input" id="adv-ollama" value="${esc(st.ollamaEndpoint)}" placeholder="http://localhost:11434" />
                </div>
              </div>
              <div class="field-hint">
                Free keys:
                <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener">Google AI Studio (Gemini)</a> ·
                <a href="https://console.groq.com/keys" target="_blank" rel="noopener">Groq Console</a> ·
                <a href="https://openrouter.ai/keys" target="_blank" rel="noopener">OpenRouter</a> ·
                <a href="https://ollama.com" target="_blank" rel="noopener">Ollama (local)</a>
              </div>
            </div>

            <div class="stack-sm">
              <h3 class="card-title">2. Post-Call Webhook (Zapier, Make, n8n, Pabbly, Google Sheets)</h3>
              <div class="grid-2">
                <div class="field">
                  <label for="adv-wh-url">Webhook URL</label>
                  <input class="input" id="adv-wh-url" value="${esc(st.webhookUrl)}" placeholder="https://hook.eu2.make.com/..." />
                </div>
                <div class="field">
                  <label for="adv-wh-sec">Optional Secret Header (X-VaniDesk-Secret)</label>
                  <input class="input" id="adv-wh-sec" value="${esc(st.webhookSecret)}" placeholder="my-secret" />
                </div>
              </div>
              <div class="row-wrap">
                <button type="button" class="btn btn-primary btn-sm" id="adv-save-btn">Save Advanced Settings</button>
                <button type="button" class="btn btn-sm" id="adv-test-wh-btn">Send Test Webhook</button>
              </div>
              <div class="code-block">${esc(sampleCurl)}</div>
              ${VD.state.webhookLogs.length ? `
                <div style="font-size:0.8rem;color:var(--text-muted)">
                  <strong>Recent Webhook Logs:</strong>
                  ${VD.state.webhookLogs.slice(0, 4).map((w) => `<div>• ${esc(w.event)} → ${esc(w.status)} (${esc(VD.formatRelative(w.at))})</div>`).join("")}
                </div>
              ` : ""}
            </div>

            <div class="stack-sm">
              <h3 class="card-title">3. Ready for Real Indian Phone Numbers? (TRAI Compliance Guide)</h3>
              <div class="callout callout-warning">
                <span>⚖️</span>
                <div>
                  When moving from <strong>free browser voice calls</strong> to real outbound Indian PSTN phone calls:
                  <br>• Use <strong>140-series</strong> numbers for promotional/sales calls (with DND scrubbing).
                  <br>• Use <strong>160-series</strong> (<code>1600</code> BFSI/Gov, <code>1601</code> non-BFSI) for service &amp; transactional calls.
                  <br>• Avoid standard 10-digit SIMs for automated campaigns. Recommended India-friendly carriers: <strong>Vobiz</strong>, <strong>Exotel</strong>, or <strong>Plivo India</strong>.
                  <br>• For ultra-natural Indic voices beyond browser TTS, plug in <strong>Sarvam AI</strong> or <strong>Cartesia</strong> starter tiers in your backend layer (e.g., <code>LiveKit Agents</code> or <code>Pipecat</code> hosted in Mumbai).
                </div>
              </div>
            </div>
          </div>
        </details>
      </div>
    `;
  }

  /* ============================================================
     GUIDED 3-STEP AGENT BUILDER / EDITOR MODAL
     ============================================================ */
  function openAgentWizard(existingAgent, presetTemplate) {
    const isEdit = Boolean(existingAgent);
    const tpl = presetTemplate || null;
    const draft = existingAgent
      ? JSON.parse(JSON.stringify(existingAgent))
      : {
          id: VD.uid("ag"),
          tenantId: VD.getActiveTenantId(),
          icon: tpl ? tpl.icon : "🤖",
          name: tpl ? tpl.personaName : "Priya",
          role: tpl ? tpl.name : "Sales & Support Assistant",
          businessName: VD.state.settings.businessName || (tpl ? tpl.businessName : "My Business"),
          language: tpl ? tpl.language : "en-IN",
          voiceName: "",
          voiceRate: 1.0,
          voicePitch: 1.0,
          ambient: "call_center",
          ambientVolume: 0.14,
          status: "live",
          channels: { instant: true, bulk: true, inbound: true },
          strictness: 3,
          goal: tpl ? tpl.goal : "Greet callers warmly, answer questions, and book a quick follow-up or appointment.",
          greeting: tpl ? tpl.greeting : "Hello! Thanks for reaching out. Is this a good time for a quick minute?",
          questions: tpl ? [...tpl.questions] : ["How can I help you today?", "When is a good time to follow up?"],
          facts: tpl && tpl.faqs ? tpl.faqs.map((f) => f.a) : [],
          faqs: tpl ? JSON.parse(JSON.stringify(tpl.faqs)) : [],
          whatsappTemplate: tpl ? tpl.whatsappTemplate : "Hi {{name}}, thanks for speaking with {{agent}} from {{business}}! Reply here anytime.",
          suggestions: [],
          updatedAt: new Date().toISOString()
        };

    let step = 1;

    function renderStep() {
      const voices = VD.listVoices();
      const body = `
        <div class="stepper">
          <div class="step-pill ${step === 1 ? "active" : step > 1 ? "done" : ""}">1. Goal &amp; Identity</div>
          <div class="step-pill ${step === 2 ? "active" : step > 2 ? "done" : ""}">2. Language &amp; Voice</div>
          <div class="step-pill ${step === 3 ? "active" : ""}">3. Script &amp; FAQs</div>
        </div>

        ${step === 1 ? `
          <div class="stack-md">
            <div class="grid-2">
              <div class="field">
                <label for="wz-name">Agent Name</label>
                <input class="input" id="wz-name" value="${esc(draft.name)}" placeholder="Meera / Rohan" />
              </div>
              <div class="field">
                <label for="wz-icon">Friendly Icon (emoji)</label>
                <input class="input" id="wz-icon" value="${esc(draft.icon)}" />
              </div>
            </div>
            <div class="grid-2">
              <div class="field">
                <label for="wz-biz">Business Name</label>
                <input class="input" id="wz-biz" value="${esc(draft.businessName)}" />
              </div>
              <div class="field">
                <label for="wz-role">Job Title</label>
                <input class="input" id="wz-role" value="${esc(draft.role)}" />
              </div>
            </div>
            <div class="field">
              <label for="wz-goal">What should this agent achieve? (plain words)</label>
              <textarea class="textarea" id="wz-goal">${esc(draft.goal)}</textarea>
            </div>
            <div>
              <div style="font-size:0.84rem;font-weight:700;margin-bottom:8px">One agent works on all channels you enable:</div>
              <div class="row-wrap">
                <label class="chip ${draft.channels.instant ? "active" : ""}" style="cursor:pointer"><input type="checkbox" id="wz-ch-instant" ${draft.channels.instant ? "checked" : ""} style="margin-right:6px" />⚡ Instant Leads</label>
                <label class="chip ${draft.channels.bulk ? "active" : ""}" style="cursor:pointer"><input type="checkbox" id="wz-ch-bulk" ${draft.channels.bulk ? "checked" : ""} style="margin-right:6px" />📋 Bulk Lists</label>
                <label class="chip ${draft.channels.inbound ? "active" : ""}" style="cursor:pointer"><input type="checkbox" id="wz-ch-inbound" ${draft.channels.inbound ? "checked" : ""} style="margin-right:6px" />📞 Inbound Calls</label>
              </div>
            </div>
          </div>
        ` : ""}

        ${step === 2 ? `
          <div class="stack-md">
            <div class="field">
              <label for="wz-lang">Primary Language (supports code-switching!)</label>
              <select class="select" id="wz-lang">
                ${VD.LANGUAGES.map((l) => `<option value="${l.code}" ${draft.language === l.code ? "selected" : ""}>${esc(l.native)}</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label for="wz-voice">Browser Voice (100% Free Built-in TTS)</label>
              <select class="select" id="wz-voice">
                <option value="">Auto-pick best voice for language</option>
                ${voices.map((v) => `<option value="${esc(v.name)}" ${draft.voiceName === v.name ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("")}
              </select>
              <div class="row-wrap" style="margin-top:6px">
                <button type="button" class="btn btn-sm" id="wz-preview-voice">🔊 Hear 3-Second Preview</button>
              </div>
            </div>
            <div class="grid-2">
              <div class="field">
                <label for="wz-ambient">Background Sound (Synthesized Free)</label>
                <select class="select" id="wz-ambient">
                  ${VD.AMBIENT_MODES.map((m) => `<option value="${m.id}" ${draft.ambient === m.id ? "selected" : ""}>${esc(m.label)} — ${esc(m.desc)}</option>`).join("")}
                </select>
              </div>
              <div class="field">
                <label for="wz-rate">Speaking Speed (${Number(draft.voiceRate || 1).toFixed(2)}×)</label>
                <input type="range" id="wz-rate" min="0.8" max="1.25" step="0.05" value="${draft.voiceRate || 1}" />
              </div>
            </div>
          </div>
        ` : ""}

        ${step === 3 ? `
          <div class="stack-md">
            <div class="field">
              <div class="row-between">
                <label for="wz-greet">Opening Greeting</label>
                <button type="button" class="btn btn-sm" id="wz-enhance-btn">✨ Enhance for Natural Speech (Free)</button>
              </div>
              <textarea class="textarea" id="wz-greet" style="min-height:70px">${esc(draft.greeting)}</textarea>
            </div>
            <div class="field">
              <label for="wz-qs">Questions to Ask (one per line)</label>
              <textarea class="textarea" id="wz-qs">${esc((draft.questions || []).join("\n"))}</textarea>
            </div>
            <div class="field">
              <label for="wz-faqs">Quick FAQs (one per line: <code>keyword = answer</code>)</label>
              <textarea class="textarea" id="wz-faqs" placeholder="price / cost = Plans start from ₹499">${esc((draft.faqs || []).map((f) => `${f.q} = ${f.a}`).join("\n"))}</textarea>
            </div>
            <div class="field">
              <label for="wz-wa">WhatsApp Follow-up Message (Free <code>wa.me</code>)</label>
              <textarea class="textarea" id="wz-wa" style="min-height:66px">${esc(draft.whatsappTemplate)}</textarea>
              <div class="field-hint">Use <code>{{name}}</code>, <code>{{agent}}</code>, and <code>{{business}}</code> for automatic fill-in.</div>
            </div>
          </div>
        ` : ""}
      `;

      const foot = `
        ${step > 1 ? `<button type="button" class="btn" id="wz-back">← Back</button>` : `<button type="button" class="btn btn-ghost" data-close-modal="1">Cancel</button>`}
        ${step < 3
          ? `<button type="button" class="btn btn-primary" id="wz-next">Next →</button>`
          : `<button type="button" class="btn btn-success" id="wz-save">✓ Save &amp; Go Live</button>`}
      `;

      openModal({
        title: isEdit ? `Edit ${draft.name}` : "Create AI Agent (3 Simple Steps)",
        bodyHtml: body,
        footerHtml: foot,
        wide: true
      });

      function captureCurrentStep() {
        if (step === 1) {
          draft.name = (document.getElementById("wz-name").value || draft.name).trim();
          draft.icon = (document.getElementById("wz-icon").value || "🤖").trim();
          draft.businessName = document.getElementById("wz-biz").value.trim();
          draft.role = document.getElementById("wz-role").value.trim();
          draft.goal = document.getElementById("wz-goal").value.trim();
          draft.channels = {
            instant: document.getElementById("wz-ch-instant").checked,
            bulk: document.getElementById("wz-ch-bulk").checked,
            inbound: document.getElementById("wz-ch-inbound").checked
          };
        } else if (step === 2) {
          draft.language = document.getElementById("wz-lang").value;
          draft.voiceName = document.getElementById("wz-voice").value;
          draft.ambient = document.getElementById("wz-ambient").value;
          draft.voiceRate = parseFloat(document.getElementById("wz-rate").value) || 1.0;
        } else if (step === 3) {
          draft.greeting = document.getElementById("wz-greet").value.trim();
          draft.questions = document.getElementById("wz-qs").value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
          draft.faqs = document.getElementById("wz-faqs").value.split(/\r?\n/).map((line) => {
            const idx = line.indexOf("=");
            if (idx < 1) return null;
            return { q: line.slice(0, idx).trim(), a: line.slice(idx + 1).trim() };
          }).filter(Boolean);
          draft.whatsappTemplate = document.getElementById("wz-wa").value.trim();
        }
      }

      const previewBtn = document.getElementById("wz-preview-voice");
      if (previewBtn) {
        previewBtn.addEventListener("click", () => {
          captureCurrentStep();
          const meta = VD.getLanguageMeta(draft.language);
          VD.speak(`${meta.greeting} I am ${draft.name} from ${draft.businessName}.`, {
            lang: draft.language,
            voiceName: draft.voiceName,
            rate: draft.voiceRate
          });
        });
      }

      const enhBtn = document.getElementById("wz-enhance-btn");
      if (enhBtn) {
        enhBtn.addEventListener("click", () => {
          captureCurrentStep();
          const enhanced = VD.enhanceScriptForLanguage(draft);
          document.getElementById("wz-greet").value = enhanced.greeting;
          document.getElementById("wz-qs").value = enhanced.questions.join("\n");
          toast("Enhanced greeting & questions for natural tone (free!)", "success");
        });
      }

      const backBtn = document.getElementById("wz-back");
      if (backBtn) backBtn.addEventListener("click", () => { captureCurrentStep(); step--; renderStep(); });

      const nextBtn = document.getElementById("wz-next");
      if (nextBtn) nextBtn.addEventListener("click", () => { captureCurrentStep(); step++; renderStep(); });

      const saveBtn = document.getElementById("wz-save");
      if (saveBtn) {
        saveBtn.addEventListener("click", () => {
          captureCurrentStep();
          draft.status = "live";
          draft.updatedAt = new Date().toISOString();
          if (isEdit) {
            const idx = VD.state.agents.findIndex((a) => a.id === draft.id);
            if (idx >= 0) VD.state.agents[idx] = draft;
          } else {
            VD.state.agents.unshift(draft);
          }
          VD.save();
          closeModal();
          toast(`${draft.name} is saved and live across selected channels!`, "success");
          renderApp();
        });
      }
    }

    renderStep();
  }

  /* ============================================================
     FREE LIVE VOICE CALL STUDIO (Voice Mic + Captions + Type Fallback)
     ============================================================ */
  function openCallStudio({ agentId, lead, mode }) {
    const agent = VD.getAgent(agentId);
    if (!agent) { toast("Please create an agent first.", "error"); return; }

    // Enforce Global DNC across ALL outbound channels (Instant + Bulk!)
    if (lead && mode !== "inbound" && VD.isDnc(lead.phone)) {
      toast(`${lead.phone} is on Global Do-Not-Call and cannot be called.`, "error");
      return;
    }

      const callLead = lead || {
      id: VD.uid("ld"),
      tenantId: VD.getActiveTenantId(),
      name: mode === "inbound" ? "Incoming Caller" : "Test Call (You)",
      phone: "+919800000000",
      source: mode === "inbound" ? "Inbound Simulation" : "Free Browser Test Call",
      channel: mode || "test",
      agentId: agent.id,
      agentName: agent.name,
      language: agent.language,
      outcome: "pending",
      summary: "",
      extracted: {},
      durationSec: 0,
      audioUrl: null,
      isSample: false,
      updatedAt: new Date().toISOString(),
      notes: "",
      transcript: []
    };

    const transcript = [];
    const newSuggestions = [];
    let stepIndex = 0;
    let startedAt = Date.now();
    let timerHandle = null;
    let isSpeaking = false;
    let isListening = false;
    let ended = false;
    let explicitOutcome = null;
    let autoListen = VD.voiceSupport.stt;
    let ambientOn = agent.ambient !== "quiet";
    let isRecording = false;

    const memoryNote = VD.state.settings.callerMemory && lead && lead.summary
      ? lead.summary
      : "";

    const bodyHtml = `
      <div class="stack-md">
        <div class="call-stage">
          <div class="call-orb" id="cs-orb">${esc(agent.icon || "🤖")}</div>
          <div style="font-weight:800;font-size:1.15rem">${esc(agent.name)} · ${esc(agent.businessName)}</div>
          <div class="call-status-text" id="cs-status">Connecting free voice call...</div>
          <div class="call-timer" id="cs-timer">00:00 · ${esc(VD.getLanguageMeta(agent.language).short)} · ${esc(VD.getProviderLabel())}</div>
          <div class="live-caption" id="cs-caption"></div>
          <div class="row-wrap" style="justify-content:center;margin-top:6px">
            <button type="button" class="btn btn-hero-glass btn-sm" id="cs-mic-btn">🎤 Tap to Speak</button>
            <button type="button" class="btn btn-hero-glass btn-sm" id="cs-interrupt-btn">✋ Interrupt</button>
            <button type="button" class="btn btn-hero-glass btn-sm" id="cs-ambient-btn">${ambientOn ? "🔊 Ambient ON" : "🔇 Ambient OFF"}</button>
          </div>
        </div>

        <div class="transcript-box" id="cs-transcript" style="max-height:220px"></div>

        <form id="cs-type-form" class="row" style="gap:8px">
          <input class="input" id="cs-type-input" placeholder="${VD.voiceSupport.stt ? "Speak with mic above — or type what the caller says..." : "Type what the caller says and press Enter..."}" autocomplete="off" />
          <button type="submit" class="btn btn-primary">Send</button>
        </form>

        <div class="row-wrap" style="gap:6px">
          <span style="font-size:0.74rem;color:var(--text-soft);font-weight:700">QUICK TEST:</span>
          ${agent.language === "te-IN" ? `
            <button type="button" class="chip" data-quick-say="ధర ఎంత? ఎక్కడ ఉంది?">ధర &amp; లోకేషన్</button>
            <button type="button" class="chip" data-quick-say="సరే అండి, శనివారం ఉదయం 11 గంటలకు వస్తాను. WhatsApp లో పంపండి.">శనివారం 11 AM బుక్</button>
            <button type="button" class="chip" data-quick-say="ఇప్పుడు బిజీగా ఉన్నాను, రేపు కాల్ చేయండి.">తర్వాత కాల్ చేయండి</button>
            <button type="button" class="chip" data-quick-say="కాల్ చేయకండి, నా నంబర్ తీసేయండి.">DND టెస్ట్</button>
          ` : `
            <button type="button" class="chip" data-quick-say="What is the price and location?">Ask price &amp; location</button>
            <button type="button" class="chip" data-quick-say="Sounds good! Saturday 11 AM works, send on WhatsApp.">Book Saturday 11 AM</button>
            <button type="button" class="chip" data-quick-say="I am busy right now, call me tomorrow evening.">Busy / Call later</button>
            <button type="button" class="chip" data-quick-say="Please stop calling me, put me on DND.">Test DND opt-out</button>
          `}
        </div>
      </div>
    `;

    const footerHtml = `
      <label class="row" style="margin-right:auto;font-size:0.84rem;color:var(--text-muted);gap:6px;cursor:pointer">
        <input type="checkbox" id="cs-autolisten" ${autoListen ? "checked" : ""} /> Auto-listen after reply
      </label>
      <button type="button" class="btn btn-danger" id="cs-end-btn">End &amp; Save to Inbox</button>
    `;

    function cleanupHardware() {
      if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
      VD.stopSpeaking();
      VD.stopListening();
      VD.stopAmbient();
    }

    activeCallCleanup = cleanupHardware;

    openModal({
      title: mode === "inbound" ? "Live Inbound Call Simulator" : `Free Call Studio — ${callLead.name}`,
      bodyHtml,
      footerHtml,
      wide: true,
      onClose: cleanupHardware
    });

    const orb = document.getElementById("cs-orb");
    const statusEl = document.getElementById("cs-status");
    const timerEl = document.getElementById("cs-timer");
    const capEl = document.getElementById("cs-caption");
    const trEl = document.getElementById("cs-transcript");
    const micBtn = document.getElementById("cs-mic-btn");
    const ambBtn = document.getElementById("cs-ambient-btn");

    function updateUiState(stateText) {
      if (statusEl) statusEl.textContent = stateText;
      if (orb) {
        orb.classList.toggle("speaking", isSpeaking);
        orb.classList.toggle("listening", isListening);
      }
      if (micBtn) micBtn.textContent = isListening ? "⏹ Stop Mic" : "🎤 Tap to Speak";
    }

    function appendMsg(role, text) {
      const now = new Date();
      const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      transcript.push({ role, text, time });
      if (!trEl) return;
      const div = document.createElement("div");
      div.className = `bubble ${role === "ai" ? "bubble-ai" : "bubble-user"}`;
      div.innerHTML = `<div class="bubble-meta">${esc(role === "ai" ? agent.name : callLead.name)} · ${time}</div><div>${esc(text)}</div>`;
      trEl.appendChild(div);
      trEl.scrollTop = trEl.scrollHeight;
    }

    async function speakAi(text, shouldEnd) {
      appendMsg("ai", text);
      isSpeaking = true;
      isListening = false;
      updateUiState(`${agent.name} is speaking...`);
      await VD.speak(text, {
        lang: agent.language,
        voiceName: agent.voiceName,
        rate: agent.voiceRate
      });
      isSpeaking = false;
      if (ended) return;
      if (shouldEnd) {
        await finishCall();
        return;
      }
      updateUiState("Your turn — speak or type below");
      if (autoListen && VD.voiceSupport.stt) {
        beginListening();
      }
    }

    function beginListening() {
      if (ended || isSpeaking) return;
      VD.startListening({
        lang: agent.language,
        onInterim: (txt) => { if (capEl) capEl.textContent = "“" + txt + "”"; },
        onFinal: (txt) => {
          isListening = false;
          if (capEl) capEl.textContent = "";
          handleUserTurn(txt);
        },
        onError: (msg) => {
          isListening = false;
          updateUiState(msg);
        },
        onEnd: () => {
          isListening = false;
          if (!isSpeaking && !ended) updateUiState("Ready — tap mic or type");
        }
      });
      isListening = true;
      updateUiState("Listening... speak naturally");
    }

    async function handleUserTurn(userText) {
      const clean = String(userText || "").trim();
      if (!clean || ended) return;
      VD.stopSpeaking();
      VD.stopListening();
      isSpeaking = false;
      isListening = false;
      appendMsg("user", clean);
      updateUiState(`${agent.name} is thinking...`);

      const res = await VD.generateReply({
        agent,
        history: transcript.slice(0, -1),
        userText: clean,
        stepIndex,
        memoryNote
      });
      if (res.advanceQuestion) stepIndex++;
      if (res.suggestion) newSuggestions.push(res.suggestion);
      if (res.outcome) explicitOutcome = res.outcome;
      await speakAi(res.reply, Boolean(res.endCall));
    }

    async function finishCall() {
      if (ended) return;
      ended = true;
      cleanupHardware();
      let audioUrl = null;
      if (isRecording) audioUrl = await VD.stopRecording();

      const durationSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
      const analysis = VD.analyzeCall(transcript, explicitOutcome);

      callLead.transcript = transcript;
      callLead.durationSec = durationSec;
      callLead.outcome = analysis.outcome;
      callLead.extracted = { ...(callLead.extracted || {}), ...analysis.extracted };
      callLead.summary = analysis.summary;
      callLead.agentId = agent.id;
      callLead.agentName = agent.name;
      callLead.language = agent.language;
      if (audioUrl) callLead.audioUrl = audioUrl;
      callLead.updatedAt = new Date().toISOString();

      const existingIdx = VD.state.leads.findIndex((l) => l.id === callLead.id);
      if (existingIdx >= 0) VD.state.leads[existingIdx] = callLead;
      else VD.state.leads.unshift(callLead);

      const actTenant = VD.getActiveTenant();
      if (actTenant) {
        actTenant.totalCalls = (Number(actTenant.totalCalls) || 0) + 1;
        actTenant.totalMinutes = (Number(actTenant.totalMinutes) || 0) + Math.max(1, Math.round(durationSec / 60));
      }
      VD.logAudit(agent.name + " (AI)", `Completed ${callLead.channel} call with ${callLead.name} (${callLead.outcome})`);

      if (analysis.outcome === "dnc") {
        VD.addDnc(callLead.phone, "Opted out during voice call");
      }

      if (newSuggestions.length) {
        const targetAgent = VD.getAgent(agent.id);
        targetAgent.suggestions = [...new Set([...(targetAgent.suggestions || []), ...newSuggestions])].slice(0, 5);
      }

      VD.state.ui.selectedLeadId = callLead.id;
      VD.save();

      // Fire optional free webhook
      VD.sendWebhook("call.completed", {
        lead: { name: callLead.name, phone: callLead.phone },
        agent: agent.name,
        outcome: callLead.outcome,
        durationSec,
        summary: callLead.summary,
        extracted: callLead.extracted
      });

      toast(`Call saved to Inbox as "${(OUTCOME_META[callLead.outcome] || {}).label || callLead.outcome}"!`, "success");
      closeModal();
      setTab("inbox");
    }

    // Wire Call Studio Controls
    timerHandle = setInterval(() => {
      if (timerEl) {
        timerEl.textContent = `${VD.formatDuration((Date.now() - startedAt) / 1000)} · ${VD.getLanguageMeta(agent.language).short} · ${VD.getProviderLabel()}`;
      }
    }, 1000);

    micBtn.addEventListener("click", () => {
      if (isListening) {
        VD.stopListening();
        isListening = false;
        updateUiState("Mic paused");
      } else {
        VD.stopSpeaking();
        isSpeaking = false;
        beginListening();
      }
    });

    document.getElementById("cs-interrupt-btn").addEventListener("click", () => {
      VD.stopSpeaking();
      isSpeaking = false;
      beginListening();
    });

    ambBtn.addEventListener("click", () => {
      ambientOn = !ambientOn;
      if (ambientOn) VD.startAmbient(agent.ambient === "quiet" ? "call_center" : agent.ambient, agent.ambientVolume || 0.14);
      else VD.stopAmbient();
      ambBtn.textContent = ambientOn ? "🔊 Ambient ON" : "🔇 Ambient OFF";
    });

    document.getElementById("cs-autolisten").addEventListener("change", (e) => {
      autoListen = e.target.checked;
    });

    document.getElementById("cs-type-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = document.getElementById("cs-type-input");
      const val = inp.value.trim();
      if (!val) return;
      inp.value = "";
      handleUserTurn(val);
    });

    document.querySelectorAll("[data-quick-say]").forEach((btn) => {
      btn.addEventListener("click", () => handleUserTurn(btn.dataset.quickSay));
    });

    document.getElementById("cs-end-btn").addEventListener("click", () => finishCall());

    // Start call cleanly!
    (async () => {
      VD.playRingChime();
      if (ambientOn) VD.startAmbient(agent.ambient, agent.ambientVolume || 0.14);
      if (VD.state.settings.recordMicAudio) {
        isRecording = await VD.startRecording();
      }
      setTimeout(() => {
        if (!ended) speakAi(agent.greeting, false);
      }, 650);
    })();
  }

  /* ============================================================
     EVENT WIRING PER TAB
     ============================================================ */
  function bindHomeEvents() {
    const goTest = () => openCallStudio({ agentId: VD.currentAgents()[0]?.id, mode: "test" });
    document.getElementById("home-test-btn")?.addEventListener("click", goTest);
    document.getElementById("tile-test")?.addEventListener("click", goTest);
    document.getElementById("home-new-agent-btn")?.addEventListener("click", () => openAgentWizard(null, null));
    document.getElementById("home-manage-agents")?.addEventListener("click", () => setTab("agents"));
    document.getElementById("tile-list")?.addEventListener("click", () => setTab("calls"));
    document.getElementById("tile-inbox")?.addEventListener("click", () => setTab("inbox"));

    document.querySelectorAll("[data-open-lead]").forEach((btn) => {
      btn.addEventListener("click", () => {
        VD.state.ui.selectedLeadId = btn.dataset.openLead;
        VD.state.ui.mobileInboxView = "detail";
        setTab("inbox");
      });
    });

    document.querySelectorAll("[data-call-agent]").forEach((btn) => {
      btn.addEventListener("click", () => openCallStudio({ agentId: btn.dataset.callAgent, mode: "test" }));
    });

    document.querySelectorAll("[data-fix-suggestion]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ag = VD.getAgent(btn.dataset.fixSuggestion);
        const q = btn.dataset.q;
        ag.suggestions = (ag.suggestions || []).filter((x) => x !== q);
        openAgentWizard(ag, null);
      });
    });
  }

  function bindAgentEvents() {
    document.getElementById("btn-create-agent")?.addEventListener("click", () => openAgentWizard(null, null));

    document.querySelectorAll("[data-call-agent]").forEach((btn) => {
      btn.addEventListener("click", () => openCallStudio({ agentId: btn.dataset.callAgent, mode: "test" }));
    });
    document.querySelectorAll("[data-edit-agent]").forEach((btn) => {
      btn.addEventListener("click", () => openAgentWizard(VD.getAgent(btn.dataset.editAgent), null));
    });
    document.querySelectorAll("[data-toggle-agent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ag = VD.getAgent(btn.dataset.toggleAgent);
        ag.status = ag.status === "live" ? "paused" : "live";
        VD.save();
        toast(`${ag.name} is now ${ag.status === "live" ? "Live" : "Paused"}.`, "success");
        renderApp();
      });
    });
    document.querySelectorAll("[data-enhance-agent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ag = VD.getAgent(btn.dataset.enhanceAgent);
        const enh = VD.enhanceScriptForLanguage(ag);
        ag.greeting = enh.greeting;
        ag.questions = enh.questions;
        VD.save();
        toast(`Enhanced ${ag.name}'s script for natural speech (free!).`, "success");
        renderApp();
      });
    });
    document.querySelectorAll("[data-del-agent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (VD.currentAgents().length <= 1) {
          toast("Keep at least one agent in your workspace.", "error");
          return;
        }
        VD.state.agents = VD.state.agents.filter((a) => a.id !== btn.dataset.delAgent);
        VD.save();
        toast("Agent deleted.");
        renderApp();
      });
    });
    document.querySelectorAll("[data-use-template]").forEach((btn) => {
      const tpl = VD.TEMPLATES.find((t) => t.id === btn.dataset.useTemplate);
      btn.addEventListener("click", () => openAgentWizard(null, tpl));
    });
  }

  function bindCallsEvents() {
    function createLeadFromForm() {
      const name = document.getElementById("il-name").value.trim();
      const phone = VD.normalizePhone(document.getElementById("il-phone").value.trim());
      const agent = VD.getAgent(document.getElementById("il-agent").value);
      const source = document.getElementById("il-source").value.trim() || "Instant Lead";
      if (!name || !phone) { toast("Please enter name and phone number.", "error"); return null; }
      if (VD.isDnc(phone)) {
        toast(`${phone} is on Global Do-Not-Call — blocked automatically!`, "error");
        return null;
      }
      const lead = {
        id: VD.uid("ld"),
        tenantId: VD.getActiveTenantId(),
        name, phone, source,
        channel: "instant",
        agentId: agent.id,
        agentName: agent.name,
        language: agent.language,
        outcome: "pending",
        summary: "Added via Instant Lead intake — ready to call.",
        extracted: {},
        durationSec: 0,
        audioUrl: null,
        isSample: false,
        updatedAt: new Date().toISOString(),
        notes: "",
        transcript: []
      };
      VD.state.leads.unshift(lead);
      VD.save();
      return { lead, agent };
    }

    document.getElementById("instant-lead-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const created = createLeadFromForm();
      if (created) openCallStudio({ agentId: created.agent.id, lead: created.lead, mode: "instant" });
    });

    document.getElementById("il-queue-btn")?.addEventListener("click", () => {
      const created = createLeadFromForm();
      if (created) {
        toast(`Added ${created.lead.name} to Waiting Queue!`, "success");
        renderApp();
      }
    });

    document.getElementById("btn-sim-inbound")?.addEventListener("click", () => {
      const agentId = document.getElementById("inb-agent").value;
      openCallStudio({ agentId, mode: "inbound" });
    });

    document.getElementById("btn-sample-csv")?.addEventListener("click", () => VD.downloadSampleCsv());

    document.getElementById("cmp-file")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById("cmp-paste").value = String(reader.result || "");
        toast(`Loaded ${file.name} — click "Import to Waiting Queue".`);
      };
      reader.readAsText(file);
    });

    document.getElementById("btn-import-csv")?.addEventListener("click", () => {
      const text = document.getElementById("cmp-paste").value;
      const rows = VD.parseCsv(text);
      if (!rows.length) { toast("No valid contacts found. Paste Name, Phone lines or upload CSV.", "error"); return; }
      const cmpName = document.getElementById("cmp-name").value.trim() || "CSV Campaign";
      const agent = VD.getAgent(document.getElementById("cmp-agent").value);

      let added = 0;
      let skippedDnc = 0;
      rows.forEach((r) => {
        if (VD.isDnc(r.phone)) { skippedDnc++; return; }
        VD.state.leads.unshift({
          id: VD.uid("ld"),
          tenantId: VD.getActiveTenantId(),
          name: r.name,
          phone: r.phone,
          source: cmpName,
          channel: "bulk",
          agentId: agent.id,
          agentName: agent.name,
          language: agent.language,
          outcome: "pending",
          summary: `Queued in "${cmpName}".`,
          extracted: {},
          durationSec: 0,
          audioUrl: null,
          isSample: false,
          updatedAt: new Date().toISOString(),
          notes: r.notes || "",
          transcript: []
        });
        added++;
      });

      if (added > 0) {
        VD.state.campaigns.unshift({
          id: VD.uid("cmp"),
          tenantId: VD.getActiveTenantId(),
          name: cmpName,
          agentId: agent.id,
          mode: "bulk",
          status: "active",
          total: added,
          called: 0,
          connected: 0,
          booked: 0,
          createdAt: new Date().toISOString()
        });
      }
      VD.save();
      toast(`Imported ${added} contact(s)` + (skippedDnc ? ` (${skippedDnc} DNC skipped!)` : "!"), "success");
      renderApp();
    });

    document.getElementById("btn-call-next")?.addEventListener("click", () => {
      const next = VD.currentLeads().find((l) => l.outcome === "pending" && !VD.isDnc(l.phone));
      if (!next) { toast("No callable leads left in queue."); return; }
      openCallStudio({ agentId: next.agentId, lead: next, mode: next.channel || "bulk" });
    });

    document.querySelectorAll("[data-call-lead]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const l = VD.currentLeads().find((x) => x.id === btn.dataset.callLead);
        if (l) openCallStudio({ agentId: l.agentId, lead: l, mode: l.channel || "bulk" });
      });
    });

    document.querySelectorAll("[data-dnc-phone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        VD.addDnc(btn.dataset.dncPhone, "Blocked from queue");
        toast(`Blocked ${btn.dataset.dncPhone} across all channels.`, "success");
        renderApp();
      });
    });
  }

  function bindInboxEvents() {
    document.getElementById("btn-export-csv")?.addEventListener("click", () => {
      VD.exportLeadsCsv();
      toast("Downloaded vanidesk-leads.csv!", "success");
    });

    document.querySelectorAll("[data-inbox-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        VD.state.ui.inboxFilter = btn.dataset.inboxFilter;
        VD.save();
        renderApp();
      });
    });

    document.querySelectorAll("[data-select-lead]").forEach((btn) => {
      btn.addEventListener("click", () => {
        VD.state.ui.selectedLeadId = btn.dataset.selectLead;
        VD.state.ui.mobileInboxView = "detail";
        VD.save();
        renderApp();
      });
    });

    document.getElementById("mobile-inbox-back-btn")?.addEventListener("click", () => {
      VD.state.ui.mobileInboxView = "list";
      VD.save();
      renderApp();
    });

    const sel = VD.currentLeads().find((l) => l.id === VD.state.ui.selectedLeadId);
    if (!sel) return;

    document.getElementById("detail-outcome")?.addEventListener("change", (e) => {
      sel.outcome = e.target.value;
      if (sel.outcome === "dnc") VD.addDnc(sel.phone, "Marked DNC in Inbox");
      sel.updatedAt = new Date().toISOString();
      VD.save();
      toast(`Updated status to ${(OUTCOME_META[sel.outcome] || {}).label}.`, "success");
      renderApp();
    });

    document.getElementById("detail-ics-btn")?.addEventListener("click", () => {
      VD.downloadIcsInvite(sel, VD.getAgent(sel.agentId));
      toast("Downloaded calendar invite (.ics)!", "success");
    });

    document.getElementById("detail-dnc-btn")?.addEventListener("click", () => {
      if (VD.isDnc(sel.phone)) {
        VD.removeDnc(sel.phone);
        sel.outcome = "followup";
        toast("Removed from Global DNC.");
      } else {
        VD.addDnc(sel.phone, "Marked Do Not Call in Inbox");
        toast("Added to Global Do-Not-Call across ALL channels!", "success");
      }
      VD.save();
      renderApp();
    });

    document.getElementById("detail-notes")?.addEventListener("change", (e) => {
      sel.notes = e.target.value;
      sel.updatedAt = new Date().toISOString();
      VD.save();
      toast("Notes saved.");
    });

    document.getElementById("detail-delete-btn")?.addEventListener("click", () => {
      VD.state.leads = VD.state.leads.filter((l) => l.id !== sel.id);
      VD.state.ui.selectedLeadId = VD.currentLeads()[0]?.id || null;
      VD.save();
      toast("Contact removed.");
      renderApp();
    });

    document.querySelectorAll("[data-call-lead]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const l = VD.currentLeads().find((x) => x.id === btn.dataset.callLead);
        if (l) openCallStudio({ agentId: l.agentId, lead: l, mode: l.channel || "instant" });
      });
    });
  }

  function bindSettingsEvents() {
    document.getElementById("st-signout-btn")?.addEventListener("click", () => {
      VD.authSignOut();
      renderApp();
    });

    document.getElementById("st-save-basic")?.addEventListener("click", () => {
      const st = VD.state.settings;
      st.businessName = document.getElementById("st-biz").value.trim() || "My Business";
      st.defaultCountryCode = document.getElementById("st-cc").value.trim() || "+91";
      st.callingWindowStart = document.getElementById("st-win-start").value || "09:00";
      st.callingWindowEnd = document.getElementById("st-win-end").value || "21:00";
      st.callerMemory = document.getElementById("st-memory").checked;
      st.autoReschedule = document.getElementById("st-resched").checked;
      st.globalDncEnabled = document.getElementById("st-dnc").checked;
      st.recordMicAudio = document.getElementById("st-record").checked;
      VD.save();
      toast("Settings saved!", "success");
    });

    document.getElementById("dnc-add-btn")?.addEventListener("click", () => {
      const val = document.getElementById("dnc-add-input").value.trim();
      if (!val) return;
      VD.addDnc(val, "Added manually in Settings");
      toast(`Added ${val} to Global DNC.`, "success");
      renderApp();
    });

    document.querySelectorAll("[data-undnc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        VD.removeDnc(btn.dataset.undnc);
        toast("Removed from DNC.");
        renderApp();
      });
    });

    document.getElementById("btn-export-json")?.addEventListener("click", () => {
      VD.downloadFile(JSON.stringify(VD.state, null, 2), "vanidesk-backup.json", "application/json");
      toast("Backup JSON downloaded!", "success");
    });
    document.getElementById("btn-export-csv-s")?.addEventListener("click", () => VD.exportLeadsCsv());
    document.getElementById("btn-clear-samples")?.addEventListener("click", () => {
      VD.clearAllSampleLeads();
      toast("Sample demo leads cleared.");
      renderApp();
    });
    document.getElementById("btn-reset-demo")?.addEventListener("click", () => {
      VD.resetDemoData();
      toast("Demo workspace restored.");
      renderApp();
    });

    document.getElementById("adv-save-btn")?.addEventListener("click", () => {
      const st = VD.state.settings;
      st.aiProvider = document.getElementById("adv-provider").value;
      st.aiModel = document.getElementById("adv-model").value.trim();
      st.aiApiKey = document.getElementById("adv-key").value.trim();
      st.ollamaEndpoint = document.getElementById("adv-ollama").value.trim() || "http://localhost:11434";
      st.webhookUrl = document.getElementById("adv-wh-url").value.trim();
      st.webhookSecret = document.getElementById("adv-wh-sec").value.trim();
      VD.save();
      toast(`Saved! Active brain: ${VD.getProviderLabel()}`, "success");
      renderApp();
    });

    document.getElementById("adv-test-wh-btn")?.addEventListener("click", async () => {
      VD.state.settings.webhookUrl = document.getElementById("adv-wh-url").value.trim();
      VD.state.settings.webhookSecret = document.getElementById("adv-wh-sec").value.trim();
      const res = await VD.sendWebhook("test.ping", { message: "Hello from VaniDesk!" });
      toast(`Webhook result: ${res.status}`, res.status.startsWith("delivered") ? "success" : "error");
      renderApp();
    });
  }

  /* ---------- Main Render ---------- */
  function renderApp() {
    const authRoot = document.getElementById("auth-root");
    const appShell = document.getElementById("app");
    const user = VD.getCurrentUser();

    // 1. Not logged in -> show clean Sign In / Client Signup screen
    if (!user) {
      document.body.classList.toggle("theme-dark", VD.state.ui.theme === "dark");
      appShell.classList.add("hidden");
      authRoot.classList.remove("hidden");
      VD.renderAuthScreen(authRoot, () => renderApp());
      return;
    }

    // 2. Client account pending approval or suspended -> show polite contact-admin screen
    if (user.role !== "admin") {
      const myTenant = VD.getActiveTenant();
      if (!myTenant || myTenant.status !== "active") {
        appShell.classList.add("hidden");
        authRoot.classList.remove("hidden");
        VD.renderAccountBlockedScreen(authRoot, myTenant, () => renderApp());
        return;
      }
    }

    authRoot.classList.add("hidden");
    authRoot.innerHTML = "";
    appShell.classList.remove("hidden");

    // Prevent non-admin users from accessing admin tab
    if (VD.state.ui.tab === "admin" && (!VD.isAdmin() || VD.state.session.impersonating)) {
      VD.state.ui.tab = "home";
    }

    renderNav();
    const main = document.getElementById("main-content");
    const tab = VD.state.ui.tab || (VD.isAdmin() && !VD.state.session.impersonating ? "admin" : "home");
    if (tab === "admin") { main.innerHTML = VD.renderAdminConsole(tr); VD.bindAdminEvents({ openModal, closeModal, toast, renderApp }); }
    else if (tab === "home") { main.innerHTML = renderHome(); bindHomeEvents(); }
    else if (tab === "agents") { main.innerHTML = renderAgents(); bindAgentEvents(); }
    else if (tab === "calls") { main.innerHTML = renderCalls(); bindCallsEvents(); }
    else if (tab === "inbox") { main.innerHTML = renderInbox(); bindInboxEvents(); }
    else if (tab === "settings") { main.innerHTML = renderSettings(); bindSettingsEvents(); }
  }

  function init() {
    // Load browser voices asynchronously
    if (VD.voiceSupport.tts && global.speechSynthesis.onvoiceschanged !== undefined) {
      global.speechSynthesis.onvoiceschanged = () => {};
    }

    const defaultAgent = () => {
      const mine = VD.currentAgents();
      if (VD.state.ui.uiLang === "te") {
        return mine.find((a) => a.language === "te-IN") || mine[0];
      }
      return mine[0];
    };

    document.getElementById("sidebar-signout-btn").addEventListener("click", () => {
      VD.authSignOut();
      renderApp();
    });

    document.getElementById("sidebar-test-btn").addEventListener("click", () => {
      openCallStudio({ agentId: defaultAgent()?.id, mode: "test" });
    });

    document.getElementById("ui-lang-toggle").addEventListener("click", () => {
      VD.state.ui.uiLang = VD.state.ui.uiLang === "te" ? "en" : "te";
      VD.save();
      renderApp();
      toast(VD.state.ui.uiLang === "te" ? "భాష తెలుగులోకి మార్చబడింది!" : "Language switched to English!", "success");
    });

    document.getElementById("theme-toggle").addEventListener("click", () => {
      VD.state.ui.theme = VD.state.ui.theme === "dark" ? "light" : "dark";
      VD.save();
      renderNav();
    });

    document.getElementById("accessibility-toggle").addEventListener("click", () => {
      VD.state.ui.largeText = !VD.state.ui.largeText;
      VD.save();
      renderNav();
      toast(VD.state.ui.largeText ? "Large easy-read text ON" : "Standard text size");
    });

    document.getElementById("global-search").addEventListener("input", (e) => {
      VD.state.ui.searchQuery = e.target.value;
      if (VD.state.ui.tab === "home" && e.target.value.trim()) {
        VD.state.ui.tab = "inbox";
      }
      renderApp();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const root = document.getElementById("modal-root");
        if (!root.classList.contains("hidden")) closeModal();
      }
    });

    renderApp();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(window);
