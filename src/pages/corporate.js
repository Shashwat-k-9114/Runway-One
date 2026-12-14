/* pages/corporate.js · corporate portal for staff, labour and school contracts */
(function (RW) {
  const t = RW.t.bind(RW), esc = RW.esc, $ = RW.$, $$ = RW.$$;
  const TABS = ["request", "manifest", "invoices", "replacement", "log"];
  const C = RW.corporate = {
    tab: "request", acct: null,
    mount(el) {
      this.el = el; const accts = RW.store.list("corporate");
      if (!this.acct) this.acct = accts[0] && accts[0].id;
      const a = RW.store.get("corporate", this.acct);
      el.innerHTML = `<section class="page-hero"><div class="wrap"><h1>${esc(t("corp.h"))}</h1><p class="muted" style="max-width:680px">${esc(t("corp.p"))}</p>
        <div class="row" style="margin-top:14px"><label style="min-width:260px">${esc(t("corp.login"))}<select id="acct">${accts.map(x => `<option value="${x.id}" ${x.id === this.acct ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label><span class="tiny dim" style="align-self:end;padding-bottom:12px">${esc(t("corp.loginNote"))}</span></div></div></section>
        <section class="band" style="padding-top:24px"><div class="wrap">
          <div class="seg" role="tablist" aria-label="${esc(t("corp.h"))}">${TABS.map(k => `<button role="tab" data-ctab="${k}" aria-selected="${this.tab === k}" aria-pressed="${this.tab === k}">${esc(t("corp.t." + k))}</button>`).join("")}</div>
          <div id="ctab" class="card" style="margin-top:16px" role="tabpanel"></div></div></section>`;
      $("#acct").onchange = e => { this.acct = e.target.value; this.mount(el); };
      $$("[data-ctab]", el).forEach(b => b.onclick = () => { this.tab = b.dataset.ctab; this.mount(el); });
      this[this.tab](a, $("#ctab"));
    },

    request(a, el) {
      const c = a && a.contract;
      el.innerHTML = `<h2>${esc(t("corp.t.request"))}</h2><p class="muted small">${esc(t("corp.reqP"))}</p>
        <form id="cr" novalidate><div class="fields">
          <label>${esc(t("f.company"))}<input name="company" value="${esc(a ? a.name : "")}" required></label>
          <label>${esc(t("f.name"))}<input name="contact" value="${esc(a ? a.contact : "")}" required></label>
          <label>${esc(t("f.phone"))}<input name="phone" type="tel" value="${esc(a ? a.phone : "")}"></label>
          <label>${esc(t("f.email"))}<input name="email" type="email" value="${esc(a ? a.email : "")}"></label>
          <label>${esc(t("f.contract"))}<select name="kind">${["staff", "labour", "school"].map(k => `<option value="${k}" ${c && c.kind === k ? "selected" : ""}>${esc(t("ck." + k))}</option>`).join("")}</select></label>
          <label>${esc(t("corp.headcount"))}<input name="headcount" type="number" min="1" value="${c ? c.headcount : 40}"></label>
          <label class="ac">${esc(t("corp.routeFrom"))}<input id="cr-from" data-id="${esc(c ? c.route.from : "")}" value="${esc(c ? RW.lmName(RW.lm(c.route.from)) : "")}"></label>
          <label class="ac">${esc(t("corp.routeTo"))}<input id="cr-to" data-id="${esc(c ? c.route.to : "")}" value="${esc(c ? RW.lmName(RW.lm(c.route.to)) : "")}"></label>
          <label>${esc(t("corp.shifts"))}<input name="shifts" value="${esc(c ? c.shifts : "07:00 / 19:00")}" placeholder="07:00 / 19:00"></label>
          <label>${esc(t("f.months"))}<input name="months" type="number" min="1" max="36" value="12"></label>
          <label>${esc(t("f.startDate"))}<input name="start" type="date" min="${RW.time.today()}" value="${RW.time.addDays(RW.time.today(), 14)}"></label>
          <fieldset class="full" style="border:0;padding:0;margin:0"><legend class="small muted">${esc(t("corp.days"))}</legend><div class="row">${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d, i) => `<label class="chip" style="flex-direction:row;cursor:pointer"><input type="checkbox" name="d" value="${d}" ${i < 6 ? "checked" : ""}> ${esc(t("day." + d))}</label>`).join("")}</div></fieldset>
        </div><div id="crq" style="margin-top:16px"></div><p class="ferr" id="crerr" aria-live="polite"></p>
        <button class="btn">${esc(t("corp.send"))}</button></form>`;
      const f = $("#cr", el); RW.ac($("#cr-from", el), () => calc()); RW.ac($("#cr-to", el), () => calc());
      const calc = () => {
        const hc = Math.max(1, +f.headcount.value || 1), rec = RW.pricing.recommend(hc, 0, 0);
        const shifts = (f.shifts.value.match(/\d{1,2}:\d{2}/g) || []).length || 2;
        const q = RW.pricing.quote({ tripType: "contract", pax: hc, big: 0, small: 0, vehicles: rec.best, months: +f.months.value || 1, tripsPerDay: shifts, from: $("#cr-from", el).dataset.id, to: $("#cr-to", el).dataset.id });
        $("#crq", el).innerHTML = `<div class="okbox"><b>${esc(t("corp.est"))}: ${RW.money(q.total)} / ${esc(t("month"))}</b><br>${esc(rec.best.map(id => RW.vName(RW.fleetById(id))).join(" + "))} · ${shifts} ${esc(t("corp.tripsDay"))}${q.sample ? " · " + esc(t("q.sampleShort")) : ""}</div>`;
        return { q, hc, rec, shifts };
      };
      f.addEventListener("input", calc); calc();
      f.addEventListener("submit", async e => {
        e.preventDefault(); const err = $("#crerr", el);
        if (f.company.value.trim().length < 2 || f.contact.value.trim().length < 2) return err.textContent = t("e.name");
        if (!RW.valid.phone(f.phone.value) && !/^\+?\d[\d\s]{6,}$/.test(f.phone.value)) return err.textContent = t("e.phone");
        if (!RW.valid.email(f.email.value)) return err.textContent = t("e.email");
        if (!$("#cr-from", el).dataset.id || !$("#cr-to", el).dataset.id) return err.textContent = t("e.place");
        err.textContent = ""; const { q, hc, rec, shifts } = calc();
        const id = "DEAL-" + Math.random().toString(36).slice(2, 7).toUpperCase();
        const days = $$('input[name="d"]:checked', f).map(x => x.value);
        await RW.store.put("requests", { id, at: Date.now(), type: "contract", status: "open", accountId: a && a.id, company: f.company.value.trim(), kind: f.kind.value, headcount: hc, route: { from: $("#cr-from", el).dataset.id, to: $("#cr-to", el).dataset.id }, shifts: f.shifts.value, days, months: +f.months.value, start: f.start.value, vehicles: rec.best, monthly: q.total });
        await RW.store.put("enquiries", { id, at: Date.now(), source: "corporate", kind: "deal", name: f.contact.value.trim() + " · " + f.company.value.trim(), phone: f.phone.value, email: f.email.value, summary: `${t("ck." + f.kind.value)} contract · ${hc} people · ${shifts} trips/day · ${days.join(" ")} · ${f.months.value} months`, total: q.total, status: "open" });
        await RW.adapters.email.send(f.email.value, "Contract request " + id, "We received your request. Runway's team will reply with a confirmed proposal.");
        el.innerHTML = `<div class="okbox"><h2 style="color:inherit">${esc(t("corp.sent"))}</h2><p style="margin:0">${esc(t("corp.sentP", { id }))}</p></div>`;
      });
    },

    manifest(a, el) {
      const saved = RW.store.list("manifests").filter(m => m.accountId === (a && a.id)).sort((x, y) => y.at - x.at)[0];
      el.innerHTML = `<h2>${esc(t("corp.t.manifest"))}</h2><p class="muted small">${esc(t("corp.manP"))}</p>
        <div class="row"><label class="btn ghost" style="display:inline-flex;cursor:pointer">${esc(t("corp.upload"))}<input type="file" id="mf" accept=".csv,.xlsx,.xls,text/csv" class="sr"></label><button class="btn ghost" id="mtpl">${esc(t("corp.template"))}</button></div>
        <div id="mprev" style="margin-top:16px">${saved ? `<p class="okbox">${esc(t("corp.saved", { n: saved.rows.length, d: RW.time.fmtShort(saved.at) }))}</p>` : ""}</div>`;
      const TPL = "name,phone,pickup_point,shift\nSample Person One,050 123 4567,International City,07:00\nSample Person Two,+971 52 765 4321,Dubai Silicon Oasis,19:00\n";
      $("#mtpl", el).onclick = () => { RW.download("staff-manifest-template.csv", TPL, "text/csv"); RW.copy(TPL, t("corp.tplCopied")); };
      $("#mf", el).onchange = async e => {
        const file = e.target.files[0]; if (!file) return; const box = $("#mprev", el); box.innerHTML = `<p class="muted"><span class="spin"></span> ${esc(t("corp.reading"))}</p>`;
        try {
          let rows;
          if (/\.xlsx?$/i.test(file.name)) { await loadXLSX(); const wb = XLSX.read(await file.arrayBuffer(), { type: "array" }); rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false }); }
          else rows = parseCSV(await file.text());
          this.preview(a, box, rows);
        } catch (err) { box.innerHTML = `<p class="badbox">${esc(t("corp.readFail"))} (${esc(err.message)})</p>`; }
      };
    },
    preview(a, box, rows) {
      rows = rows.filter(r => r && r.some(c => String(c || "").trim()));
      if (rows.length < 2) { box.innerHTML = `<p class="badbox">${esc(t("corp.empty"))}</p>`; return; }
      const head = rows[0].map(h => String(h).trim().toLowerCase().replace(/[\s-]+/g, "_"));
      const col = n => head.findIndex(h => h === n || h.startsWith(n.split("_")[0]));
      const ix = { name: col("name"), phone: col("phone"), pickup: col("pickup_point"), shift: col("shift") };
      const missing = Object.entries(ix).filter(([, i]) => i < 0).map(([k]) => k);
      if (missing.length) { box.innerHTML = `<p class="badbox">${esc(t("corp.missingCols", { c: missing.join(", ") }))}</p>`; return; }
      const data = rows.slice(1, 1001).map(r => { const o = { name: String(r[ix.name] || "").trim(), phone: String(r[ix.phone] || "").trim(), pickup: String(r[ix.pickup] || "").trim(), shift: String(r[ix.shift] || "").trim() }; const e = [];
        if (o.name.length < 2) e.push(t("corp.eName")); if (!RW.valid.phone(o.phone)) e.push(t("corp.ePhone")); if (!o.pickup) e.push(t("corp.ePickup")); else if (!RW.adapters.maps.search(o.pickup).length) e.push(t("corp.eUnknown")); if (!/^\d{1,2}:\d{2}$/.test(o.shift)) e.push(t("corp.eShift")); o.errors = e; return o; });
      const bad = data.filter(d => d.errors.length).length;
      box.innerHTML = `<p class="${bad ? "warnbox" : "okbox"}">${esc(t("corp.checked", { n: data.length, b: bad }))}</p>
        <div class="scroll" style="max-height:380px;overflow:auto;margin-top:10px"><table class="stack"><thead><tr><th>#</th><th>${esc(t("f.name"))}</th><th>${esc(t("f.phone"))}</th><th>${esc(t("corp.pickup"))}</th><th>${esc(t("corp.shift"))}</th><th>${esc(t("corp.check"))}</th></tr></thead><tbody>
        ${data.map((d, i) => `<tr><td>${i + 1}</td><td>${esc(d.name)}</td><td class="mono">${esc(d.phone)}</td><td>${esc(d.pickup)}</td><td class="mono">${esc(d.shift)}</td><td>${d.errors.length ? `<span class="chip bad">${esc(d.errors.join("; "))}</span>` : `<span class="chip ok">OK</span>`}</td></tr>`).join("")}</tbody></table></div>
        <div class="row" style="margin-top:12px"><button class="btn" id="msave" ${bad === data.length ? "disabled" : ""}>${esc(t("corp.saveMan", { n: data.length - bad }))}</button></div>`;
      $("#msave", box).onclick = async () => { await RW.store.put("manifests", { id: RW.uid("man"), accountId: a && a.id, at: Date.now(), rows: data.filter(d => !d.errors.length) }); RW.toast(t("corp.manSaved"), "ok"); this.mount(this.el); };
    },

    invoices(a, el) {
      const inv = RW.store.list("invoices").filter(i => i.accountId === (a && a.id)).sort((x, y) => y.month.localeCompare(x.month));
      el.innerHTML = `<h2>${esc(t("corp.t.invoices"))}</h2>${!inv.length ? `<p class="muted">${esc(t("corp.noInv"))}</p>` : `<table class="stack"><thead><tr><th>${esc(t("corp.invNo"))}</th><th>${esc(t("month"))}</th><th>${esc(t("corp.net"))}</th><th>VAT</th><th>${esc(t("q.total"))}</th><th>${esc(t("pass.status"))}</th><th></th></tr></thead><tbody>
        ${inv.map(i => `<tr><td class="mono">${esc(i.id)}</td><td>${esc(i.month)}</td><td class="mono">${RW.money(i.net)}</td><td class="mono">${RW.money(i.vat, { dec: true })}</td><td class="mono">${RW.money(i.total, { dec: true })}</td><td><span class="chip ${i.status === "paid" ? "ok" : "amber"}">${esc(t("inv." + i.status))}</span></td><td><button class="btn ghost sm" data-inv="${esc(i.id)}">${esc(t("view"))}</button></td></tr>`).join("")}</tbody></table>`}<p class="tiny dim" style="margin-top:12px">${esc(t("corp.invNote"))}</p>`;
      $$("[data-inv]", el).forEach(b => b.onclick = () => { const i = inv.find(x => x.id === b.dataset.inv), co = RW.company(), c = a.contract;
        const m = RW.modal.open(`<div class="invoice print-area"><div class="inv-head"><div><b style="font-size:18px">${esc(t("inv.title"))}</b><br>${esc(co.legalName)}<br>${esc(co.addressFull)}<br>TRN: ${esc(co.trn || t("inv.trnPending"))}</div><div style="text-align:end"><b class="mono">${esc(i.id)}</b><br>${esc(t("inv.date"))}: ${esc(RW.time.parts(i.issued).date)}</div></div>
          <p><b>${esc(t("inv.billTo"))}</b><br>${esc(a.name)}<br>TRN: ${esc(a.trn)}</p>
          <table><thead><tr><th>${esc(t("inv.desc"))}</th><th style="text-align:end">${esc(t("inv.amount"))}</th></tr></thead><tbody><tr><td>${esc(t("ck." + c.kind))} · ${c.vehicles} × ${esc(RW.vName(RW.fleetById(c.vehicleId)))} · ${esc(i.month)}</td><td style="text-align:end">${RW.money(i.net, { dec: true })}</td></tr><tr><td>VAT 5%</td><td style="text-align:end">${RW.money(i.vat, { dec: true })}</td></tr><tr><td><b>${esc(t("q.total"))}</b></td><td style="text-align:end"><b>${RW.money(i.total, { dec: true })}</b></td></tr></tbody></table><p style="font-size:12px;margin-top:12px">${esc(t("inv.sample"))}</p></div>
          <div class="row end" style="margin-top:14px"><button class="btn" data-print>${esc(t("conf.print"))}</button></div>`, { cls: "wide" }); });
    },

    replacement(a, el) {
      el.innerHTML = `<h2>${esc(t("corp.t.replacement"))}</h2><p class="muted small">${esc(t("corp.repP"))}</p>
        <form id="rp" novalidate><div class="fields"><label>${esc(t("corp.repVeh"))}<input name="veh" placeholder="${esc(t("corp.repVehPh"))}"></label>
          <label class="ac">${esc(t("corp.repWhere"))}<input id="rp-where"></label>
          <label class="full">${esc(t("corp.repWhy"))}<select name="why">${["breakdown", "accident", "ac", "late", "other"].map(k => `<option value="${k}">${esc(t("rep." + k))}</option>`).join("")}</select></label>
          <label class="full">${esc(t("corp.repNote"))}<textarea name="note" rows="3"></textarea></label></div>
          <p class="ferr" id="rperr" aria-live="polite"></p><button class="btn">${esc(t("corp.repSend"))}</button></form>`;
      RW.ac($("#rp-where", el));
      $("#rp", el).addEventListener("submit", async e => {
        e.preventDefault(); const f = e.target, w = $("#rp-where", el).dataset.id; if (!w) return $("#rperr", el).textContent = t("e.place");
        const id = "REP-" + Math.random().toString(36).slice(2, 7).toUpperCase();
        await RW.store.put("requests", { id, at: Date.now(), type: "replacement", status: "open", accountId: a && a.id, company: a && a.name, vehicle: f.veh.value, where: w, why: f.why.value, note: f.note.value });
        await RW.adapters.messaging.send(RW.company().whatsapp, "runway_new_booking", null, { text: `REPLACEMENT REQUEST ${id}\n${a ? a.name : ""}\nVehicle: ${f.veh.value}\nAt: ${RW.lm(w).name}\nReason: ${f.why.value}\n${f.note.value}` });
        el.innerHTML = `<div class="okbox"><h2 style="color:inherit">${esc(t("corp.repSent"))}</h2><p style="margin:0">${esc(t("corp.repSentP", { id }))}</p></div>`;
      });
    },

    log(a, el) {
      const c = a && a.contract; if (!c) { el.innerHTML = `<p class="muted">${esc(t("corp.noContract"))}</p>`; return; }
      const today = RW.time.today(), month = today.slice(0, 7), rows = [];
      const shifts = c.shifts.match(/\d{1,2}:\d{2}/g) || ["07:00"];
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      for (let d = 1; d <= 31; d++) { const date = `${month}-${String(d).padStart(2, "0")}`; const ms = RW.time.toMs(date, "12:00"); if (RW.time.parts(ms).date !== date) break; if (!c.days.includes(days[RW.time.parts(ms).dow])) continue;
        shifts.forEach((sh, k) => { const st = RW.time.toMs(date, sh); rows.push({ date, sh, dir: k % 2 ? `${RW.lm(c.route.to).code} → ${RW.lm(c.route.from).code}` : `${RW.lm(c.route.from).code} → ${RW.lm(c.route.to).code}`, veh: `${c.vehicles} × ${RW.vName(RW.fleetById(c.vehicleId))}`, pax: c.headcount, status: st < Date.now() ? "completed" : "scheduled" }); }); }
      const csv = "date,time,route,vehicles,headcount,status\n" + rows.map(r => [r.date, r.sh, r.dir, r.veh, r.pax, r.status].join(",")).join("\n");
      el.innerHTML = `<div class="row between"><h2>${esc(t("corp.t.log"))} · ${esc(month)}</h2><button class="btn ghost sm" id="logcsv">${esc(t("exportCsv"))}</button></div>
        <p class="muted small">${esc(t("corp.logP", { n: rows.filter(r => r.status === "completed").length, m: rows.length }))}</p>
        <div class="scroll" style="max-height:420px;overflow:auto"><table class="stack"><thead><tr><th>${esc(t("f.date"))}</th><th>${esc(t("f.time"))}</th><th>${esc(t("corp.route"))}</th><th>${esc(t("f.vehicle"))}</th><th>${esc(t("f.pax"))}</th><th>${esc(t("pass.status"))}</th></tr></thead><tbody>
        ${rows.map(r => `<tr><td>${esc(r.date)}</td><td class="mono">${esc(r.sh)}</td><td class="mono">${esc(r.dir)}</td><td>${esc(r.veh)}</td><td>${r.pax}</td><td><span class="chip ${r.status === "completed" ? "ok" : ""}">${esc(t("st." + r.status))}</span></td></tr>`).join("")}</tbody></table></div>`;
      $("#logcsv", el).onclick = () => { RW.download(`trip-log-${month}.csv`, csv, "text/csv"); RW.copy(csv, t("csvCopied")); };
    }
  };

  function parseCSV(text) {
    const rows = [], s = text.replace(/^﻿/, ""); let row = [], cur = "", q = false;
    for (let i = 0; i < s.length; i++) { const ch = s[i];
      if (q) { if (ch === '"' && s[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
      else if (ch === '"') q = true; else if (ch === "," || ch === ";" || ch === "\t") { row.push(cur); cur = ""; } else if (ch === "\n" || ch === "\r") { if (ch === "\r" && s[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; } else cur += ch; }
    if (cur || row.length) { row.push(cur); rows.push(row); } return rows;
  }
  RW.parseCSV = parseCSV;
  function loadXLSX() { if (window.XLSX) return Promise.resolve(); return new Promise((res, rej) => { const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"; s.onload = res; s.onerror = () => rej(new Error("SheetJS could not load; save the sheet as CSV")); document.head.appendChild(s); }); }
})(window.RW);
