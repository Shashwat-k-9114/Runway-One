/* pages/ops.js · Operations dashboard for Runway's team (owner, dispatcher, accounts).
   Local mode uses a clearly labelled preview login. Live mode: Supabase Auth with roles in a profiles table. */
(function (RW) {
  const t = RW.t.bind(RW), esc = RW.esc, $ = RW.$, $$ = RW.$$;
  const ROLES = { owner: ["today", "bookings", "fleet", "drivers", "enquiries", "revenue", "outbox", "settings"], dispatcher: ["today", "bookings", "fleet", "drivers", "enquiries", "outbox"], accounts: ["bookings", "enquiries", "revenue", "outbox"] };
  const ICON = { today: "clock", bookings: "book", fleet: "bus", drivers: "badge", enquiries: "chat", revenue: "route", outbox: "mail", settings: "key" };
  const PREVIEW_PW = "runway-preview";
  const st = b => `<span class="st st-${esc(b.status)}">${esc(t("st." + b.status))}</span>`;
  const vnames = b => b.quote.vehicles.map(id => RW.fleetById(id).name).join(" + ");
  const H = 3.6e6;

  const O = RW.ops = {
    tab: null, drawerId: null, mountedAt: 0,
    mount(el) {
      this.el = el; document.documentElement.lang = "en"; document.documentElement.dir = "ltr";
      try { RW.session = JSON.parse(sessionStorage.getItem("rw1.ops") || "null"); } catch (e) {}
      if (!RW.session) return this.login(el);
      const tabs = ROLES[RW.session.role]; if (!tabs.includes(this.tab)) this.tab = tabs[0];
      el.innerHTML = `<div class="ops"><aside class="ops-side" aria-label="Operations sections">
          <a class="brand" href="#home" style="padding:4px 8px 14px">${RW.mark()}<span>RUNWAY ONE<small>Operations</small></span></a>
          ${tabs.map(k => `<button class="tab" data-otab="${k}" ${this.tab === k ? 'aria-current="page"' : ""}>${RW.icon(ICON[k])}${esc(t("ops.tab." + k))}<span class="n" data-badge="${k}" hidden></span></button>`).join("")}
          <div class="who" style="margin-top:auto;padding:12px;font-size:13px;color:var(--dim)">${esc(RW.session.name)} · ${esc(t("ops.role." + RW.session.role))}<br><button class="linkbtn" data-logout>${esc(t("ops.logout"))}</button> · <a href="#home">${esc(t("ops.site"))}</a></div>
          <div class="ops-cc">${RW.builtBy("chip")}</div>
        </aside><div class="ops-main" id="omain" tabindex="-1"></div></div>
        <aside class="drawer" id="drawer" hidden aria-label="Booking detail"></aside>`;
      $$("[data-otab]", el).forEach(b => b.onclick = () => { this.tab = b.dataset.otab; this.mount(el); });
      $("[data-logout]", el).onclick = () => { try { sessionStorage.removeItem("rw1.ops"); } catch (e) {} RW.session = null; this.mount(el); };
      this.renderTab(); this.badges(); this.mountedAt = Date.now();
      if (!this._sub) { this._sub = true; RW.store.on(() => { if (RW.router.current === "ops" && RW.session && !O._dragging) { O.renderTab(true); O.badges(); if (O.drawerId) O.openDrawer(O.drawerId, true); } }); }
    },
    login(el) {
      el.innerHTML = `<div class="login"><form class="card" id="olog" novalidate><a class="brand" href="#home">${RW.mark()}<span>RUNWAY ONE<small>Operations</small></span></a>
        <h1 style="font-size:28px;margin-top:18px">${esc(t("ops.signin"))}</h1>
        <p class="warnbox small">${esc(t("ops.previewLogin", { pw: PREVIEW_PW }))}</p>
        <div class="fields"><label class="full">${esc(t("ops.role"))}<select name="role">${Object.keys(ROLES).map(r => `<option value="${r}">${esc(t("ops.role." + r))}</option>`).join("")}</select></label>
        <label class="full">${esc(t("ops.password"))}<input name="pw" type="password" autocomplete="current-password" value=""></label></div>
        <p class="ferr" id="oerr" aria-live="polite"></p><button class="btn wide" style="margin-top:8px">${esc(t("ops.signinBtn"))}</button></form></div>`;
      $("#olog").addEventListener("submit", e => { e.preventDefault(); if (e.target.pw.value !== PREVIEW_PW) { $("#oerr").textContent = t("ops.badPw"); return; } this.loginAs(e.target.role.value); });
    },
    loginAs(role) { RW.session = { role, name: { owner: "Muhammad Furqan", dispatcher: "Dispatcher (preview)", accounts: "Accounts (preview)" }[role] }; try { sessionStorage.setItem("rw1.ops", JSON.stringify(RW.session)); } catch (e) {} RW.audit("ops.login", role); this.mount(this.el); },
    can(action) { const r = RW.session && RW.session.role; return r === "owner" || (r === "dispatcher" && ["assign", "status", "requote", "maint"].includes(action)) || (r === "accounts" && ["invoice"].includes(action)); },
    badges() {
      const set = (k, n) => { const b = $(`[data-badge="${k}"]`); if (b) { b.textContent = n; b.hidden = !n; } };
      set("today", alerts().length); set("enquiries", RW.store.list("enquiries").filter(e => e.status === "open").length); set("bookings", RW.store.list("bookings").filter(b => b.status === "requested").length);
    },
    renderTab(soft) { const m = $("#omain"); if (!m) return; const y = window.scrollY; m.innerHTML = this[this.tab](); this["bind_" + this.tab] && this["bind_" + this.tab](m); if (soft) window.scrollTo(0, y); },

    /* ---------------- Today ---------------- */
    today() {
      const now = Date.now(), d0 = RW.time.toMs(RW.time.today(), "00:00");
      const list = RW.store.list("bookings").filter(b => b.trip.startMs >= d0 && b.trip.startMs < now + 24 * H || (b.trip.startMs > now && (b.status === "requested" && b.trip.startMs < now + 72 * H || now - b.createdAt < 6 * H)));
      const lanes = ["requested", "confirmed", "assigned", "enroute", "completed"];
      const al = alerts();
      const rev = RW.store.list("bookings").filter(b => b.createdAt >= d0 && b.status !== "cancelled").reduce((s, b) => s + b.quote.taxable, 0);
      return `<div class="row between"><h1>${esc(t("ops.today"))}</h1><span class="live">${esc(RW.time.fmtShort(now))} Dubai</span></div>
        <div class="kpis"><div class="kpi"><span>${esc(t("ops.k.trips"))}</span><b>${list.filter(b => b.status !== "cancelled").length}</b></div><div class="kpi"><span>${esc(t("ops.k.unassigned"))}</span><b>${list.filter(b => ["requested", "confirmed"].includes(b.status) && b.trip.startMs > now).length}</b></div><div class="kpi"><span>${esc(t("ops.k.onway"))}</span><b>${list.filter(b => b.status === "enroute").length}</b></div><div class="kpi"><span>${esc(t("ops.k.booked"))}</span><b class="mono" style="font-size:24px">${RW.money(rev)}</b><small>${esc(t("ops.exVat"))}</small></div></div>
        <h2 style="font-size:20px">${esc(t("ops.alerts"))} (${al.length})</h2>
        <div class="alerts">${al.map(a => `<div class="alert ${a.level}"><span>${esc(a.msg)}</span>${a.id ? `<button class="btn sm ghost" data-open="${esc(a.id)}">${esc(t("open"))}</button>` : ""}</div>`).join("") || `<p class="okbox">${esc(t("ops.noAlerts"))}</p>`}</div>
        <h2 style="font-size:20px">${esc(t("ops.board"))}</h2>
        <div class="lanes">${lanes.map(s => { const items = list.filter(b => b.status === s).sort((a, b) => a.trip.startMs - b.trip.startMs); return `<div class="lane"><h3><span>${esc(t("st." + s))}</span><span class="mono">${items.length}</span></h3>${items.map(b => `<button class="tcard ${now - b.createdAt < 120000 ? "new" : ""}" data-open="${esc(b.id)}"><b>${esc(b.id)}</b> <span class="tiny dim">${esc(RW.time.fmtShort(b.trip.startMs))}</span><small>${esc(t("tt." + b.trip.type))} · ${b.pax} pax · ${esc(vnames(b))}</small><small>${esc(b.customer.name)}</small></button>`).join("")}</div>`; }).join("")}</div>`;
    },
    bind_today(m) { $$("[data-open]", m).forEach(b => b.onclick = () => O.openDrawer(b.dataset.open)); },

    /* ---------------- Bookings ---------------- */
    f: { q: "", status: "", source: "", range: "upcoming" },
    bookings() {
      const f = this.f, now = Date.now(), d0 = RW.time.toMs(RW.time.today(), "00:00");
      let list = RW.store.list("bookings").slice();
      if (f.range === "upcoming") list = list.filter(b => b.trip.startMs >= now - 2 * H); else if (f.range === "today") list = list.filter(b => b.trip.startMs >= d0 && b.trip.startMs < d0 + 24 * H); else if (f.range === "past") list = list.filter(b => b.trip.startMs < now);
      if (f.status) list = list.filter(b => b.status === f.status); if (f.source) list = list.filter(b => b.source === f.source);
      if (f.q) { const q = f.q.toLowerCase(); list = list.filter(b => (b.id + " " + b.customer.name + " " + b.customer.phone + " " + b.customer.company).toLowerCase().includes(q)); }
      list.sort((a, b) => f.range === "past" ? b.trip.startMs - a.trip.startMs : a.trip.startMs - b.trip.startMs);
      return `<div class="row between"><h1>${esc(t("ops.tab.bookings"))}</h1><button class="btn ghost sm" data-csv>${esc(t("exportCsv"))}</button></div>
        <div class="filters"><input type="search" placeholder="${esc(t("ops.search"))}" value="${esc(f.q)}" data-f="q" aria-label="${esc(t("ops.search"))}">
          <select data-f="status" aria-label="Status"><option value="">${esc(t("ops.allStatus"))}</option>${RW.STATUS.map(s => `<option value="${s}" ${f.status === s ? "selected" : ""}>${esc(t("st." + s))}</option>`).join("")}</select>
          <select data-f="source" aria-label="Source"><option value="">${esc(t("ops.allSources"))}</option>${["website", "whatsapp", "phone", "corporate"].map(s => `<option value="${s}" ${f.source === s ? "selected" : ""}>${esc(t("src." + s))}</option>`).join("")}</select>
          <select data-f="range" aria-label="Range">${["upcoming", "today", "past", "all"].map(s => `<option value="${s}" ${f.range === s ? "selected" : ""}>${esc(t("rng." + s))}</option>`).join("")}</select></div>
        <p class="tiny dim">${list.length} ${esc(t("ops.results"))}</p>
        <div class="scroll"><table class="stack"><thead><tr><th>${esc(t("f.ref"))}</th><th>${esc(t("f.when"))}</th><th>${esc(t("f.tripType"))}</th><th>${esc(t("f.pax"))}</th><th>${esc(t("f.vehicle"))}</th><th>${esc(t("ops.customer"))}</th><th>${esc(t("ops.source"))}</th><th>${esc(t("pass.status"))}</th><th style="text-align:end">${esc(t("q.total"))}</th></tr></thead><tbody>
        ${list.map(b => `<tr class="click" data-open="${esc(b.id)}" tabindex="0"><td class="mono">${esc(b.id)}</td><td>${esc(RW.time.fmtShort(b.trip.startMs))}</td><td>${esc(t("tt." + b.trip.type))}</td><td>${b.pax}</td><td class="small">${esc(vnames(b))}</td><td>${esc(b.customer.name)}</td><td><span class="chip">${esc(t("src." + b.source))}</span></td><td>${st(b)}</td><td class="mono" style="text-align:end">${RW.money(b.quote.total)}</td></tr>`).join("")}</tbody></table></div>`;
    },
    bind_bookings(m) {
      $$("[data-f]", m).forEach(i => i.addEventListener(i.tagName === "INPUT" ? "input" : "change", () => { O.f[i.dataset.f] = i.value; const pos = i.selectionStart; O.renderTab(true); const ni = $(`[data-f="${i.dataset.f}"]`); if (ni) { ni.focus(); if (ni.setSelectionRange && pos != null) ni.setSelectionRange(pos, pos); } }));
      $$("[data-open]", m).forEach(r => { r.onclick = () => O.openDrawer(r.dataset.open); r.onkeydown = e => { if (e.key === "Enter") O.openDrawer(r.dataset.open); }; });
      $("[data-csv]", m).onclick = () => { const rows = RW.store.list("bookings").map(b => [b.id, b.trip.date, b.trip.time, b.trip.type, b.pax, vnames(b), JSON.stringify(b.customer.name), b.source, b.status, b.quote.taxable, b.quote.vat, b.quote.total, b.payment.paid || 0].join(",")); const csv = "ref,date,time,type,pax,vehicles,customer,source,status,net,vat,total,paid\n" + rows.join("\n"); RW.download("runway-bookings.csv", csv, "text/csv"); RW.copy(csv, t("csvCopied")); };
    },

    /* ---------------- Drawer: detail, confirm/reject/re-quote, assign with conflict detection ---------------- */
    openDrawer(id, soft) {
      const b = RW.store.get("bookings", id), d = $("#drawer"); if (!b || !d) return; this.drawerId = id;
      const tr = b.trip, f = RW.lm(tr.from), to = RW.lm(tr.to), done = ["completed", "cancelled"].includes(b.status);
      const units = RW.store.list("units"), drivers = RW.store.list("drivers");
      const cur = this._draft && this._draft.id === id ? this._draft.a : (b.assignments.length ? b.assignments.map(x => Object.assign({}, x)) : b.quote.vehicles.map(vid => ({ unitId: (units.find(u => u.vehicleId === vid) || {}).id || "", driverId: "" })));
      this._draft = { id, a: cur };
      const conf = RW.bookings.conflicts(b, cur.filter(x => x.unitId || x.driverId));
      d.innerHTML = `<div class="row between"><h2 class="mono" style="margin:0">${esc(b.id)}</h2><button class="modal-x" style="position:static" data-closedr aria-label="Close">×</button></div>
        <p>${st(b)} <span class="chip">${esc(t("src." + b.source))}</span> ${b.sample ? '<span class="chip">sample</span>' : ""}</p>
        <dl class="dl"><dt>${esc(t("f.tripType"))}</dt><dd>${esc(t("tt." + tr.type))}${tr.direction ? " · " + esc(tr.direction) : ""}${tr.cityPreset && tr.type === "citytour" ? " · " + esc(tr.cityPreset) : ""}</dd>
          <dt>${esc(t("f.when"))}</dt><dd>${esc(tr.date)} ${esc(tr.time)} <span class="dim">(${esc(RW.time.rel(tr.startMs))})</span></dd>
          <dt>${esc(t("f.from"))}</dt><dd>${esc(f ? f.name : "—")}${tr.pickupNote ? " · " + esc(tr.pickupNote) : ""}</dd><dt>${esc(t("f.to"))}</dt><dd>${esc(to ? to.name : "—")}</dd>
          ${tr.flight ? `<dt>${esc(t("f.flight"))}</dt><dd class="mono">${esc(tr.flight)}</dd>` : ""}${tr.returnTrip ? `<dt>${esc(t("f.return"))}</dt><dd>${esc(tr.returnDate)} ${esc(tr.returnTime)}</dd>` : ""}
          <dt>${esc(t("f.pax"))}</dt><dd>${b.pax} · ${b.big} large · ${b.small} small</dd><dt>${esc(t("f.vehicle"))}</dt><dd>${esc(vnames(b))}</dd>
          <dt>${esc(t("ops.customer"))}</dt><dd>${esc(b.customer.name)}<br><a href="tel:${esc(b.customer.phone.replace(/\s/g, ""))}">${esc(b.customer.phone)}</a> · ${esc(b.customer.email)}${b.customer.company ? "<br>" + esc(b.customer.company) : ""}</dd>
          <dt>${esc(t("trips.payment"))}</dt><dd>${esc(t("pay." + b.payment.method))} · ${esc(t("trips.paid"))} ${RW.money(b.payment.paid || 0, { dec: true })}${b.payment.txn ? ` <span class="mono tiny">${esc(b.payment.txn)}</span>` : ""}</dd>
          <dt>${esc(t("q.total"))}</dt><dd class="mono">${RW.money(b.quote.total, { dec: true })} <span class="dim">(${esc(t("ops.exVat"))} ${RW.money(b.quote.taxable)})</span></dd></dl>
        ${!done && this.can("status") ? `<div class="row" style="margin:16px 0">${b.status === "requested" ? `<button class="btn sm" data-act="confirm">${esc(t("ops.confirm"))}</button>` : ""}${["assigned"].includes(b.status) ? `<button class="btn sm" data-act="enroute">${esc(t("ops.markEnroute"))}</button>` : ""}${["enroute", "assigned"].includes(b.status) ? `<button class="btn sm ghost" data-act="complete">${esc(t("ops.markDone"))}</button>` : ""}<button class="btn sm ghost" data-act="requote">${esc(t("ops.requote"))}</button><button class="btn sm danger" data-act="reject">${esc(t("ops.reject"))}</button></div>` : ""}
        ${!done && this.can("assign") ? `<h3 style="margin-top:20px">${esc(t("ops.assign"))}</h3>
          ${cur.map((a, i) => `<div class="assignrow"><label>${esc(t("ops.vehicleN", { n: i + 1 }))} <span class="dim">(${esc(RW.fleetById(b.quote.vehicles[i] || b.quote.vehicles[0]).name)})</span><select data-au="${i}"><option value="">—</option>${units.slice().sort((x, y) => (y.vehicleId === b.quote.vehicles[i]) - (x.vehicleId === b.quote.vehicles[i]) || x.seats - y.seats).map(u => `<option value="${u.id}" ${a.unitId === u.id ? "selected" : ""}>${esc(u.plate)} · ${esc(RW.fleetById(u.vehicleId).name)} · ${u.seats}</option>`).join("")}</select></label>
            <label>${esc(t("trips.driver"))}<select data-ad="${i}"><option value="">—</option>${drivers.map(dr => `<option value="${dr.id}" ${a.driverId === dr.id ? "selected" : ""}>${esc(dr.name)}${dr.licenceExpiry < RW.time.today() ? " · licence expired" : ""}</option>`).join("")}</select></label></div>`).join("")}
          <div id="conf">${conf.length ? `<div class="badbox"><b>${esc(t("ops.conflicts"))}</b><ul style="margin:6px 0 0;padding-inline-start:18px">${conf.map(c => `<li>${esc(c.msg)}</li>`).join("")}</ul></div><label class="row" style="flex-direction:row;color:var(--ink);margin-top:10px"><input type="checkbox" id="override"> ${esc(t("ops.override"))}</label>` : cur.every(a => a.unitId && a.driverId) ? `<p class="okbox">${esc(t("ops.noConflict"))}</p>` : ""}</div>
          <button class="btn" data-act="assign" style="margin-top:12px" ${conf.length || !cur.every(a => a.unitId && a.driverId) ? "disabled" : ""}>${esc(t("ops.assignBtn"))}</button>` : ""}
        ${b.assignments.length ? `<p class="small" style="margin-top:14px">${b.assignments.map(a => `${esc((RW.store.get("units", a.unitId) || {}).plate || "")} · ${esc((RW.store.get("drivers", a.driverId) || {}).name || "")}`).join("<br>")}</p>` : ""}
        <div class="row" style="margin-top:16px"><a class="btn wa sm" href="${RW.waLink(b.customer.phone, `Hello ${b.customer.name.split(" ")[0]}, this is Runway Bus Rental about booking ${b.id}.`)}" rel="noopener">WhatsApp customer</a>${!done ? `<button class="btn ghost sm" data-act="remind">${esc(t("ops.remind"))}</button>` : ""}<a class="btn ghost sm" href="#track" data-trk="${esc(b.id)}">${esc(t("conf.track"))}</a><button class="btn ghost sm" data-act="invoice">${esc(t("trips.invoice"))}</button></div>
        <h3 style="margin-top:22px">${esc(t("q.breakdown"))}</h3><ul class="qlines small">${b.quote.lines.concat(b.quote.estimatesLines).map(l => `<li><span>${esc(l.label)}</span><span>${RW.money(l.amount)}</span></li>`).join("")}<li><span>VAT</span><span>${RW.money(b.quote.vat, { dec: true })}</span></li></ul>
        <h3 style="margin-top:22px">${esc(t("trips.history"))}</h3><ul class="small muted">${(b.history || []).slice().reverse().map(h => `<li>${esc(RW.time.fmtShort(h.at))} · ${esc(t("st." + h.status))}${h.note ? " · " + esc(h.note) : ""}</li>`).join("")}</ul>`;
      d.hidden = false; if (!soft) $("[data-closedr]", d).focus();
      $("[data-closedr]", d).onclick = () => O.closeDrawer();
      $$("[data-au]", d).forEach(s => s.onchange = () => { cur[+s.dataset.au].unitId = s.value; O.openDrawer(id, true); const n = $(`[data-au="${s.dataset.au}"]`); n && n.focus(); });
      $$("[data-ad]", d).forEach(s => s.onchange = () => { cur[+s.dataset.ad].driverId = s.value; O.openDrawer(id, true); const n = $(`[data-ad="${s.dataset.ad}"]`); n && n.focus(); });
      const ov = $("#override", d); ov && (ov.onchange = () => { $('[data-act="assign"]', d).disabled = !ov.checked || !cur.every(a => a.unitId && a.driverId); });
      $$("[data-act]", d).forEach(btn => btn.onclick = () => O.act(btn.dataset.act, b, cur));
    },
    closeDrawer() { const d = $("#drawer"); if (d) d.hidden = true; this.drawerId = null; this._draft = null; },
    async act(a, b, cur) {
      if (a === "confirm") { await RW.bookings.setStatus(b, "confirmed", "Confirmed by " + RW.session.name); await RW.adapters.messaging.send(b.customer.phone, "booking_confirmation", b); RW.toast(t("ops.done"), "ok"); }
      if (a === "reject") { if (!await RW.modal.confirm(t("ops.rejectQ"), esc(t("ops.rejectP")), t("ops.reject"))) return; await RW.bookings.setStatus(b, "cancelled", "Rejected by Runway"); await RW.adapters.messaging.send(b.customer.phone, "booking_confirmation", b, { text: `Runway Bus Rental: we are sorry, we cannot operate booking ${b.id} as requested. Our team will call you with options.` }); }
      if (a === "enroute") await RW.bookings.setStatus(b, "enroute", "Driver on the way");
      if (a === "complete") { await RW.bookings.setStatus(b, "completed", "Trip completed"); if (!b.payment.paid || b.payment.method === "driver") { b.payment.paid = b.quote.total; await RW.store.put("bookings", b); } await RW.adapters.messaging.send(b.customer.phone, "trip_completed", b); }
      if (a === "remind") { await RW.adapters.messaging.send(b.customer.phone, "reminder_1h", b); RW.toast(t("ops.reminded"), "ok"); }
      if (a === "invoice") RW.invoiceModal(b);
      if (a === "assign") { const ov = $("#override"); const c = RW.bookings.conflicts(b, cur); if (c.length && !(ov && ov.checked)) return; await RW.bookings.assign(b, cur.map(x => Object.assign({}, x)), c.length > 0); this._draft = null; RW.toast(t("ops.assigned"), "ok"); RW.bus.emit("ops:assigned", b); }
      if (a === "requote") return this.requote(b);
      this.openDrawer(b.id, true);
    },
    requote(b) {
      const m = RW.modal.open(`<h2>${esc(t("ops.requote"))} ${esc(b.id)}</h2><form id="rqf" novalidate><div class="fields"><label>${esc(t("f.date"))}<input type="date" name="date" value="${esc(b.trip.date)}"></label><label>${esc(t("f.time"))}<input type="time" name="time" value="${esc(b.trip.time)}"></label><label>${esc(t("f.pax"))}<input type="number" name="pax" min="1" value="${b.pax}"></label>
        <label class="full">${esc(t("f.vehicle"))}<select name="veh">${[b.quote.vehicles.join("+")].concat(RW.pricing.recommend(b.pax, b.big, b.small).options.map(o => o.ids.join("+"))).concat(RW.fleet.map(v => v.id)).filter((v, i, a) => a.indexOf(v) === i).map(v => `<option value="${v}">${esc(v.split("+").map(id => RW.fleetById(id).name).join(" + "))}</option>`).join("")}</select></label>
        <label class="full">${esc(t("ops.adjust"))}<input type="number" name="adj" value="0" step="10"></label></div><div id="rqo" style="margin-top:14px"></div><div class="row end"><button class="btn">${esc(t("ops.sendQuote"))}</button></div></form>`, { label: "Re-quote" });
      const f = $("#rqf", m);
      const calc = () => { const q = RW.pricing.quote({ tripType: b.trip.type, direction: b.trip.direction, from: b.trip.from, to: b.trip.to, stops: b.trip.stops, date: f.date.value, time: f.time.value, returnTrip: b.trip.returnTrip, hours: b.trip.hours, days: b.trip.days, cityPreset: b.trip.cityPreset, months: b.trip.months, tripsPerDay: b.trip.tripsPerDay, pax: +f.pax.value || b.pax, big: b.big, small: b.small, vehicles: f.veh.value.split("+"), extras: b.extras });
        const adj = +f.adj.value || 0; if (adj) { q.lines.push({ kind: "base", label: "Adjustment by Runway", amount: adj }); q.taxable += adj; q.vat = Math.round(q.taxable * q.vatPct) / 100; q.total = Math.round((q.taxable + q.vat + q.estimates) * 100) / 100; q.deposit = Math.round(q.total * q.depositPct / 100); }
        $("#rqo", m).innerHTML = `<p class="okbox">${esc(t("trips.oldTotal"))} ${RW.money(b.quote.total, { dec: true })} → <b>${RW.money(q.total, { dec: true })}</b></p>`; return q; };
      f.addEventListener("input", calc); calc();
      f.addEventListener("submit", async e => { e.preventDefault(); const q = calc(); b.quote = q; b.pax = +f.pax.value || b.pax; b.trip.date = f.date.value; b.trip.time = f.time.value; b.trip.startMs = RW.time.toMs(b.trip.date, b.trip.time); b.history.push({ at: Date.now(), status: b.status, note: "Re-quoted by Runway: " + RW.money(q.total) }); await RW.store.put("bookings", b);
        await RW.adapters.messaging.send(b.customer.phone, "booking_confirmation", b, { text: `Runway Bus Rental: updated quote for ${b.id}: ${RW.money(q.total)} incl. VAT. Reply to confirm.` }); RW.modal.close(); RW.toast(t("ops.quoteSent"), "ok"); O.openDrawer(b.id, true); });
    },

    /* ---------------- Fleet calendar (Gantt, drag to reassign) ---------------- */
    fleet() {
      const d0 = RW.time.toMs(RW.time.today(), "00:00"), span = 7 * 24 * H, units = RW.store.list("units");
      const books = RW.store.list("bookings").filter(b => b.status !== "cancelled" && b.assignments.length);
      const pct = ms => Math.max(0, Math.min(100, (ms - d0) / span * 100));
      const rows = units.map(u => {
        let busy = 0; const bars = [];
        books.forEach(b => b.assignments.forEach((a, ai) => { if (a.unitId !== u.id) return; RW.pricing.windows(b).forEach(w => { if (w[1] < d0 || w[0] > d0 + span) return; busy += Math.min(w[1], d0 + span) - Math.max(w[0], d0); bars.push(`<button class="g-bar ${b.status === "requested" ? "req" : ""}" data-b="${esc(b.id)}" data-ai="${ai}" style="inset-inline-start:${pct(w[0])}%;width:${Math.max(3.2, pct(w[1]) - pct(w[0]))}%" title="${esc(b.id)} · ${esc(RW.time.fmtShort(b.trip.startMs))} · ${esc(b.customer.name)}" aria-label="${esc(b.id)} ${esc(RW.time.fmtShort(b.trip.startMs))}. Drag to another vehicle to reassign.">${esc(b.id)}</button>`); }); }));
        RW.store.list("maintenance").filter(m => m.unitId === u.id && m.end > d0 && m.start < d0 + span).forEach(m => bars.push(`<span class="g-bar mnt" style="inset-inline-start:${pct(m.start)}%;width:${pct(m.end) - pct(m.start)}%" title="${esc(m.note)}">${esc(t("ops.maint"))}</span>`));
        return `<div class="g-row"><div class="g-lbl"><b>${esc(RW.fleetById(u.vehicleId).name)}</b><small class="mono">${esc(u.plate)} · ${u.seats} seats · ${Math.round(busy / span * 100)}% ${esc(t("ops.util"))}</small></div><div class="g-track" data-unit="${u.id}">${bars.join("")}</div></div>`;
      });
      const days = Array.from({ length: 7 }, (_, i) => RW.time.fmtDate(RW.time.addDays(RW.time.today(), i)).replace(/\s\d{4}$/, ""));
      return `<div class="row between"><h1>${esc(t("ops.tab.fleet"))}</h1><button class="btn ghost sm" data-addm>${esc(t("ops.addMaint"))}</button></div><p class="muted small">${esc(t("ops.ganttP"))}</p>
        <div class="gantt"><div class="g-inner"><div class="g-head"><div></div><div>${days.map(d => `<span>${esc(d)}</span>`).join("")}</div></div>${rows.join("")}<div class="g-now" style="inset-inline-start:calc(170px + (100% - 170px) * ${(pct(Date.now()) / 100).toFixed(4)})"></div></div></div>
        <p class="tiny dim" style="margin-top:10px">${esc(t("ops.unitsNote"))}</p>`;
    },
    bind_fleet(m) {
      $$(".g-bar[data-b]", m).forEach(bar => {
        bar.addEventListener("click", () => { if (!bar._moved) O.openDrawer(bar.dataset.b); });
        bar.addEventListener("pointerdown", e => {
          if (!O.can("assign")) return; const sy = e.clientY, sx = e.clientX; bar._moved = false; O._dragging = true; bar.setPointerCapture(e.pointerId); let over = null;
          const mv = ev => { const dy = ev.clientY - sy; if (Math.abs(dy) > 6 || Math.abs(ev.clientX - sx) > 6) bar._moved = true; if (!bar._moved) return; bar.classList.add("drag"); bar.style.transform = `translateY(${dy}px)`; const el = document.elementsFromPoint(ev.clientX, ev.clientY).find(x => x.classList && x.classList.contains("g-track")); $$(".g-track.drop", m).forEach(x => x.classList.remove("drop")); over = el; el && el.classList.add("drop"); };
          const up = async () => { bar.removeEventListener("pointermove", mv); bar.removeEventListener("pointerup", up); bar.removeEventListener("pointercancel", up); O._dragging = false; bar.classList.remove("drag"); bar.style.transform = ""; $$(".g-track.drop", m).forEach(x => x.classList.remove("drop"));
            if (!bar._moved || !over) return; const b = RW.store.get("bookings", bar.dataset.b), ai = +bar.dataset.ai, unitId = over.dataset.unit; if (b.assignments[ai].unitId === unitId) return;
            const next = b.assignments.map(x => Object.assign({}, x)); next[ai].unitId = unitId; const c = RW.bookings.conflicts(b, next);
            if (c.length && !await RW.modal.confirm(t("ops.conflicts"), c.map(x => esc(x.msg)).join("<br>") + "<br><br>" + esc(t("ops.reassignAnyway")), t("ops.reassign"))) { O.renderTab(true); return; }
            b.assignments = next; b.history.push({ at: Date.now(), status: b.status, note: `Vehicle changed to ${RW.store.get("units", unitId).plate}${c.length ? " (override)" : ""}` }); await RW.store.put("bookings", b); RW.toast(t("ops.reassigned"), "ok"); };
          bar.addEventListener("pointermove", mv); bar.addEventListener("pointerup", up); bar.addEventListener("pointercancel", up);
        });
      });
      const am = $("[data-addm]", m); am && (am.onclick = () => { const md = RW.modal.open(`<h2>${esc(t("ops.addMaint"))}</h2><form id="mf" novalidate><div class="fields"><label class="full">${esc(t("f.vehicle"))}<select name="u">${RW.store.list("units").map(u => `<option value="${u.id}">${esc(u.plate)} · ${esc(RW.fleetById(u.vehicleId).name)}</option>`).join("")}</select></label><label>${esc(t("f.date"))}<input type="date" name="d" value="${RW.time.addDays(RW.time.today(), 1)}"></label><label>${esc(t("f.time"))}<input type="time" name="tm" value="08:00"></label><label>${esc(t("f.hours"))}<input type="number" name="h" value="6" min="1"></label><label class="full">${esc(t("corp.repNote"))}<input name="n" value="Service"></label></div><div class="row end" style="margin-top:12px"><button class="btn">${esc(t("save"))}</button></div></form>`);
        $("#mf", md).addEventListener("submit", async e => { e.preventDefault(); const f = e.target, s = RW.time.toMs(f.d.value, f.tm.value); await RW.store.put("maintenance", { id: RW.uid("mnt"), unitId: f.u.value, start: s, end: s + (+f.h.value || 1) * H, note: f.n.value }); RW.modal.close(); RW.toast(t("saved"), "ok"); }); });
    },

    /* ---------------- Drivers ---------------- */
    drivers() {
      const today = RW.time.today(), now = Date.now(), soon = RW.time.addDays(today, 30);
      const books = RW.store.list("bookings").filter(b => b.status !== "cancelled");
      return `<h1>${esc(t("ops.tab.drivers"))}</h1><div class="scroll"><table class="stack"><thead><tr><th>${esc(t("f.name"))}</th><th>${esc(t("f.phone"))}</th><th>${esc(t("ops.langs"))}</th><th>${esc(t("ops.shift"))}</th><th>${esc(t("ops.licence"))}</th><th>${esc(t("ops.hours7"))}</th><th>${esc(t("ops.next"))}</th></tr></thead><tbody>
        ${RW.store.list("drivers").map(d => { const mine = books.filter(b => b.assignments.some(a => a.driverId === d.id));
          const hrs = mine.reduce((s, b) => s + RW.pricing.windows(b).reduce((x, w) => { const a = Math.max(w[0] + 30 * 6e4, now - 7 * 24 * H), e = Math.min(w[1] - 30 * 6e4, now); return x + Math.max(0, e - a); }, 0), 0) / H;
          const next = mine.filter(b => b.trip.startMs > now).sort((a, b) => a.trip.startMs - b.trip.startMs)[0];
          const lic = d.licenceExpiry < today ? `<span class="chip bad">${esc(t("ops.expired"))} ${esc(d.licenceExpiry)}</span>` : d.licenceExpiry <= soon ? `<span class="chip amber">${esc(t("ops.renew"))} ${esc(d.licenceExpiry)}</span>` : `<span class="mono small">${esc(d.licenceExpiry)}</span>`;
          return `<tr><td><b>${esc(d.name)}</b><br><span class="tiny dim">${esc(d.licenceClass)}</span></td><td class="mono small">${esc(d.phone)}</td><td class="small">${esc(d.languages.join(", "))}</td><td class="small">${esc(d.shift)}</td><td>${lic}</td><td class="mono">${hrs.toFixed(1)} h</td><td class="small">${next ? `<button class="linkbtn" data-open="${esc(next.id)}">${esc(next.id)}</button> ${esc(RW.time.rel(next.trip.startMs))}` : "—"}</td></tr>`; }).join("")}</tbody></table></div>`;
    },
    bind_drivers(m) { $$("[data-open]", m).forEach(b => b.onclick = () => O.openDrawer(b.dataset.open)); },

    /* ---------------- Enquiries (quotes that did not convert, deals, requests) ---------------- */
    enquiries() {
      const list = RW.store.list("enquiries").slice().sort((a, b) => b.at - a.at), reqs = RW.store.list("requests").filter(r => r.type === "replacement").sort((a, b) => b.at - a.at);
      return `<h1>${esc(t("ops.tab.enquiries"))}</h1><p class="muted small">${esc(t("ops.enqP"))}</p>
        ${reqs.length ? `<h2 style="font-size:20px">${esc(t("ops.repReqs"))}</h2><div class="alerts">${reqs.map(r => `<div class="alert ${r.status === "open" ? "" : "warn"}"><span><b class="mono">${esc(r.id)}</b> · ${esc(r.company || "")} · ${esc(r.vehicle || "")} · ${esc(RW.lmName(RW.lm(r.where)))} · ${esc(t("rep." + r.why))} · ${esc(RW.time.rel(r.at))}</span>${r.status === "open" ? `<button class="btn sm" data-rq="${esc(r.id)}">${esc(t("ops.dispatched"))}</button>` : `<span class="chip ok">${esc(t("ops.dispatchedDone"))}</span>`}</div>`).join("")}</div>` : ""}
        <div class="scroll"><table class="stack"><thead><tr><th>ID</th><th>${esc(t("f.date"))}</th><th>${esc(t("ops.source"))}</th><th>${esc(t("ops.customer"))}</th><th>${esc(t("ops.trip"))}</th><th>${esc(t("ops.quote"))}</th><th>${esc(t("pass.status"))}</th><th></th></tr></thead><tbody>
        ${list.map(e => `<tr><td class="mono small">${esc(e.id)}${e.kind === "deal" ? ' <span class="chip amber">deal</span>' : ""}</td><td class="small">${esc(RW.time.fmtShort(e.at))}</td><td><span class="chip">${esc(t("src." + e.source))}</span></td><td>${esc(e.name)}<br><span class="tiny dim mono">${esc(e.phone)}</span></td><td class="small">${esc(e.summary)}</td><td class="mono">${RW.money(e.total)}</td>
          <td><select data-es="${esc(e.id)}" aria-label="Status">${["open", "followed", "won", "lost"].map(s => `<option value="${s}" ${e.status === s ? "selected" : ""}>${esc(t("enq." + s))}</option>`).join("")}</select></td>
          <td><div class="row" style="flex-wrap:nowrap"><a class="btn wa sm" data-fu="${esc(e.id)}" href="${RW.waLink(e.phone, `Hello ${String(e.name).split(" ")[0]}, this is Runway Bus Rental following up on your quote (${RW.money(e.total)}). Shall we hold the vehicle for you?`)}" rel="noopener">${esc(t("ops.followUp"))}</a>${e.draft && e.status !== "won" ? `<button class="btn ghost sm" data-conv="${esc(e.id)}">${esc(t("ops.convert"))}</button>` : ""}</div></td></tr>`).join("")}</tbody></table></div>`;
    },
    bind_enquiries(m) {
      $$("[data-es]", m).forEach(s => s.onchange = async () => { const e = RW.store.get("enquiries", s.dataset.es); e.status = s.value; await RW.store.put("enquiries", e); });
      $$("[data-fu]", m).forEach(a => a.addEventListener("click", async () => { const e = RW.store.get("enquiries", a.dataset.fu); if (e.status === "open") { e.status = "followed"; e.followedAt = Date.now(); await RW.store.put("enquiries", e); } }));
      $$("[data-rq]", m).forEach(b => b.onclick = async () => { const r = RW.store.get("requests", b.dataset.rq); r.status = "dispatched"; await RW.store.put("requests", r); });
      $$("[data-conv]", m).forEach(b => b.onclick = async () => { const e = RW.store.get("enquiries", b.dataset.conv), d = e.draft; const tr = Object.assign({}, d.trip); if (tr.startMs < Date.now()) { tr.date = RW.time.addDays(RW.time.today(), 2); tr.startMs = RW.time.toMs(tr.date, tr.time); }
        const nb = await RW.bookings.create({ status: "requested", source: e.source, trip: tr, pax: d.pax, big: d.big, small: d.small, extras: d.extras, quote: d.quote, customer: d.customer, payment: { method: "driver", paid: 0 } }); e.status = "won"; e.bookingId = nb.id; await RW.store.put("enquiries", e); RW.toast(t("ops.converted", { id: nb.id }), "ok"); O.openDrawer(nb.id); });
    },

    /* ---------------- Revenue ---------------- */
    rng: 60,
    revenue() {
      const now = Date.now(), from = this.rng ? now - this.rng * 24 * H : 0;
      const all = RW.store.list("bookings").filter(b => b.trip.startMs >= from && b.trip.startMs <= now + 14 * 24 * H);
      const live = all.filter(b => b.status !== "cancelled"), rev = live.reduce((s, b) => s + b.quote.taxable, 0);
      const group = key => { const m = {}; live.forEach(b => { const k = key(b); m[k] = (m[k] || 0) + b.quote.taxable; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
      const hb = (rows) => { const mx = Math.max(1, ...rows.map(r => r[1])); return `<div class="hbars">${rows.map(([k, v]) => `<div class="hbar"><span>${esc(k)}</span><span class="b"><i style="width:${(v / mx * 100).toFixed(1)}%"></i></span><span class="v">${RW.money(v)}</span></div>`).join("")}</div>`; };
      this._weeks = (() => { const w = {}; live.forEach(b => { const d = RW.time.parts(b.trip.startMs); const ms = RW.time.toMs(d.date, "12:00") - d.dow * 864e5; const k = RW.time.parts(ms).date; w[k] = (w[k] || { r: 0, n: 0 }); w[k].r += b.quote.taxable; w[k].n++; }); return Object.entries(w).sort((a, b) => a[0].localeCompare(b[0])); })();
      return `<div class="row between"><h1>${esc(t("ops.tab.revenue"))}</h1><div class="row"><select data-rng aria-label="Range">${[[30, "30 days"], [60, "60 days"], [90, "90 days"], [0, "All"]].map(([v, l]) => `<option value="${v}" ${this.rng === v ? "selected" : ""}>${esc(l)}</option>`).join("")}</select><button class="btn ghost sm" data-rcsv>${esc(t("exportCsv"))}</button></div></div>
        <p class="tiny dim">${esc(t("ops.revP"))}</p>
        <div class="kpis"><div class="kpi"><span>${esc(t("ops.k.bookings"))}</span><b>${live.length}</b></div><div class="kpi"><span>${esc(t("ops.k.revenue"))}</span><b class="mono" style="font-size:24px">${RW.money(rev)}</b><small>${esc(t("ops.exVat"))}</small></div><div class="kpi"><span>${esc(t("ops.k.aov"))}</span><b class="mono" style="font-size:24px">${RW.money(live.length ? rev / live.length : 0)}</b></div><div class="kpi"><span>${esc(t("ops.k.cancel"))}</span><b>${all.length ? Math.round((all.length - live.length) / all.length * 100) : 0}%</b></div></div>
        <div class="card"><h3>${esc(t("ops.byWeek"))}</h3><svg class="chart" id="wchart" height="240" role="img" aria-label="Weekly revenue"></svg></div>
        <div class="grid2" style="margin-top:16px"><div class="card"><h3>${esc(t("ops.byService"))}</h3>${hb(group(b => t("tt." + b.trip.type)))}</div><div class="card"><h3>${esc(t("ops.bySource"))}</h3>${hb(group(b => t("src." + b.source)))}</div></div>
        <div class="card" style="margin-top:16px"><h3>${esc(t("ops.byVehicle"))}</h3>${hb(group(b => b.quote.vehicles.map(id => RW.fleetById(id).name).join(" + ")))}</div>`;
    },
    bind_revenue(m) {
      $("[data-rng]", m).onchange = e => { O.rng = +e.target.value; O.renderTab(true); };
      $("[data-rcsv]", m).onclick = () => { const csv = "week_start,bookings,revenue_ex_vat\n" + O._weeks.map(([k, v]) => `${k},${v.n},${Math.round(v.r)}`).join("\n"); RW.download("runway-revenue.csv", csv, "text/csv"); RW.copy(csv, t("csvCopied")); };
      const svg = $("#wchart", m), data = O._weeks;
      const draw = () => { const W = svg.clientWidth || 600, Hh = 240, pad = 34, mx = Math.max(1, ...data.map(d => d[1].r)), bw = (W - pad * 2) / Math.max(1, data.length), now = RW.time.today();
        svg.setAttribute("viewBox", `0 0 ${W} ${Hh}`);
        svg.innerHTML = [0, .5, 1].map(f => `<line x1="${pad}" x2="${W - 8}" y1="${Hh - 28 - f * (Hh - 50)}" y2="${Hh - 28 - f * (Hh - 50)}" stroke="#27344F"/><text x="${pad - 6}" y="${Hh - 24 - f * (Hh - 50)}" text-anchor="end">${f ? Math.round(mx * f / 1000) + "k" : "0"}</text>`).join("") +
          data.map(([k, v], i) => { const h = v.r / mx * (Hh - 50), x = pad + i * bw + bw * .15; return `<rect x="${x}" y="${Hh - 28 - h}" width="${bw * .7}" height="${h}" rx="3" fill="${k > now ? "#5a4a2a" : "#F5B43C"}"><title>${k}: ${RW.money(v.r)} (${v.n})</title></rect>${data.length < 16 || i % 2 === 0 ? `<text x="${x + bw * .35}" y="${Hh - 10}" text-anchor="middle">${k.slice(5)}</text>` : ""}`; }).join(""); };
      if (O._ro) O._ro.disconnect(); O._ro = new ResizeObserver(draw); O._ro.observe(svg); draw();
    },

    /* ---------------- Outbox (simulated WhatsApp + email) ---------------- */
    outbox() {
      const list = RW.store.list("outbox").slice().sort((a, b) => b.at - a.at).slice(0, 80);
      return `<h1>${esc(t("ops.tab.outbox"))}</h1><p class="muted small">${esc(t("ops.outP"))}</p>
        ${list.map(m => `<div class="card" style="margin-bottom:10px;padding:14px"><div class="row between"><span><span class="chip ${m.channel === "whatsapp" ? "ok" : ""}">${esc(m.channel)}</span> <span class="mono small">${esc(m.template)}</span> → <span class="mono small">${esc(m.to)}</span></span><span class="tiny dim">${esc(RW.time.fmtShort(m.at))} · ${esc(m.status)}</span></div><p class="small" style="white-space:pre-line;margin:8px 0">${esc(m.text)}</p>${m.link ? `<a class="btn wa sm" href="${esc(m.link)}" rel="noopener">${esc(t("ops.openWa"))}</a>` : ""}</div>`).join("") || `<p class="muted">${esc(t("ops.outEmpty"))}</p>`}`;
    },

    /* ---------------- Settings (owner) ---------------- */
    settings() {
      const co = RW.company(), cl = RW.claims(), P = RW.pricing.cfg(), BC = RW.pricing.bookingCfg(), CC = RW.pricing.cancelCfg(), ts = RW.testimonials();
      const F = ["airport", "transfer", "hourly", "half", "full", "extraHour", "perKm", "interEmirate", "monthly"];
      return `<h1>${esc(t("ops.tab.settings"))}</h1><div class="setgrid">
        <form class="card" id="s-co"><h2 style="font-size:22px">${esc(t("set.company"))}</h2><div class="fields">${[["tradingName", "Trading name"], ["legalName", "Legal name"], ["phone", "Phone"], ["whatsapp", "WhatsApp number (digits)"], ["email", "Email"], ["addressShort", "Address shown"], ["addressFull", "Full address (invoices)"], ["trn", "TRN (VAT)"]].map(([k, l]) => `<label>${esc(l)}<input name="${k}" value="${esc(co[k] || "")}"></label>`).join("")}</div><button class="btn" style="margin-top:14px">${esc(t("save"))}</button></form>
        <form class="card" id="s-cl"><h2 style="font-size:22px">${esc(t("set.claims"))}</h2><p class="muted small">${esc(t("set.claimsP"))}</p>${Object.entries(cl).map(([k, c]) => `<label class="toggle"><span>${esc(c.en)}${c.note ? `<br><span class="tiny dim">${esc(c.note)}</span>` : ""}</span><input type="checkbox" name="${k}" ${c.confirmed ? "checked" : ""}></label>`).join("")}
          <h3 style="margin-top:18px">${esc(t("set.testimonials"))}</h3><p class="muted small">${esc(t("set.testP"))}</p><label class="toggle"><span>${esc(t("set.testOn"))}</span><input type="checkbox" name="_ts" ${ts.confirmed ? "checked" : ""}></label>${ts.items.map((it, i) => `<label style="margin-top:10px">${esc(it.name)}<textarea name="_tt${i}" rows="2">${esc(it.text)}</textarea></label>`).join("")}
          <button class="btn" style="margin-top:14px">${esc(t("save"))}</button></form>
        <form class="card" id="s-rates"><h2 style="font-size:22px">${esc(t("set.rates"))}</h2><p class="muted small">${esc(t("set.ratesP"))}</p>
          <div class="scroll"><table class="rates"><thead><tr><th>Vehicle</th>${F.map(k => `<th>${esc(k)}</th>`).join("")}<th>Sample</th></tr></thead><tbody>${RW.fleet.map(v => `<tr><td class="small">${esc(v.name)}</td>${F.map(k => `<td><input type="number" step="any" min="0" name="${v.id}.${k}" value="${P.rates[v.id][k]}" aria-label="${esc(v.name)} ${k}"></td>`).join("")}<td><input type="checkbox" name="${v.id}.sample" ${P.rates[v.id].sample ? "checked" : ""} aria-label="${esc(v.name)} sample"></td></tr>`).join("")}</tbody></table></div>
          <h3 style="margin-top:18px">${esc(t("set.extras"))}</h3><div class="fields">${Object.keys(P.extras).map(k => `<label>${esc(RW.L(RW.cfg.extras.find(e => e.id === k)))}<input type="number" name="x.${k}" value="${P.extras[k]}"></label>`).join("")}</div>
          <h3 style="margin-top:18px">${esc(t("set.rules"))}</h3><div class="fields">
            <label>VAT %<input type="number" name="vatPct" value="${P.vatPct}"></label><label>Night starts<input type="time" name="nstart" value="${esc(P.night.start)}"></label><label>Night ends<input type="time" name="nend" value="${esc(P.night.end)}"></label><label>Night supplement %<input type="number" name="npct" value="${P.night.pct}"></label>
            <label>Minimum hours (hourly)<input type="number" name="minHours" value="${P.minHours}"></label><label>Salik per gate (est.)<input type="number" name="salik" value="${P.estimates.salikPerGate}"></label>
            <label class="full">Peak dates (one per line: YYYY-MM-DD, %, label)<textarea name="peaks" rows="4">${esc((P.peakDates || []).map(p => `${p.date}, ${p.pct}, ${p.label || ""}`).join("\n"))}</textarea></label></div>
          <button class="btn" style="margin-top:14px">${esc(t("save"))}</button></form>
        <form class="card" id="s-bk"><h2 style="font-size:22px">${esc(t("set.booking"))}</h2><div class="fields"><label>Minimum notice (hours)<input type="number" name="minNoticeHours" value="${BC.minNoticeHours}" min="0"></label><label>Price hold (minutes)<input type="number" name="holdMinutes" value="${BC.holdMinutes}"></label><label>Deposit %<input type="number" name="depositPct" value="${BC.depositPct}"></label>
          <label class="full">Cancellation tiers (one per line: hours before pickup, fee %)<textarea name="tiers" rows="4">${esc(CC.tiers.map(x => `${x.hoursBefore}, ${x.feePct}`).join("\n"))}</textarea></label><label class="toggle full"><span>Cancellation policy is a sample (not yet published by Runway)</span><input type="checkbox" name="csample" ${CC.sample ? "checked" : ""}></label></div>
          <p class="muted small">Languages: English and Arabic (full RTL) are live on the public site.</p><button class="btn" style="margin-top:6px">${esc(t("save"))}</button></form>
        <div class="card"><h2 style="font-size:22px">${esc(t("set.adapters"))}</h2><table class="stack"><tbody>${Object.entries(RW.cfg.adapters).filter(([k]) => !/Key|Url|Base/.test(k)).map(([k, v]) => `<tr><td>${esc(k)}</td><td class="mono">${esc(v)}</td></tr>`).join("")}</tbody></table><p class="tiny dim">${esc(t("set.adaptersP"))}</p></div>
        <div class="card"><h2 style="font-size:22px">${esc(t("set.data"))}</h2><div class="row"><button class="btn ghost" data-export>${esc(t("set.export"))}</button><button class="btn danger" data-reset>${esc(t("set.reset"))}</button></div>
          <h3 style="margin-top:18px">${esc(t("set.audit"))}</h3><ul class="small muted">${RW.store.list("audit").slice(-15).reverse().map(a => `<li>${esc(RW.time.fmtShort(a.at))} · ${esc(a.role)} · ${esc(a.action)} · ${esc(a.detail)}</li>`).join("")}</ul></div></div>`;
    },
    bind_settings(m) {
      const ok = () => RW.toast(t("saved"), "ok");
      $("#s-co", m).addEventListener("submit", async e => { e.preventDefault(); const f = e.target, o = {}; ["tradingName", "legalName", "phone", "whatsapp", "email", "addressShort", "addressFull", "trn"].forEach(k => o[k] = f[k].value.trim()); o.whatsapp = o.whatsapp.replace(/\D/g, ""); await RW.store.saveSettings({ company: Object.assign({}, RW.store.settings().company, o) }); RW.audit("settings.company", "updated"); ok(); });
      $("#s-cl", m).addEventListener("submit", async e => { e.preventDefault(); const f = e.target, cl = {}; Object.keys(RW.cfg.claims).forEach(k => cl[k] = f[k].checked); const ts = { confirmed: f._ts.checked, items: RW.testimonials().items.map((it, i) => ({ name: it.name, text: f["_tt" + i].value.trim() })) }; await RW.store.saveSettings({ claims: cl, testimonials: ts }); RW.audit("settings.claims", "updated"); ok(); });
      $("#s-rates", m).addEventListener("submit", async e => { e.preventDefault(); const f = e.target, P = JSON.parse(JSON.stringify(RW.pricing.cfg()));
        RW.fleet.forEach(v => { ["airport", "transfer", "hourly", "half", "full", "extraHour", "perKm", "interEmirate", "monthly"].forEach(k => { const n = +f[`${v.id}.${k}`].value; if (n >= 0) P.rates[v.id][k] = n; }); P.rates[v.id].sample = f[`${v.id}.sample`].checked; });
        Object.keys(P.extras).forEach(k => P.extras[k] = Math.max(0, +f["x." + k].value || 0)); P.vatPct = +f.vatPct.value; P.night = { start: f.nstart.value, end: f.nend.value, pct: +f.npct.value }; P.minHours = +f.minHours.value || 1; P.estimates.salikPerGate = +f.salik.value || 0;
        P.peakDates = f.peaks.value.split("\n").map(l => l.split(",").map(x => x.trim())).filter(a => /^\d{4}-\d{2}-\d{2}$/.test(a[0])).map(a => ({ date: a[0], pct: +a[1] || 0, label: a[2] || "" }));
        await RW.store.saveSettings({ pricing: P }); RW.audit("settings.rates", "updated"); ok(); });
      $("#s-bk", m).addEventListener("submit", async e => { e.preventDefault(); const f = e.target; const tiers = f.tiers.value.split("\n").map(l => l.split(",").map(x => +x.trim())).filter(a => a.length >= 2 && !isNaN(a[0]) && !isNaN(a[1])).map(a => ({ hoursBefore: a[0], feePct: a[1] }));
        await RW.store.saveSettings({ booking: { minNoticeHours: +f.minNoticeHours.value, holdMinutes: +f.holdMinutes.value || 30, depositPct: +f.depositPct.value }, cancellation: { sample: f.csample.checked, tiers: tiers.length ? tiers : RW.cfg.cancellation.tiers } }); RW.audit("settings.booking", "updated"); ok(); });
      $("[data-export]", m).onclick = () => { const s = JSON.stringify(RW.store.settings(), null, 2); RW.download("runway-settings.json", s, "application/json"); RW.copy(s); };
      $("[data-reset]", m).onclick = async () => { if (!await RW.modal.confirm(t("set.reset"), esc(t("set.resetP")), t("set.reset"))) return; await RW.store.reset(); RW.toast(t("set.resetDone"), "ok"); };
    }
  };

  /* ---------- alerts: unassigned within 3h, late pickups, overlapping assignments, licences, replacement requests ---------- */
  function alerts() {
    const now = Date.now(), out = [], B = RW.store.list("bookings"), today = RW.time.today(), soon = RW.time.addDays(today, 30);
    B.filter(b => ["requested", "confirmed"].includes(b.status) && b.trip.startMs > now && b.trip.startMs < now + 3 * H).forEach(b => out.push({ level: "", id: b.id, msg: t("al.unassigned", { id: b.id, rel: RW.time.rel(b.trip.startMs) }) }));
    B.filter(b => ["requested", "confirmed", "assigned"].includes(b.status) && b.trip.startMs < now && b.trip.startMs > now - 12 * H).forEach(b => out.push({ level: "", id: b.id, msg: t("al.late", { id: b.id, rel: RW.time.rel(b.trip.startMs) }) }));
    const seen = new Set();
    B.filter(b => !["cancelled", "completed"].includes(b.status) && b.assignments.length && RW.pricing.windows(b).some(w => w[1] > now)).forEach(b => RW.bookings.conflicts(b, b.assignments).filter(c => c.type !== "seats" || true).forEach(c => { const k = [b.id, c.other].sort().join() + c.type; if (seen.has(k)) return; seen.add(k); out.push({ level: "", id: b.id, msg: t("al.overlap", { id: b.id, m: c.msg }) }); }));
    RW.store.list("drivers").forEach(d => { if (d.licenceExpiry < today) out.push({ level: "", msg: t("al.licExp", { n: d.name, d: d.licenceExpiry }) }); else if (d.licenceExpiry <= soon) out.push({ level: "warn", msg: t("al.licSoon", { n: d.name, d: d.licenceExpiry }) }); });
    RW.store.list("requests").filter(r => r.type === "replacement" && r.status === "open").forEach(r => out.push({ level: "", msg: t("al.replacement", { id: r.id, c: r.company || "", w: RW.lmName(RW.lm(r.where)) }) }));
    B.filter(b => b.status === "requested" && b.source === "website" && now - b.createdAt < 24 * H).forEach(b => out.push({ level: "warn", id: b.id, msg: t("al.newWeb", { id: b.id, rel: RW.time.rel(b.createdAt) }) }));
    return out;
  }
  RW.ops.alerts = alerts;
})(window.RW);
