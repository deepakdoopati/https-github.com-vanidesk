/* ============================================================
   VaniDesk — Admin Console Module
   Manage Client Accounts, Plans, Credits, Approval, Impersonation, Audit Log & Branding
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

  VD.renderAdminConsole = function (tr) {
    const sub = VD.state.ui.adminSubTab || "clients";
    const tenants = VD.state.tenants;
    const activeCount = tenants.filter((t) => t.status === "active").length;
    const pendingCount = tenants.filter((t) => t.status === "pending").length;
    const totalCalls = tenants.reduce((sum, t) => sum + (Number(t.totalCalls) || 0), 0);
    const estMrr = tenants
      .filter((t) => t.status === "active")
      .reduce((sum, t) => sum + (VD.getPlan(t.plan).priceMonthly || 0), 0);

    const p = VD.state.platform;

    return `
      <div class="stack-md">
        <div class="page-header" style="margin-bottom:4px">
          <div>
            <h1 class="page-title">👑 ${tr("adminTitle")}</h1>
            <p class="page-subtitle">${tr("adminSub")}</p>
          </div>
          <div class="header-actions">
            <button type="button" class="btn btn-primary" id="adm-add-client-btn">＋ Add New Client</button>
          </div>
        </div>

        <div class="grid-4">
          <div class="stat-card">
            <div class="stat-label">🏢 Total Clients</div>
            <div class="stat-value">${tenants.length}</div>
            <div class="stat-hint">${activeCount} active · ${pendingCount} pending</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">💰 Est. Monthly Revenue</div>
            <div class="stat-value" style="color:var(--success)">₹${estMrr.toLocaleString("en-IN")}</div>
            <div class="stat-hint">Active paid subscriptions</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">🤖 Total AI Agents</div>
            <div class="stat-value" style="color:var(--primary)">${VD.state.agents.length}</div>
            <div class="stat-hint">Across all workspaces</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">📞 Total Calls</div>
            <div class="stat-value">${totalCalls}</div>
            <div class="stat-hint">All client workspaces</div>
          </div>
        </div>

        <div class="chip-bar">
          <button type="button" class="chip ${sub === "clients" ? "active" : ""}" data-admin-sub="clients">Clients (${tenants.length})</button>
          <button type="button" class="chip ${sub === "audit" ? "active" : ""}" data-admin-sub="audit">Activity Log (${VD.state.auditLogs.length})</button>
          <button type="button" class="chip ${sub === "settings" ? "active" : ""}" data-admin-sub="settings">Platform Branding &amp; Plans</button>
        </div>

        ${sub === "clients" ? `
          <section class="stack-sm">
            ${tenants.map((t) => {
              const plan = VD.getPlan(t.plan);
              const tAgents = VD.state.agents.filter((a) => a.tenantId === t.id).length;
              const tLeads = VD.state.leads.filter((l) => l.tenantId === t.id).length;
              const badgeCls = t.status === "active" ? "badge-success" : t.status === "pending" ? "badge-warning" : "badge-danger";
              const statusTxt = t.status === "active" ? "● Active" : t.status === "pending" ? "⏳ Pending" : "⏸ Suspended";
              const waDigits = String(VD.normalizePhone(t.phone || "")).replace(/\D/g, "");
              const waHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(`Hi ${t.ownerName}, welcome to ${p.brandName}! Your workspace (${t.businessName}) is ${t.status}.`)}`;
              return `
                <div class="card" style="padding:16px">
                  <div class="row-between" style="align-items:flex-start;gap:12px">
                    <div>
                      <div class="row" style="gap:8px;flex-wrap:wrap">
                        <strong style="font-size:1.05rem">${esc(t.businessName)}</strong>
                        <span class="badge ${badgeCls}">${statusTxt}</span>
                        <span class="badge badge-primary">${esc(plan.name)}</span>
                      </div>
                      <div style="font-size:0.84rem;color:var(--text-muted);margin-top:4px">
                        👤 ${esc(t.ownerName)} · ${esc(t.email)} · ${esc(t.phone || "No phone")}
                      </div>
                      <div class="row-wrap" style="gap:10px;margin-top:8px;font-size:0.82rem;color:var(--text-muted)">
                        <span>💳 Credits: <strong style="color:var(--text)">₹${Number(t.credits || 0).toLocaleString("en-IN")}</strong></span>
                        <span>🤖 Agents: <strong style="color:var(--text)">${tAgents}</strong></span>
                        <span>💬 Leads: <strong style="color:var(--text)">${tLeads}</strong></span>
                        <span>📞 Calls: <strong style="color:var(--text)">${t.totalCalls || 0}</strong></span>
                      </div>
                    </div>

                    <div class="row-wrap" style="gap:6px">
                      <button type="button" class="btn btn-primary btn-sm" data-adm-impersonate="${esc(t.id)}">Open Workspace</button>
                      <button type="button" class="btn btn-sm" data-adm-topup="${esc(t.id)}">+ ₹500</button>
                      ${t.status === "pending"
                        ? `<button type="button" class="btn btn-success btn-sm" data-adm-status="${esc(t.id)}" data-new-status="active">Approve</button>`
                        : t.status === "active"
                          ? `<button type="button" class="btn btn-danger btn-sm" data-adm-status="${esc(t.id)}" data-new-status="suspended">Pause</button>`
                          : `<button type="button" class="btn btn-success btn-sm" data-adm-status="${esc(t.id)}" data-new-status="active">Reactivate</button>`}
                      ${waDigits ? `<a class="btn btn-whatsapp btn-sm" href="${waHref}" target="_blank" rel="noopener">WhatsApp</a>` : ""}
                      <button type="button" class="btn btn-ghost btn-sm" data-adm-delete="${esc(t.id)}" style="color:var(--danger)">Delete</button>
                    </div>
                  </div>
                </div>
              `;
            }).join("")}
          </section>
        ` : ""}

        ${sub === "audit" ? `
          <section class="card stack-sm">
            <h3 class="card-title">Recent Platform Activity</h3>
            ${VD.state.auditLogs.map((l) => `
              <div class="toggle-row" style="padding:10px 12px">
                <div>
                  <strong style="font-size:0.88rem">${esc(l.actor)}</strong>
                  <div class="toggle-sub">${esc(l.action)}</div>
                </div>
                <span style="font-size:0.74rem;color:var(--text-soft);white-space:nowrap">${esc(VD.formatRelative(l.at))}</span>
              </div>
            `).join("")}
          </section>
        ` : ""}

        ${sub === "settings" ? `
          <section class="card stack-md">
            <h3 class="card-title">Platform Branding &amp; Onboarding Settings</h3>
            <div class="grid-2">
              <div class="field">
                <label for="pf-brand">Your Platform / Agency Name</label>
                <input class="input" id="pf-brand" value="${esc(p.brandName)}" />
              </div>
              <div class="field">
                <label for="pf-phone">Admin WhatsApp Support Number</label>
                <input class="input" id="pf-phone" value="${esc(p.supportPhone)}" placeholder="+919000000000" />
              </div>
            </div>
            <div class="grid-2">
              <div class="field">
                <label for="pf-credits">Free Trial Credits for New Clients (₹)</label>
                <input class="input" type="number" id="pf-credits" value="${esc(p.defaultTrialCredits)}" />
              </div>
              <div class="field">
                <label for="pf-rate">Display Calling Rate (₹ / min)</label>
                <input class="input" type="number" step="0.5" id="pf-rate" value="${esc(p.ratePerMin)}" />
              </div>
            </div>
            <div class="field">
              <label for="pf-google-id">Google Sign-In Client ID (Free — optional)</label>
              <input class="input" id="pf-google-id" value="${esc(p.googleClientId || "")}" placeholder="1234567890-abcxyz.apps.googleusercontent.com" />
              <div class="field-hint">Get a free OAuth Client ID from <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener">Google Cloud Console</a> → add your Vercel URL to Authorized JavaScript Origins.</div>
            </div>
            <div class="toggle-row">
              <div>
                <div class="toggle-title">Allow Client Self-Signup</div>
                <div class="toggle-sub">Let new clients register directly from the login page.</div>
              </div>
              <label class="switch"><input type="checkbox" id="pf-signup" ${p.allowSelfSignup ? "checked" : ""} /><span class="switch-slider"></span></label>
            </div>
            <div class="toggle-row">
              <div>
                <div class="toggle-title">Auto-Approve New Free Trials</div>
                <div class="toggle-sub">Turn OFF if you want to manually approve every client before access.</div>
              </div>
              <label class="switch"><input type="checkbox" id="pf-auto" ${p.autoApproveTrial ? "checked" : ""} /><span class="switch-slider"></span></label>
            </div>
            <div class="row-wrap">
              <button type="button" class="btn btn-primary" id="pf-save-btn">Save Platform Settings</button>
            </div>

            <div class="callout callout-info">
              <span>🔒</span>
              <div>
                <strong>Going Live With Paying Clients?</strong> This zero-install version stores all accounts locally in your browser — great for client demos &amp; internal testing. When launching publicly on the internet, connect <strong>Supabase Auth + Postgres Row-Level Security</strong> (free tier) + <strong>Razorpay</strong> so passwords, wallets, and client workspaces live securely on the server.
              </div>
            </div>
          </section>
        ` : ""}
      </div>
    `;
  };

  VD.bindAdminEvents = function ({ openModal, closeModal, toast, renderApp }) {
    document.querySelectorAll("[data-admin-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        VD.state.ui.adminSubTab = btn.dataset.adminSub;
        VD.save();
        renderApp();
      });
    });

    document.getElementById("adm-add-client-btn")?.addEventListener("click", () => {
      openModal({
        title: "Create New Client Account",
        bodyHtml: `
          <form id="adm-new-client-form" class="stack-sm">
            <div class="grid-2" style="gap:10px">
              <div class="field"><label for="nc-biz">Business Name</label><input class="input" id="nc-biz" placeholder="e.g., Apollo Diagnostics" required /></div>
              <div class="field"><label for="nc-owner">Owner Name</label><input class="input" id="nc-owner" placeholder="e.g., Suresh Reddy" required /></div>
            </div>
            <div class="grid-2" style="gap:10px">
              <div class="field"><label for="nc-email">Login Email</label><input class="input" id="nc-email" type="email" placeholder="owner@business.com" required /></div>
              <div class="field"><label for="nc-phone">WhatsApp / Phone</label><input class="input" id="nc-phone" placeholder="9848012345" required /></div>
            </div>
            <div class="grid-2" style="gap:10px">
              <div class="field"><label for="nc-pass">Initial Password</label><input class="input" id="nc-pass" value="Client@123" minlength="6" required /></div>
              <div class="field">
                <label for="nc-plan">Plan</label>
                <select class="select" id="nc-plan">
                  ${VD.PLANS.map((pl) => `<option value="${pl.id}">${esc(pl.name)} — ₹${pl.priceMonthly}/mo</option>`).join("")}
                </select>
              </div>
            </div>
            <div class="field">
              <label for="nc-lang">Default Language</label>
              <select class="select" id="nc-lang">
                ${VD.LANGUAGES.map((l) => `<option value="${l.code}" ${l.code === "te-IN" ? "selected" : ""}>${esc(l.native)}</option>`).join("")}
              </select>
            </div>
          </form>
        `,
        footerHtml: `
          <button type="button" class="btn btn-ghost" data-close-modal="1">Cancel</button>
          <button type="button" class="btn btn-primary" id="nc-save-btn">Create Client</button>
        `
      });

      document.getElementById("nc-save-btn")?.addEventListener("click", () => {
        const biz = document.getElementById("nc-biz").value.trim();
        const owner = document.getElementById("nc-owner").value.trim();
        const email = document.getElementById("nc-email").value.trim().toLowerCase();
        const phone = VD.normalizePhone(document.getElementById("nc-phone").value.trim());
        const pass = document.getElementById("nc-pass").value;
        const planId = document.getElementById("nc-plan").value;
        const lang = document.getElementById("nc-lang").value;

        if (!biz || !owner || !email || pass.length < 6) {
          toast("Fill business, owner, email, and password (min 6 chars).", "error");
          return;
        }
        if (VD.state.users.some((u) => u.email.toLowerCase() === email)) {
          toast("Email already exists.", "error");
          return;
        }
        const adminSession = { ...VD.state.session };
        const res = VD.authSignUp({ businessName: biz, ownerName: owner, email, phone, password: pass, preferredLanguage: lang, planId });
        if (!res.ok) { toast(res.error, "error"); return; }
        // Make admin-created clients immediately active and restore admin session!
        res.tenant.status = "active";
        res.user.status = "active";
        VD.state.session = adminSession;
        VD.logAudit(VD.getCurrentUser().name, `Created active client account: ${biz}`);
        VD.save();
        closeModal();
        toast(`Client "${biz}" created! Login: ${email}`, "success");
        renderApp();
      });
    });

    document.querySelectorAll("[data-adm-impersonate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        VD.openAsClient(btn.dataset.admImpersonate);
        renderApp();
      });
    });

    document.querySelectorAll("[data-adm-topup]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = VD.state.tenants.find((x) => x.id === btn.dataset.admTopup);
        if (!t) return;
        t.credits = (Number(t.credits) || 0) + 500;
        VD.logAudit(VD.getCurrentUser().name, `Added ₹500 credits to ${t.businessName}`);
        VD.save();
        toast(`Added ₹500 to ${t.businessName}!`, "success");
        renderApp();
      });
    });

    document.querySelectorAll("[data-adm-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = VD.state.tenants.find((x) => x.id === btn.dataset.admStatus);
        const nextStatus = btn.dataset.newStatus;
        if (!t) return;
        t.status = nextStatus;
        VD.state.users.forEach((u) => { if (u.tenantId === t.id) u.status = nextStatus; });
        VD.logAudit(VD.getCurrentUser().name, `Set ${t.businessName} status → ${nextStatus}`);
        VD.save();
        toast(`${t.businessName} is now ${nextStatus}.`, "success");
        renderApp();
      });
    });

    document.querySelectorAll("[data-adm-delete]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.dataset.admDelete;
        const t = VD.state.tenants.find((x) => x.id === tid);
        if (!t) return;
        VD.state.tenants = VD.state.tenants.filter((x) => x.id !== tid);
        VD.state.users = VD.state.users.filter((u) => u.tenantId !== tid);
        VD.state.agents = VD.state.agents.filter((a) => a.tenantId !== tid);
        VD.state.leads = VD.state.leads.filter((l) => l.tenantId !== tid);
        VD.state.campaigns = VD.state.campaigns.filter((c) => c.tenantId !== tid);
        VD.state.dncList = VD.state.dncList.filter((d) => d.tenantId !== tid);
        if (VD.state.session.activeTenantId === tid) {
          VD.state.session.activeTenantId = VD.state.tenants[0]?.id || null;
        }
        VD.logAudit(VD.getCurrentUser().name, `Deleted client workspace: ${t.businessName}`);
        VD.save();
        toast(`Deleted ${t.businessName}.`);
        renderApp();
      });
    });

    document.getElementById("pf-save-btn")?.addEventListener("click", () => {
      const p = VD.state.platform;
      p.brandName = document.getElementById("pf-brand").value.trim() || "VaniDesk";
      p.supportPhone = VD.normalizePhone(document.getElementById("pf-phone").value.trim()) || "+919000000000";
      p.defaultTrialCredits = Math.max(0, Number(document.getElementById("pf-credits").value) || 0);
      p.ratePerMin = Math.max(0.5, Number(document.getElementById("pf-rate").value) || 5);
      p.googleClientId = (document.getElementById("pf-google-id").value || "").trim();
      p.allowSelfSignup = document.getElementById("pf-signup").checked;
      p.autoApproveTrial = document.getElementById("pf-auto").checked;
      VD.logAudit(VD.getCurrentUser().name, "Updated platform branding & onboarding settings");
      VD.save();
      toast("Platform settings saved!", "success");
      renderApp();
    });
  };
})(window);
