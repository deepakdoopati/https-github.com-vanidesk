/* ============================================================
   VaniDesk — Auth Module (Admin & Client User Access)
   Sign In · Client Self-Signup · Pending/Suspended Guard · Impersonation
   NOTE: Local browser storage auth is ideal for demos & single-device showcases.
   Plug into Supabase Auth + Postgres RLS before public production billing.
   ============================================================ */
(function (global) {
  const VD = (global.VD = global.VD || {});

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  VD.authSignIn = function (email, password) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const user = VD.state.users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!user) return { ok: false, error: "No account found with this email." };
    if (user.passwordHash !== VD.quickHash(password)) {
      return { ok: false, error: "Incorrect password. Please try again." };
    }
    VD.state.session.userId = user.id;
    VD.state.session.impersonating = false;
    VD.state.session.activeTenantId = user.role === "admin"
      ? (VD.state.tenants[0] && VD.state.tenants[0].id) || null
      : user.tenantId;
    VD.state.ui.tab = user.role === "admin" ? "admin" : "home";
    VD.state.ui.selectedLeadId = null;
    VD.logAudit(user.name, `Signed in (${user.role})`);
    VD.save();
    return { ok: true, user };
  };

  VD.authQuickDemo = function (email) {
    const user = VD.state.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) return { ok: false, error: "Demo account missing." };
    VD.state.session.userId = user.id;
    VD.state.session.impersonating = false;
    VD.state.session.activeTenantId = user.role === "admin"
      ? (VD.state.tenants[0] && VD.state.tenants[0].id) || null
      : user.tenantId;
    VD.state.ui.tab = user.role === "admin" ? "admin" : "home";
    VD.state.ui.selectedLeadId = null;
    VD.logAudit(user.name, `Opened demo session (${user.role})`);
    VD.save();
    return { ok: true, user };
  };

  VD.authSignUp = function ({ businessName, ownerName, email, phone, password, preferredLanguage, planId }) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!businessName || !ownerName || !cleanEmail || !password) {
      return { ok: false, error: "Please fill all required fields." };
    }
    if (password.length < 6) {
      return { ok: false, error: "Password must be at least 6 characters." };
    }
    if (VD.state.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: "An account with this email already exists." };
    }

    const chosenPlan = VD.getPlan(planId || "trial");
    const status = VD.state.platform.autoApproveTrial ? "active" : "pending";
    const tid = VD.uid("tn");
    const uid = VD.uid("usr");
    const lang = preferredLanguage || "te-IN";

    const tenant = {
      id: tid,
      businessName: businessName.trim(),
      ownerName: ownerName.trim(),
      phone: VD.normalizePhone(phone || ""),
      email: cleanEmail,
      plan: chosenPlan.id,
      status,
      credits: chosenPlan.id === "trial" ? (VD.state.platform.defaultTrialCredits || 250) : chosenPlan.includedCredits,
      totalCalls: 0,
      totalMinutes: 0,
      preferredLanguage: lang,
      createdAt: new Date().toISOString()
    };

    const user = {
      id: uid,
      role: "user",
      name: ownerName.trim(),
      email: cleanEmail,
      phone: tenant.phone,
      tenantId: tid,
      passwordHash: VD.quickHash(password),
      status,
      createdAt: new Date().toISOString()
    };

    // Give every new client 1 ready-to-use starter agent in their preferred language!
    const tpl = VD.TEMPLATES.find((t) => t.language === lang) || VD.TEMPLATES[0];
    const starterAgent = {
      id: VD.uid("ag"),
      tenantId: tid,
      icon: tpl.icon,
      name: tpl.personaName,
      role: tpl.name,
      businessName: tenant.businessName,
      language: lang,
      voiceName: "",
      voiceRate: 1.0,
      voicePitch: 1.0,
      ambient: "call_center",
      ambientVolume: 0.12,
      status: "test",
      channels: { instant: true, bulk: true, inbound: true },
      strictness: 3,
      goal: tpl.goal,
      greeting: tpl.greeting.replace(tpl.businessName, tenant.businessName),
      questions: [...tpl.questions],
      facts: tpl.faqs.map((f) => f.a),
      faqs: JSON.parse(JSON.stringify(tpl.faqs)),
      whatsappTemplate: tpl.whatsappTemplate,
      suggestions: [],
      updatedAt: new Date().toISOString()
    };

    VD.state.tenants.unshift(tenant);
    VD.state.users.push(user);
    VD.state.agents.unshift(starterAgent);
    VD.logAudit(ownerName.trim(), `New client signed up: ${businessName.trim()} (${status})`);

    // Sign them in immediately so they can experience the workspace or pending screen
    VD.state.session.userId = user.id;
    VD.state.session.activeTenantId = tid;
    VD.state.session.impersonating = false;
    VD.state.ui.tab = "home";
    VD.state.ui.selectedLeadId = null;
    VD.save();
    return { ok: true, user, tenant };
  };

  VD.authSignOut = function () {
    const u = VD.getCurrentUser();
    if (u) VD.logAudit(u.name, "Signed out");
    VD.state.session.userId = null;
    VD.state.session.activeTenantId = null;
    VD.state.session.impersonating = false;
    VD.state.ui.selectedLeadId = null;
    VD.save();
  };

  VD.openAsClient = function (tenantId) {
    if (!VD.isAdmin()) return;
    const t = VD.state.tenants.find((x) => x.id === tenantId);
    if (!t) return;
    VD.state.session.activeTenantId = t.id;
    VD.state.session.impersonating = true;
    VD.state.ui.tab = "home";
    VD.state.ui.selectedLeadId = null;
    VD.logAudit(VD.getCurrentUser().name, `Opened client workspace: ${t.businessName}`);
    VD.save();
  };

  VD.exitImpersonation = function () {
    if (!VD.isAdmin()) return;
    VD.state.session.impersonating = false;
    VD.state.ui.tab = "admin";
    VD.state.ui.selectedLeadId = null;
    VD.save();
  };

  /* ---------- Free Google Identity Services (OAuth) ---------- */
  function decodeGoogleJwt(token) {
    try {
      const parts = String(token || "").split(".");
      if (parts.length !== 3) return null;
      const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
      const bin = atob(padded);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const jsonStr = new TextDecoder().decode(bytes);
      return JSON.parse(jsonStr);
    } catch (err) {
      console.warn("Could not decode Google token:", err);
      return null;
    }
  }

  VD.authSignInWithGoogle = function (credential) {
    const profile = decodeGoogleJwt(credential);
    if (!profile || !profile.email) {
      return { ok: false, error: "Could not read Google account details. Please try again." };
    }
    if (profile.email_verified === false) {
      return { ok: false, error: "Your Google email is not verified." };
    }

    const cleanEmail = String(profile.email).trim().toLowerCase();
    const displayName = String(profile.name || cleanEmail.split("@")[0]).trim();
    const picture = profile.picture || "";

    // 1. Existing user (Admin or Client) -> sign right in!
    const existing = VD.state.users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (existing) {
      if (picture) existing.picture = picture;
      if (!existing.name) existing.name = displayName;
      existing.authProvider = existing.authProvider || "google";
      VD.state.session.userId = existing.id;
      VD.state.session.impersonating = false;
      VD.state.session.activeTenantId = existing.role === "admin"
        ? (VD.state.tenants[0] && VD.state.tenants[0].id) || null
        : existing.tenantId;
      VD.state.ui.tab = existing.role === "admin" ? "admin" : "home";
      VD.state.ui.selectedLeadId = null;
      VD.logAudit(existing.name, `Signed in with Google (${existing.role})`);
      VD.save();
      return { ok: true, user: existing, isNew: false };
    }

    // 2. Brand-new Google user -> auto-create isolated Client workspace!
    if (VD.state.platform.allowSelfSignup === false) {
      return { ok: false, error: "New client signups are currently paused by the Admin." };
    }

    const lang = VD.state.ui.uiLang === "te" ? "te-IN" : "en-IN";
    const status = VD.state.platform.autoApproveTrial ? "active" : "pending";
    const tid = VD.uid("tn");
    const uid = VD.uid("usr");
    const bizName = `${displayName}'s Business`;

    const tenant = {
      id: tid,
      businessName: bizName,
      ownerName: displayName,
      phone: "",
      email: cleanEmail,
      plan: "trial",
      status,
      credits: VD.state.platform.defaultTrialCredits || 250,
      totalCalls: 0,
      totalMinutes: 0,
      preferredLanguage: lang,
      createdAt: new Date().toISOString()
    };

    const user = {
      id: uid,
      role: "user",
      name: displayName,
      email: cleanEmail,
      phone: "",
      picture,
      authProvider: "google",
      googleSub: profile.sub || "",
      tenantId: tid,
      passwordHash: VD.quickHash(VD.uid("gpw")),
      status,
      createdAt: new Date().toISOString()
    };

    const tpl = VD.TEMPLATES.find((t) => t.language === lang) || VD.TEMPLATES[0];
    const starterAgent = {
      id: VD.uid("ag"),
      tenantId: tid,
      icon: tpl.icon,
      name: tpl.personaName,
      role: tpl.name,
      businessName: bizName,
      language: lang,
      voiceName: "",
      voiceRate: 1.0,
      voicePitch: 1.0,
      ambient: "call_center",
      ambientVolume: 0.12,
      status: "test",
      channels: { instant: true, bulk: true, inbound: true },
      strictness: 3,
      goal: tpl.goal,
      greeting: tpl.greeting.replace(tpl.businessName, bizName),
      questions: [...tpl.questions],
      facts: tpl.faqs.map((f) => f.a),
      faqs: JSON.parse(JSON.stringify(tpl.faqs)),
      whatsappTemplate: tpl.whatsappTemplate,
      suggestions: [],
      updatedAt: new Date().toISOString()
    };

    VD.state.tenants.unshift(tenant);
    VD.state.users.push(user);
    VD.state.agents.unshift(starterAgent);
    VD.logAudit(displayName, `New Google signup: ${cleanEmail} (${status})`);

    VD.state.session.userId = user.id;
    VD.state.session.activeTenantId = tid;
    VD.state.session.impersonating = false;
    VD.state.ui.tab = "home";
    VD.state.ui.selectedLeadId = null;
    VD.save();
    return { ok: true, user, tenant, isNew: true };
  };

  const GOOGLE_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>`;

  /**
   * Renders the full-screen clean Sign In / Client Signup gate
   */
  VD.renderAuthScreen = function (container, onDone) {
    const isTe = VD.state.ui.uiLang === "te";
    let mode = "signin"; // signin | signup
    let errorMsg = "";
    let showGoogleSetup = false;

    function initRealGoogleButton(clientId) {
      const slot = document.getElementById("google-btn-slot");
      if (!slot || !clientId) return;
      if (!global.google || !global.google.accounts || !global.google.accounts.id) {
        // Retry briefly while Google's async script finishes loading
        setTimeout(() => initRealGoogleButton(clientId), 400);
        return;
      }
      try {
        global.google.accounts.id.initialize({
          client_id: clientId,
          callback: (resp) => {
            if (resp && resp.credential) {
              const res = VD.authSignInWithGoogle(resp.credential);
              if (!res.ok) { errorMsg = res.error; paint(); return; }
              if (onDone) onDone();
            }
          }
        });
        slot.innerHTML = "";
        global.google.accounts.id.renderButton(slot, {
          theme: VD.state.ui.theme === "dark" ? "filled_black" : "outline",
          size: "large",
          text: "continue_with",
          shape: "rectangular",
          width: Math.min(380, Math.max(260, slot.clientWidth || 340))
        });
      } catch (err) {
        console.warn("Google button render warning:", err);
      }
    }

    function paint() {
      const brand = esc(VD.state.platform.brandName || "VaniDesk");
      const allowSignup = VD.state.platform.allowSelfSignup !== false;
      const googleClientId = (VD.state.platform.googleClientId || "").trim();

      container.innerHTML = `
        <div class="auth-shell">
          <div class="auth-card">
            <div class="auth-head">
              <div class="row" style="gap:10px">
                <div class="brand-mark">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
                </div>
                <div>
                  <div class="brand-name" style="font-size:1.25rem">${brand}</div>
                  <div class="brand-tag">${isTe ? "AI వాయిస్ కాలింగ్ ప్లాట్‌ఫారమ్" : "AI Voice Calling Platform"}</div>
                </div>
              </div>
              <button type="button" class="lang-toggle" id="auth-lang-btn">${isTe ? "English" : "తెలుగు"}</button>
            </div>

            <div class="auth-tabs">
              <button type="button" class="auth-tab ${mode === "signin" ? "active" : ""}" data-auth-mode="signin">${isTe ? "లాగిన్" : "Sign In"}</button>
              ${allowSignup ? `<button type="button" class="auth-tab ${mode === "signup" ? "active" : ""}" data-auth-mode="signup">${isTe ? "కొత్త ఖాతా" : "Create Client Account"}</button>` : ""}
            </div>

            <!-- Free Sign In with Google -->
            <div class="stack-sm">
              ${googleClientId ? `
                <div id="google-btn-slot" class="google-btn-slot">
                  <button type="button" class="btn btn-google btn-block" disabled>${GOOGLE_SVG}<span>${isTe ? "Google లోడ్ అవుతోంది..." : "Loading Google Sign-In..."}</span></button>
                </div>
              ` : `
                <button type="button" class="btn btn-google btn-block" id="google-setup-trigger">
                  ${GOOGLE_SVG}
                  <span>${isTe ? "Google తో కొనసాగండి (ఉచితం)" : "Continue with Google (Free)"}</span>
                </button>
                ${showGoogleSetup ? `
                  <div class="google-setup-box stack-sm">
                    <div>
                      <strong>One-time free setup (takes 2 mins):</strong><br/>
                      1. Open <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener">Google Cloud Console</a> → <strong>Create Credentials → OAuth client ID → Web application</strong>.<br/>
                      2. Add <code>${esc(global.location.origin)}</code> under <strong>Authorized JavaScript origins</strong>.<br/>
                      3. Paste your free Client ID below (or in <strong>Admin → Platform Branding</strong>):
                    </div>
                    <div class="row" style="gap:6px">
                      <input class="input" id="quick-google-cid" placeholder="123456-xxx.apps.googleusercontent.com" style="font-size:0.82rem;padding:8px 10px" />
                      <button type="button" class="btn btn-primary btn-sm" id="quick-google-save">Save</button>
                    </div>
                  </div>
                ` : ""}
              `}
            </div>

            <div class="auth-divider">${isTe ? "లేదా" : "or"}</div>

            ${errorMsg ? `<div class="callout callout-warning" style="padding:10px 12px;background:var(--danger-soft);border-color:rgba(220,38,38,.3)"><span>⚠️</span><span>${esc(errorMsg)}</span></div>` : ""}

            ${mode === "signin" ? `
              <form id="auth-signin-form" class="stack-sm">
                <div class="field">
                  <label for="au-email">${isTe ? "ఈమెయిల్" : "Email"}</label>
                  <input class="input" id="au-email" type="email" placeholder="you@business.com" required autocomplete="email" />
                </div>
                <div class="field">
                  <label for="au-pass">${isTe ? "పాస్‌వర్డ్" : "Password"}</label>
                  <input class="input" id="au-pass" type="password" placeholder="••••••" required autocomplete="current-password" />
                </div>
                <button type="submit" class="btn btn-primary btn-lg btn-block" style="margin-top:4px">${isTe ? "లోపలికి వెళ్ళండి →" : "Sign In →"}</button>
              </form>
            ` : `
              <form id="auth-signup-form" class="stack-sm">
                <div class="grid-2" style="gap:10px">
                  <div class="field">
                    <label for="su-biz">${isTe ? "బిజినెస్ పేరు" : "Business Name"}</label>
                    <input class="input" id="su-biz" placeholder="e.g., Balaji Motors" required />
                  </div>
                  <div class="field">
                    <label for="su-name">${isTe ? "మీ పేరు" : "Your Name"}</label>
                    <input class="input" id="su-name" placeholder="e.g., Ravi Kumar" required />
                  </div>
                </div>
                <div class="grid-2" style="gap:10px">
                  <div class="field">
                    <label for="su-email">${isTe ? "ఈమెయిల్" : "Email"}</label>
                    <input class="input" id="su-email" type="email" placeholder="ravi@balaji.com" required />
                  </div>
                  <div class="field">
                    <label for="su-phone">${isTe ? "ఫోన్ నంబర్" : "Phone Number"}</label>
                    <input class="input" id="su-phone" placeholder="9848012345" required />
                  </div>
                </div>
                <div class="grid-2" style="gap:10px">
                  <div class="field">
                    <label for="su-lang">${isTe ? "ముఖ్య భాష" : "Preferred Language"}</label>
                    <select class="select" id="su-lang">
                      ${VD.LANGUAGES.map((l) => `<option value="${l.code}" ${l.code === "te-IN" ? "selected" : ""}>${esc(l.native)}</option>`).join("")}
                    </select>
                  </div>
                  <div class="field">
                    <label for="su-pass">${isTe ? "పాస్‌వర్డ్" : "Password (min 6)"}</label>
                    <input class="input" id="su-pass" type="password" placeholder="••••••" minlength="6" required />
                  </div>
                </div>
                <button type="submit" class="btn btn-primary btn-lg btn-block" style="margin-top:4px">${isTe ? "ఉచిత ఖాతా తెరవండి →" : "Create Free Account →"}</button>
              </form>
            `}

            <div class="auth-demo-box">
              <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);margin-bottom:8px">
                ${isTe ? "ఒక క్లిక్‌తో డెమో చూడండి:" : "One-click quick demo access:"}
              </div>
              <div class="row-wrap" style="gap:8px">
                <button type="button" class="btn btn-sm btn-primary" data-demo-email="admin@vanidesk.local">👑 ${isTe ? "అడ్మిన్" : "Admin Console"}</button>
                <button type="button" class="btn btn-sm" data-demo-email="srisai@vanidesk.local">🏡 తెలుగు Client (SriSai)</button>
                <button type="button" class="btn btn-sm" data-demo-email="greennest@vanidesk.local">🏠 Hindi Client (GreenNest)</button>
              </div>
              <div style="font-size:0.72rem;color:var(--text-soft);margin-top:8px">
                Demo login: <code>admin@vanidesk.local</code> / <code>Admin@123</code> · <code>srisai@vanidesk.local</code> / <code>Client@123</code>
              </div>
            </div>
          </div>
        </div>
      `;

      document.getElementById("google-setup-trigger")?.addEventListener("click", () => {
        showGoogleSetup = !showGoogleSetup;
        paint();
      });

      document.getElementById("quick-google-save")?.addEventListener("click", () => {
        const val = (document.getElementById("quick-google-cid").value || "").trim();
        if (!val.includes(".apps.googleusercontent.com")) {
          errorMsg = "Please enter a valid Google Client ID ending in .apps.googleusercontent.com";
          paint();
          return;
        }
        VD.state.platform.googleClientId = val;
        VD.save();
        errorMsg = "";
        showGoogleSetup = false;
        paint();
      });

      if (googleClientId) {
        initRealGoogleButton(googleClientId);
      }

      document.getElementById("auth-lang-btn")?.addEventListener("click", () => {
        VD.state.ui.uiLang = VD.state.ui.uiLang === "te" ? "en" : "te";
        VD.save();
        VD.renderAuthScreen(container, onDone);
      });

      container.querySelectorAll("[data-auth-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mode = btn.dataset.authMode;
          errorMsg = "";
          paint();
        });
      });

      container.querySelectorAll("[data-demo-email]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const res = VD.authQuickDemo(btn.dataset.demoEmail);
          if (res.ok && onDone) onDone();
        });
      });

      document.getElementById("auth-signin-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const res = VD.authSignIn(
          document.getElementById("au-email").value,
          document.getElementById("au-pass").value
        );
        if (!res.ok) { errorMsg = res.error; paint(); return; }
        if (onDone) onDone();
      });

      document.getElementById("auth-signup-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const res = VD.authSignUp({
          businessName: document.getElementById("su-biz").value,
          ownerName: document.getElementById("su-name").value,
          email: document.getElementById("su-email").value,
          phone: document.getElementById("su-phone").value,
          preferredLanguage: document.getElementById("su-lang").value,
          password: document.getElementById("su-pass").value,
          planId: "trial"
        });
        if (!res.ok) { errorMsg = res.error; paint(); return; }
        if (onDone) onDone();
      });
    }

    paint();
  };

  /**
   * Shown when a client account is Pending Approval or Suspended by Admin
   */
  VD.renderAccountBlockedScreen = function (container, tenant, onSignOut) {
    const isPending = tenant && tenant.status === "pending";
    const digits = String(VD.normalizePhone(VD.state.platform.supportPhone || "+919000000000")).replace(/\D/g, "");
    const waText = encodeURIComponent(`Hi Admin, please ${isPending ? "approve" : "reactivate"} my ${VD.state.platform.brandName} account: ${tenant ? tenant.businessName : ""} (${tenant ? tenant.email : ""}).`);
    const waLink = `https://wa.me/${digits}?text=${waText}`;

    container.innerHTML = `
      <div class="auth-shell">
        <div class="auth-card" style="text-align:center;max-width:460px">
          <div style="font-size:2.6rem">${isPending ? "⏳" : "⏸️"}</div>
          <h1 style="margin:6px 0 0;font-size:1.4rem">${isPending ? "Account Pending Approval" : "Account Temporarily Paused"}</h1>
          <p style="color:var(--text-muted);margin:8px 0 18px">
            ${isPending
              ? `Thanks for signing up, <strong>${esc(tenant.businessName)}</strong>! The admin will activate your workspace shortly.`
              : `Your workspace (<strong>${esc(tenant.businessName)}</strong>) is currently paused by the administrator.`}
          </p>
          <div class="stack-sm">
            <a class="btn btn-whatsapp btn-lg btn-block" href="${waLink}" target="_blank" rel="noopener">💬 Contact Admin on WhatsApp</a>
            <button type="button" class="btn btn-block" id="blocked-signout-btn">Sign Out</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById("blocked-signout-btn")?.addEventListener("click", () => {
      VD.authSignOut();
      if (onSignOut) onSignOut();
    });
  };
})(window);
