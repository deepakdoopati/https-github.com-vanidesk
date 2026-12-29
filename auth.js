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

  /**
   * Renders the full-screen clean Sign In / Client Signup gate
   */
  VD.renderAuthScreen = function (container, onDone) {
    const isTe = VD.state.ui.uiLang === "te";
    let mode = "signin"; // signin | signup
    let errorMsg = "";

    function paint() {
      const brand = esc(VD.state.platform.brandName || "VaniDesk");
      const allowSignup = VD.state.platform.allowSelfSignup !== false;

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
