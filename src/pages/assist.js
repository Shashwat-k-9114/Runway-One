/* pages/assist.js · WhatsApp-style assistant (rule-based, same pricing engine; LLM slot via adapters.assistant) and the 90-second guided tour */
(function (RW) {
  const t = RW.t.bind(RW), esc = RW.esc, $ = RW.$, $$ = RW.$$;
  const norm = s => String(s || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).toLowerCase();
  const num = s => { const m = norm(s).match(/(\d{1,3})\s*(people|persons|pax|passengers|guests|of us|staff|شخص|أشخاص|راكب|ركاب)?/); return m ? +m[1] : null; };

  /* ======================= Assistant ======================= */
  const A = RW.chat = {
    log: [], slots: null, open: false,
    toggle(force) { this.open = force != null ? force : !this.open; const p = $("#chat"); p.hidden = !this.open; $("#chatfab").setAttribute("aria-expanded", this.open); if (this.open) { if (!this.log.length) this.bot(t("ch.hello"), this.menu()); this.draw(); setTimeout(() => $("#chatin").focus(), 50); } },
    menu() { return [["ch.m.vehicle", "vehicle"], ["ch.m.airport", "airport price"], ["ch.m.book", "book"], ["ch.m.cancel", "cancellation"], ["ch.m.pay", "payment"], ["ch.m.areas", "areas"], ["ch.m.human", "human"]].map(([k, v]) => ({ label: t(k), value: v })); },
    bot(text, chips, html) { this.log.push({ who: "bot", text, chips, html }); },
    me(text) { this.log.push({ who: "me", text }); },
    draw() {
      const L = $("#chatlog"); if (!L) return;
      L.innerHTML = this.log.map((m, i) => `<div class="msg ${m.who}">${esc(m.text)}${m.html || ""}</div>${m.chips && i === this.log.length - 1 ? `<div class="chips">${m.chips.map(c => `<button data-chip="${esc(c.value)}">${esc(c.label)}</button>`).join("")}</div>` : ""}`).join("");
      L.scrollTop = L.scrollHeight;
      $$("[data-chip]", L).forEach(b => b.onclick = () => this.send(b.dataset.chip, b.textContent));
      $$("[data-chatbook]", L).forEach(b => b.onclick = () => { RW.booking.prefill(JSON.parse(b.dataset.chatbook), 3); this.toggle(false); location.hash = "book"; if (RW.router.current === "book") RW.router.render(); });
    },
    async send(value, shown) {
      this.me(shown || value);
      if (RW.adapters.assistant.mode === "llm") { try { const r = await RW.adapters.assistant.ask(this.log); this.bot(r.text, r.chips); } catch (e) { this.reply(value); } }
      else this.reply(value);
      this.draw();
    },
    reply(raw) {
      const s = norm(raw), co = RW.company();
      if (this.slots) return this.fill(raw);
      if (this.pending && num(s)) { const p = this.pending; this.pending = null; return p === "airport" ? this.airport(s, num(s)) : this.vehicle(num(s)); }
      if (/human|person|agent|whatsapp|call|staff member|إنسان|موظف|شخص حقيقي|واتساب/.test(s)) return this.bot(t("ch.human"), null, `<br><a class="btn wa sm" style="margin-top:8px" href="${RW.waLink(co.whatsapp, t("wa.hello"))}" rel="noopener">WhatsApp ${esc(co.phone)}</a>`);
      if (/^book|book a|reserve|احجز|حجز/.test(s)) { this.slots = { step: "type" }; return this.bot(t("ch.b.type"), ["airport", "p2p", "hourly", "citytour", "event"].map(k => ({ label: t("tt." + k), value: k }))); }
      if (/cancel|refund|إلغاء|الغاء|استرداد/.test(s)) { const C = RW.pricing.cancelCfg(); return this.bot(t("ch.cancel", { tiers: C.tiers.map(x => t("ch.tier", { h: x.hoursBefore, p: x.feePct })).join("\n") }) + (C.sample ? "\n" + t("trips.policySample") : ""), this.menu()); }
      if (/pay|card|cash|invoice|bank|دفع|بطاقة|نقد|فاتورة|تحويل/.test(s)) return this.bot(t("ch.pay"), this.menu());
      if (/area|emirate|abu dhabi|sharjah|ajman|where do you|المناطق|الإمارات|أبوظبي|الشارقة|عجمان/.test(s) && !/airport|مطار/.test(s)) return this.bot(t("ch.areas"), this.menu());
      if (/toll|salik|parking|سالك|مواقف/.test(s)) return this.bot(t("policy.tolls"), this.menu());
      if (/driver|self.?drive|سائق/.test(s)) return this.bot(t("ch.driver"), this.menu());
      if (/hour|open|24|time|ساعات|مفتوح/.test(s) && !/\d+\s*(people|pax)/.test(s)) return this.bot(RW.claim("service247") ? t("ch.hours") : t("ch.hoursAsk"), this.menu());
      if (/airport|dxb|dwc|auh|shj|terminal|flight|مطار/.test(s)) {
        const n = num(s); if (!n) { this.pending = "airport"; return this.bot(t("ch.howMany")); }
        return this.airport(s, n);
      }
      if (/vehicle|bus|van|coach|seat|fit|group|people|pax|which|مركبة|حافلة|باص|مقعد|مجموعة|أشخاص/.test(s) || num(s)) {
        const n = num(s); if (!n) { this.pending = "vehicle"; return this.bot(t("ch.howMany")); }
        if (this.pending === "airport") { this.pending = null; return this.airport(s, n); }
        this.pending = null; return this.vehicle(n);
      }
      return this.bot(t("ch.fallback"), this.menu());
    },
    vehicle(n) {
      const r = RW.pricing.recommend(n, Math.round(n * 0.5), Math.round(n * 0.5)), o = r.options[0];
      if (!o) return this.bot(t("ch.tooMany"), this.menu());
      return this.bot(t("ch.vehicle", { n, v: o.ids.map(id => RW.vName(RW.fleetById(id))).join(" + "), s: o.seats, b: o.bags }), [{ label: t("ch.m.airport"), value: "airport " + n }, { label: t("ch.m.book"), value: "book" }]);
    },
    airport(s, n) {
      const ap = (s.match(/dxb|dwc|auh|shj/) || ["dxb"])[0].toUpperCase();
      const STOP = new Set(["dubai", "city", "international", "airport", "abu", "dhabi", "sharjah", "ajman", "zone", "free", "park", "area", "island"]);
      const score = l => { if (s.includes(l.name_ar)) return 9; if (new RegExp("\\b" + l.code.toLowerCase() + "\\b").test(s)) return 8; return l.name.toLowerCase().split(/[\s,()]+/).filter(w => w.length > 3 && !STOP.has(w) && s.includes(w)).length; };
      const dest = RW.landmarks.filter(l => l.kind !== "airport").map(l => [l, score(l)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).map(x => x[0])[0] || RW.lm("downtown");
      const r = RW.pricing.recommend(n, Math.round(n * 0.5), Math.round(n * 0.3));
      const q = RW.pricing.quote({ tripType: "airport", direction: "arrival", from: RW.cfg.airports[ap], to: dest.id, date: RW.time.addDays(RW.time.today(), 3), time: "12:00", pax: n, big: Math.round(n * 0.5), small: Math.round(n * 0.3), vehicles: r.best, extras: {} });
      const pre = { tripType: "airport", direction: "arrival", airport: ap, to: dest.id, pax: n, big: Math.round(n * 0.5), small: Math.round(n * 0.3) };
      return this.bot(t("ch.airport", { ap, d: RW.lmName(dest), n, v: r.best.map(id => RW.vName(RW.fleetById(id))).join(" + "), p: RW.money(q.total) }) + (q.sample ? "\n" + t("q.sampleShort") : "") + "\n" + t("ch.airportNote"), null, `<br><button class="btn sm" style="margin-top:8px" data-chatbook='${esc(JSON.stringify(pre))}'>${esc(t("ch.continue"))}</button>`);
    },
    fill(raw) {
      const S = this.slots, s = norm(raw);
      if (S.step === "type") { const k = RW.pricing.TRIP_TYPES.find(x => s.includes(x) || s === norm(t("tt." + x))) || (/airport|مطار/.test(s) ? "airport" : null); if (!k) return this.bot(t("ch.b.type")); S.tripType = k; S.step = "date"; return this.bot(t("ch.b.date"), [{ label: t("ch.tomorrow"), value: "tomorrow" }, { label: t("ch.in3"), value: RW.time.addDays(RW.time.today(), 3) }]); }
      if (S.step === "date") { let d = null; if (/tomorrow|غدا|غداً|بكرة/.test(s)) d = RW.time.addDays(RW.time.today(), 1); else if (/today|اليوم/.test(s)) d = RW.time.today(); else { const m = s.match(/(\d{4})-(\d{1,2})-(\d{1,2})/) || null, m2 = s.match(/(\d{1,2})[\/.](\d{1,2})(?:[\/.](\d{2,4}))?/); if (m) d = `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`; else if (m2) { const y = m2[3] ? (m2[3].length === 2 ? "20" + m2[3] : m2[3]) : RW.time.today().slice(0, 4); d = `${y}-${m2[2].padStart(2, "0")}-${m2[1].padStart(2, "0")}`; } }
        if (!d || d < RW.time.today()) return this.bot(t("ch.b.dateBad")); S.date = d; S.step = "time"; return this.bot(t("ch.b.time")); }
      if (S.step === "time") { const m = s.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm|ص|م)?/); if (!m) return this.bot(t("ch.b.time")); let h = +m[1]; const mi = m[2] || "00"; if (/pm|م/.test(m[3] || "") && h < 12) h += 12; if (/am|ص/.test(m[3] || "") && h === 12) h = 0; if (h > 23) return this.bot(t("ch.b.time")); S.time = `${String(h).padStart(2, "0")}:${mi}`; S.step = "pax"; return this.bot(t("ch.howMany")); }
      if (S.step === "pax") { const n = num(s); if (!n) return this.bot(t("ch.howMany")); S.pax = n; S.step = "from"; return this.bot(S.tripType === "airport" ? t("ch.b.where") : t("ch.b.from")); }
      if (S.step === "from") { const l = RW.adapters.maps.search(raw)[0]; if (!l) return this.bot(t("ch.b.unknown")); S.place = l.id; S.step = "done";
        const pre = { tripType: S.tripType, date: S.date, time: S.time, pax: S.pax, big: Math.round(S.pax * 0.5), small: Math.round(S.pax * 0.5) };
        if (S.tripType === "airport") Object.assign(pre, { direction: "arrival", airport: "DXB", to: l.id }); else pre.from = l.id;
        const ids = RW.pricing.recommend(pre.pax, pre.big, pre.small).best; this.slots = null;
        return this.bot(t("ch.b.done", { tt: t("tt." + S.tripType), d: S.date, tm: S.time, n: S.pax, p: RW.lmName(l), v: ids.map(id => RW.vName(RW.fleetById(id))).join(" + ") }), null, `<br><button class="btn sm" style="margin-top:8px" data-chatbook='${esc(JSON.stringify(pre))}'>${esc(t("ch.continue"))}</button>`); }
    }
  };

  /* ======================= Guided tour (~90 s) ======================= */
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const T = RW.tour = {
    i: 0, on: false, paused: false, timer: null, bookingId: null,
    steps: [
      { k: 1, ms: 9000, run: () => { const now = RW.time.parts(Date.now()); const tonight = RW.time.toMs(now.date, "23:40") - Date.now() > 3.5 * 3.6e6; const date = tonight ? now.date : RW.time.addDays(now.date, 1);
          RW.booking.prefill({ tripType: "airport", direction: "arrival", airport: "DXB", flight: "EK 512", date, time: "23:40", to: "jbr", pickupNote: "Arrivals, Terminal 3", pax: 30, big: 4, small: 0 }, 2); go("book"); } },
      { k: 2, ms: 8000, run: () => RW.booking.go(3) },
      { k: 3, ms: 7000, run: () => { RW.booking.s.extras = { meetGreet: 1, water: 1 }; RW.booking.save(); RW.booking.go(4); } },
      { k: 4, ms: 10000, run: () => RW.booking.go(5) },
      { k: 5, ms: 12000, run: async () => { const s = RW.booking.s; s.customer = { name: "Tour Guest (sample)", phone: "050 123 4567", email: "tour.guest@example.com", company: "" }; s.payMethod = "deposit"; s.agree = true; RW.booking.go(6); await wait(2200); const b = await RW.booking.submit({ auto: true }); T.bookingId = b && b.id; } },
      { k: 6, ms: 8000, run: () => { RW.session = { role: "owner", name: "Muhammad Furqan" }; try { sessionStorage.setItem("rw1.ops", JSON.stringify(RW.session)); } catch (e) {} RW.ops.tab = "today"; go("ops"); } },
      { k: 7, ms: 10000, run: async () => { const b = RW.store.get("bookings", T.bookingId); if (!b) return; RW.ops.openDrawer(b.id); await wait(1500);
          const unit = RW.store.list("units").find(u => u.vehicleId === "coaster"); const drv = RW.store.list("drivers").find(d => d.licenceExpiry >= RW.time.today() && !RW.bookings.conflicts(b, [{ unitId: unit.id, driverId: d.id }]).length);
          RW.ops._draft = { id: b.id, a: [{ unitId: unit.id, driverId: drv ? drv.id : "" }] }; RW.ops.openDrawer(b.id, true); await wait(2000);
          if (!RW.bookings.conflicts(b, RW.ops._draft.a).length && drv) { await RW.bookings.assign(b, RW.ops._draft.a, false); RW.ops._draft = null; RW.ops.openDrawer(b.id, true); RW.toast(t("ops.assigned"), "ok"); } } },
      { k: 8, ms: 11000, run: async () => { RW.ops.closeDrawer(); const b = RW.store.get("bookings", T.bookingId); if (b) { await RW.bookings.setStatus(b, "enroute", "Tour: driver on the way"); RW.track.setId(b.id); } go("track"); } },
      { k: 9, ms: 0, run: () => {} }
    ],
    start() { if (this.on) return; this.on = true; this.i = 0; this.paused = false; RW.chat.toggle(false); this.step(); },
    async step() {
      clearTimeout(this.timer); const s = this.steps[this.i]; if (!s) return this.stop();
      this.cap(s); try { await s.run(); } catch (e) { console.error(e); }
      if (s.ms && !this.paused) this.timer = setTimeout(() => this.next(), s.ms);
    },
    next() { if (!this.on) return; this.i++; if (this.i >= this.steps.length) return this.stop(); this.step(); },
    stop() { this.on = false; clearTimeout(this.timer); const c = $("#tourcap"); c && c.remove(); },
    cap(s) {
      let c = $("#tourcap"); if (!c) { c = document.createElement("div"); c.id = "tourcap"; c.className = "tourcap"; c.setAttribute("role", "status"); c.setAttribute("aria-live", "polite"); document.body.appendChild(c); }
      const last = this.i === this.steps.length - 1;
      c.innerHTML = `<div class="prog"><i style="width:${((this.i + 1) / this.steps.length * 100).toFixed(0)}%"></i></div><b>${esc(t("tour.s" + s.k + ".t"))}</b><p>${esc(t("tour.s" + s.k + ".p"))}</p>${last ? `<div style="margin:4px 0 12px">${RW.builtBy("chip")}</div>` : ""}
        <div class="row">${last ? `<a class="btn sm" href="#before-after">${esc(t("nav.ba"))}</a><button class="btn ghost sm" data-tx>${esc(t("close"))}</button>` : `<button class="btn sm" data-tn>${esc(t("next"))}</button><button class="btn ghost sm" data-tp>${esc(this.paused ? t("tour.resume") : t("tour.pause"))}</button><button class="linkbtn" data-tx>${esc(t("tour.exit"))}</button>`}</div>`;
      const n = $("[data-tn]", c); n && (n.onclick = () => this.next());
      const p = $("[data-tp]", c); p && (p.onclick = () => { this.paused = !this.paused; if (this.paused) clearTimeout(this.timer); else this.timer = setTimeout(() => this.next(), 3000); this.cap(s); });
      $$("[data-tx]", c).forEach(x => x.onclick = () => this.stop());
    }
  };
  function go(h) { if (location.hash === "#" + h) RW.router.render(); else location.hash = h; }

  /* floating controls */
  RW.floating = () => {
    const ops = RW.router.current === "ops";
    $("#tourfab").innerHTML = `${RW.icon("plane")}<span>${esc(t("tour.btn"))}</span>`;
    $("#chatfab").hidden = ops; $("#tourfab").classList.toggle("right", ops); $("#chatfab").setAttribute("aria-label", t("ch.open"));
    if (ops && A.open) A.toggle(false);
    $("#chathead").innerHTML = `${RW.mark()}<div><b>${esc(t("ch.title"))}</b><small>${esc(t("ch.sub"))}</small></div><button class="modal-x" style="position:static;margin-inline-start:auto" data-chatx aria-label="${esc(t("close"))}">×</button>`;
    $("#chatin").placeholder = t("ch.ph"); $("#chatsend").textContent = t("ch.send");
    $("[data-chatx]").onclick = () => A.toggle(false);
  };
  document.addEventListener("click", e => { if (e.target.closest("[data-tour]")) T.start(); });
  RW.initFloating = () => {
    $("#tourfab").onclick = () => T.on ? T.stop() : T.start();
    $("#chatfab").onclick = () => A.toggle();
    $("#chatform").addEventListener("submit", e => { e.preventDefault(); const i = $("#chatin"), v = i.value.trim(); if (!v) return; i.value = ""; A.send(v); });
  };
})(window.RW);
