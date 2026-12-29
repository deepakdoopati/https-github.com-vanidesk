/* ============================================================
   VaniDesk — 100% Free Practical Integrations
   WhatsApp wa.me · Google Calendar / .ics · CSV · Webhooks · DNC Window
   ============================================================ */
(function (global) {
  const VD = (global.VD = global.VD || {});

  VD.renderTemplate = function (tpl, vars) {
    return String(tpl || "").replace(/\{\{(\w+)\}\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ""));
  };

  /**
   * 100% Free WhatsApp Click-to-Chat link (works without Meta Business API!)
   */
  VD.buildWhatsAppLink = function (lead, agent) {
    const digits = String(VD.normalizePhone(lead.phone || "")).replace(/\D/g, "");
    const rawTpl = (agent && agent.whatsappTemplate) || "Hi {{name}}, thanks for speaking with {{business}}! Reply here anytime.";
    const msg = VD.renderTemplate(rawTpl, {
      name: lead.name || "there",
      agent: (agent && agent.name) || "our assistant",
      business: (agent && agent.businessName) || VD.state.settings.businessName || "our team"
    });
    return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
  };

  /**
   * 100% Free Google Calendar quick-add link
   */
  VD.buildGoogleCalendarLink = function (lead, agent) {
    const title = `Follow-up: ${lead.name || "Lead"} (${(agent && agent.businessName) || "VaniDesk"})`;
    const details = `${lead.summary || "Scheduled follow-up call."}\nPhone: ${lead.phone || ""}\nNotes: ${lead.notes || ""}`;
    const start = new Date(Date.now() + 24 * 3600 * 1000);
    start.setHours(11, 0, 0, 0);
    const end = new Date(start.getTime() + 30 * 60000);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&details=${encodeURIComponent(details)}&dates=${fmt(start)}/${fmt(end)}`;
  };

  /**
   * Download universal .ics calendar invite (works in Outlook, Apple, Google)
   */
  VD.downloadIcsInvite = function (lead, agent) {
    const start = new Date(Date.now() + 24 * 3600 * 1000);
    start.setHours(11, 0, 0, 0);
    const end = new Date(start.getTime() + 30 * 60000);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const safe = (s) => String(s || "").replace(/\r?\n/g, "\\n").replace(/,/g, "\\,");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//VaniDesk//Free AI Calling//EN",
      "BEGIN:VEVENT",
      `UID:${VD.uid("evt")}@vanidesk.local`,
      `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${safe(`Follow-up: ${lead.name || "Lead"}`)}`,
      `DESCRIPTION:${safe(`${lead.summary || ""}\nPhone: ${lead.phone || ""}\nAgent: ${(agent && agent.name) || ""}`)}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    VD.downloadFile(ics, `followup-${(lead.name || "lead").toLowerCase().replace(/\W+/g, "-")}.ics`, "text/calendar;charset=utf-8");
  };

  VD.downloadFile = function (content, filename, mime) {
    const blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  /**
   * Robust CSV parser (handles quotes and name/phone columns flexibly)
   */
  VD.parseCsv = function (text) {
    const lines = String(text || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return [];
    const splitRow = (line) => {
      const cols = [];
      let cur = "";
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
          if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
          else inQuotes = !inQuotes;
        } else if (ch === "," && !inQuotes) {
          cols.push(cur.trim());
          cur = "";
        } else {
          cur += ch;
        }
      }
      cols.push(cur.trim());
      return cols;
    };

    const first = splitRow(lines[0]).map((h) => h.toLowerCase());
    const hasHeader = first.some((h) => /name|phone|mobile|number|contact/.test(h));
    const nameIdx = hasHeader ? Math.max(0, first.findIndex((h) => /name/.test(h))) : 0;
    const phoneIdx = hasHeader ? Math.max(1, first.findIndex((h) => /phone|mobile|number|contact|tel/.test(h))) : 1;
    const noteIdx = hasHeader ? first.findIndex((h) => /note|city|interest|source/.test(h)) : 2;
    const startIdx = hasHeader ? 1 : 0;

    const rows = [];
    for (let i = startIdx; i < lines.length; i++) {
      const cols = splitRow(lines[i]);
      // Allow single-column phone paste too
      if (cols.length === 1 && /\d{7,}/.test(cols[0])) {
        rows.push({ name: "Contact " + i, phone: VD.normalizePhone(cols[0]), notes: "" });
      } else {
        const rawPhone = cols[phoneIdx] || cols.find((c) => /\d{7,}/.test(c)) || "";
        if (!rawPhone) continue;
        rows.push({
          name: (cols[nameIdx] && !/^\+?\d{7,}$/.test(cols[nameIdx].replace(/\s/g, ""))) ? cols[nameIdx] : "Contact " + i,
          phone: VD.normalizePhone(rawPhone),
          notes: noteIdx >= 0 && cols[noteIdx] ? cols[noteIdx] : ""
        });
      }
    }
    return rows;
  };

  VD.exportLeadsCsv = function () {
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const headers = ["Name", "Phone", "Channel", "Agent", "Outcome", "Duration (s)", "Summary", "Notes", "Updated At"];
    const rows = VD.currentLeads().map((l) => [
      l.name, l.phone, l.channel, l.agentName, l.outcome, l.durationSec || 0, l.summary || "", l.notes || "", l.updatedAt || ""
    ].map(esc).join(","));
    VD.downloadFile([headers.join(","), ...rows].join("\n"), "vanidesk-leads.csv", "text/csv;charset=utf-8");
  };

  VD.downloadSampleCsv = function () {
    const csv = [
      "Name,Phone,Notes",
      "Rahul Sharma,+919820011223,2BHK enquiry from website",
      "Lakshmi Devi,+919848011224,Interested in weekend demo",
      "Vikram Joshi,+919811099887,Asked for callback"
    ].join("\n");
    VD.downloadFile(csv, "sample-leads.csv", "text/csv;charset=utf-8");
  };

  VD.isWithinCallingWindow = function () {
    const s = VD.state.settings;
    const now = new Date();
    const cur = now.getHours() * 60 + now.getMinutes();
    const toMin = (hhmm) => {
      const [h, m] = String(hhmm || "09:00").split(":").map(Number);
      return (h || 0) * 60 + (m || 0);
    };
    const start = toMin(s.callingWindowStart || "09:00");
    const end = toMin(s.callingWindowEnd || "21:00");
    return cur >= start && cur <= end;
  };

  /**
   * Free Webhook Dispatcher (works with Make, Zapier, n8n, Pabbly, Google Apps Script)
   */
  VD.sendWebhook = async function (eventName, payload) {
    const url = (VD.state.settings.webhookUrl || "").trim();
    const entry = {
      id: VD.uid("wh"),
      event: eventName,
      url: url || "(not configured)",
      status: url ? "pending" : "skipped",
      at: new Date().toISOString()
    };
    if (!url) {
      return entry;
    }
    try {
      const headers = { "Content-Type": "application/json" };
      if (VD.state.settings.webhookSecret) {
        headers["X-VaniDesk-Secret"] = VD.state.settings.webhookSecret;
      }
      const res = await fetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify({
          event: eventName,
          timestamp: entry.at,
          data: payload
        })
      });
      entry.status = res.ok ? `delivered (${res.status})` : `http ${res.status}`;
    } catch (err) {
      entry.status = "failed (CORS/offline)";
    }
    VD.state.webhookLogs.unshift(entry);
    VD.state.webhookLogs = VD.state.webhookLogs.slice(0, 15);
    VD.save();
    return entry;
  };
})(window);
