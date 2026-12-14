/* pages/booking.js · the seven-step booking flow, boarding pass, calendar export */
(function (RW) {
  const t = RW.t.bind(RW), esc = RW.esc, $ = RW.$, $$ = RW.$$;
  const DKEY = "rw1.draft";
  const STEPS = ["s.trip", "s.when", "s.group", "s.extras", "s.quote", "s.pay", "s.done"];
  const TT_ICON = { airport: "plane", p2p: "route", hourly: "clock", fullday: "clock", citytour: "skyline", interemirate: "globe", event: "spark", multiday: "book", contract: "badge" };
  const isAirport = id => { const l = RW.lm(id); return l && l.kind === "airport"; };

  const blank = () => ({ step: 1, maxStep: 1, tripType: "airport", direction: "arrival", airport: "DXB", flight: "", meet: false, from: RW.cfg.airports.DXB, to: "", pickupNote: "", stops: [], date: "", time: "", returnTrip: false, returnDate: "", returnTime: "", hours: 4, days: 2, cityPreset: "dubai", contractKind: "staff", months: 6, tripsPerDay: 2, pax: 2, big: 1, small: 1, vehicleMode: "auto", vehicles: [], extras: {}, customer: { name: "", phone: "", email: "", company: "" }, payMethod: "deposit", agree: false, holdUntil: 0, savedAt: 0 });

  const B = RW.booking = {
    s: null, errs: {},
    load() { try { const d = JSON.parse(localStorage.getItem(DKEY) || "null"); if (d && d.v === 1) return Object.assign(blank(), d.s); } catch (e) {} return blank(); },
    save() { B.s.savedAt = Date.now(); try { localStorage.setItem(DKEY, JSON.stringify({ v: 1, s: B.s })); } catch (e) {} const el = $("#saved"); if (el) el.textContent = t("bk.saved"); },
    clear() { try { localStorage.removeItem(DKEY); } catch (e) {} },
    prefill(o, step) { B.s = Object.assign(blank(), o); if (B.s.tripType === "airport") syncAirport(); if (step) { B.s.step = step; B.s.maxStep = Math.max(step, 1); } B.errs = {}; B.save(); },
    mount(el) { B.el = el; if (!B.s) B.s = B.load(); B.render(); },
    req() { const s = B.s; return { tripType: s.tripType, direction: s.direction, from: s.from, to: s.to, stops: s.stops.filter(Boolean), date: s.date, time: s.time, returnTrip: s.returnTrip, hours: s.hours, days: s.days, cityPreset: s.cityPreset, months: s.months, tripsPerDay: s.tripsPerDay, pax: s.pax, big: s.big, small: s.small, vehicles: B.vehicles(), extras: s.extras }; },
    vehicles() { const s = B.s; return s.vehicleMode === "manual" && s.vehicles.length ? s.vehicles : RW.pricing.recommend(s.pax, s.big, s.small).best; },
    quote() { return RW.pricing.quote(B.req()); },
    go(n) { if (n > B.s.step) { for (let i = B.s.step; i < n; i++) { if (!B.validate(i)) { B.s.step = i; B.render(); B.focusErr(); return false; } } } B.s.step = n; B.s.maxStep = Math.max(B.s.maxStep, n); if (n === 5 && B.s.holdUntil < Date.now()) B.s.holdUntil = Date.now() + RW.pricing.bookingCfg().holdMinutes * 6e4; B.save(); B.render(); window.scrollTo({ top: 0 }); const h = $("#bk-h"); h && h.focus({ preventScroll: true }); return true; },
    focusErr() { const f = $("[aria-invalid=true]", B.el); f && f.focus(); },

    validate(step) {
      const s = B.s, e = {};
      if (step === 2) {
        const BC = RW.pricing.bookingCfg();
        if (!s.date) e.date = t("e.date"); if (!s.time) e.time = t("e.time");
        if (s.date && s.time) { const ms = RW.time.toMs(s.date, s.time); if (ms < Date.now()) e.time = t("e.past"); else if (ms < Date.now() + BC.minNoticeHours * 3.6e6) e.time = t("e.notice", { h: BC.minNoticeHours }); }
        if (!s.from) e.from = t("e.place"); if (["p2p", "interemirate", "event", "contract"].includes(s.tripType) && !s.to) e.to = t("e.place");
        if (s.tripType === "airport") { if (!(s.direction === "arrival" ? s.to : s.from)) e.place = t("e.place"); if (s.direction === "arrival" && !RW.valid.flight(s.flight)) e.flight = t("e.flight"); if (s.direction === "departure" && s.flight && !RW.valid.flight(s.flight)) e.flight = t("e.flight"); }
        if (s.returnTrip) { if (!s.returnDate || !s.returnTime) e.ret = t("e.ret"); else if (RW.time.toMs(s.returnDate, s.returnTime) <= RW.time.toMs(s.date, s.time)) e.ret = t("e.retAfter"); }
        if (["hourly", "event"].includes(s.tripType) && !(s.hours >= 1)) e.hours = t("e.hours");
      }
      if (step === 3) {
        if (!(s.pax >= 1)) e.pax = t("e.pax"); if (s.pax > RW.pricing.bookingCfg().maxPax) e.pax = t("e.paxMax");
        const f = RW.pricing.fitsAllocation(B.vehicles(), s.pax, s.big, s.small); if (!f.seatsOk) e.veh = t("e.seats", { s: f.seats, p: s.pax });
      }
      if (step === 6) {
        const c = s.customer;
        if (c.name.trim().length < 2) e.name = t("e.name"); if (!RW.valid.phone(c.phone)) e.phone = t("e.phone"); if (!RW.valid.email(c.email)) e.email = t("e.email");
        if (s.payMethod === "invoice" && !c.company.trim()) e.company = t("e.company");
        if (!s.agree) e.agree = t("e.agree");
      }
      B.errs = e; return !Object.keys(e).length;
    },

    render() {
      const s = B.s, el = B.el; if (!el || B._rendering) return; B._rendering = true; try { B._render(s, el); } finally { B._rendering = false; }
    },
    _render(s, el) {
      const q = s.step >= 2 && s.step <= 6 ? B.quote() : null;
      el.innerHTML = `<div class="book wrap">
        ${s.step < 7 ? rail(s) : ""}
        <div class="${s.step < 7 ? "bk-grid" : ""}">
          <div class="bk-panel" id="bkpanel">${[null, step1, step2, step3, step4, step5, step6, step7][s.step](s, q)}
            ${s.step < 7 ? `<div class="bk-nav">${s.step > 1 ? `<button class="btn ghost" data-back>${esc(t("back"))}</button>` : "<span></span>"}${s.step < 6 ? `<button class="btn" data-next>${esc(s.step === 5 ? t("bk.toDetails") : t("next"))}</button>` : ""}</div><p class="saved" id="saved" aria-live="polite">${s.savedAt ? esc(t("bk.saved")) : ""}</p>` : ""}
          </div>
          ${s.step > 1 && s.step < 7 ? summary(s, q) : ""}
        </div></div>`;
      bind(s);
    },

    async submit(opts = {}) {
      const s = B.s; if (!B.validate(6)) { B.render(); B.focusErr(); return; }
      if (s.holdUntil < Date.now()) { s.holdUntil = Date.now() + RW.pricing.bookingCfg().holdMinutes * 6e4; RW.toast(t("bk.holdRefreshed")); }
      const q = B.quote(), id = RW.ref(), c = s.customer;
      let payment = { method: s.payMethod, paid: 0 };
      if (s.payMethod === "deposit" || s.payMethod === "full") {
        const amt = s.payMethod === "deposit" ? q.deposit : q.total;
        const r = await RW.adapters.payments.checkout({ amount: amt, ref: id, description: `${id} · ${t(s.payMethod === "deposit" ? "pay.deposit" : "pay.full")}`, name: c.name, email: c.email, auto: opts.auto });
        if (!r.ok) { RW.toast(t("pay.notDone"), "bad"); return; }
        payment = { method: s.payMethod, paid: amt, txn: r.txn, last4: r.last4, at: Date.now() };
      }
      const trip = { type: s.tripType, direction: s.tripType === "airport" ? s.direction : undefined, airport: s.tripType === "airport" ? s.airport : undefined, flight: s.flight || undefined, meet: !!s.extras.meetGreet, from: s.from, to: s.to, pickupNote: s.pickupNote, stops: s.stops.filter(Boolean), date: s.date, time: s.time, startMs: RW.time.toMs(s.date, s.time), returnTrip: s.returnTrip && RW.pricing.TRANSFER.includes(s.tripType), returnDate: s.returnDate, returnTime: s.returnTime, returnStartMs: s.returnTrip ? RW.time.toMs(s.returnDate, s.returnTime) : undefined, hours: s.hours, days: s.days, cityPreset: s.cityPreset, contractKind: s.contractKind, months: s.months, tripsPerDay: s.tripsPerDay };
      const b = await RW.bookings.create({ id, status: payment.paid ? "confirmed" : "requested", source: opts.source || "website", trip, pax: s.pax, big: s.big, small: s.small, extras: s.extras, quote: q, customer: { name: c.name.trim(), phone: RW.valid.normPhone(c.phone), email: c.email.trim(), company: c.company.trim() }, payment, lang: RW.lang });
      await RW.adapters.messaging.send(b.customer.phone, "booking_confirmation", b);
      await RW.adapters.messaging.send(RW.company().whatsapp, "runway_new_booking", b);
      await RW.adapters.email.send(b.customer.email, `Booking ${b.id} · Runway Bus Rental`, RW.bookingText(b), b.id);
      if (s.tripType === "contract") await RW.store.put("enquiries", { id: "ENQ-" + b.id.slice(3), at: Date.now(), source: "website", name: b.customer.name, phone: b.customer.phone, email: b.customer.email, summary: "Contract request · " + RW.summary(b), total: q.total, status: "open", kind: "deal", bookingId: b.id });
      B.clear(); B.s = blank(); B.s.step = 7; B.s.confirmedId = b.id; B.render(); window.scrollTo({ top: 0 });
      return b;
    }
  };

  function syncAirport() { const s = B.s, ap = RW.cfg.airports[s.airport] || RW.cfg.airports.DXB; const other = [s.from, s.to].find(x => x && !isAirport(x)) || ""; if (s.direction === "arrival") { s.from = ap; s.to = other; } else { s.from = other; s.to = ap; } }
  RW.booking.syncAirport = () => syncAirport();

  /* ---------- progress rail styled as a flight path ---------- */
  function rail(s) {
    const n = STEPS.length, xs = STEPS.map((_, i) => 30 + i * (940 / (n - 1)));
    const yy = i => 46 - Math.sin(i / (n - 1) * Math.PI) * 30;
    const d = xs.map((x, i) => (i ? "L" : "M") + x + "," + yy(i).toFixed(1)).join("");
    const cur = s.step - 1, px = xs[cur], py = yy(cur);
    return `<nav class="flightpath" aria-label="${esc(t("bk.progress"))}">
      <svg viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="#34446A" stroke-width="2" stroke-dasharray="6 7"/><path d="${xs.slice(0, cur + 1).map((x, i) => (i ? "L" : "M") + x + "," + yy(i).toFixed(1)).join("")}" fill="none" stroke="#F5B43C" stroke-width="3"/>
      ${xs.map((x, i) => `<circle cx="${x}" cy="${yy(i).toFixed(1)}" r="${i === cur ? 0 : 6}" fill="${i < cur ? "#F5B43C" : "#0B1426"}" stroke="${i <= cur ? "#F5B43C" : "#34446A"}" stroke-width="2"/>`).join("")}
      <g transform="translate(${px},${py.toFixed(1)}) rotate(${cur < 3 ? -18 : cur > 3 ? 18 : 0})"><circle r="15" fill="#F5B43C"/><path d="M-8 0h16M2-6l6 6-6 6M-6-4v8" stroke="#1B1204" stroke-width="2.4" fill="none" stroke-linecap="round"/></g></svg>
      <div class="fp-labels">${STEPS.map((k, i) => `<button ${i + 1 === s.step ? 'aria-current="step"' : ""} class="${i + 1 < s.step ? "done" : ""}" data-goto="${i + 1}" ${i + 1 > s.maxStep || i === 6 ? "disabled" : ""}><span class="mono">${i + 1}</span> <span class="lbl">${esc(t(k))}</span></button>`).join("")}</div></nav>`;
  }

  /* ---------- live summary ---------- */
  function summary(s, q) {
    const f = RW.lm(s.from), to = RW.lm(s.to), veh = B.vehicles().map(id => RW.vName(RW.fleetById(id)));
    return `<aside class="summary" aria-label="${esc(t("bk.summary"))}"><h3>${esc(t("bk.summary"))}</h3><dl>
      <dt>${esc(t("f.tripType"))}</dt><dd>${esc(t("tt." + s.tripType))}</dd>
      ${s.date ? `<dt>${esc(t("f.when"))}</dt><dd>${esc(RW.time.fmtDate(s.date))} ${esc(s.time)}</dd>` : ""}
      ${f ? `<dt>${esc(t("f.from"))}</dt><dd>${esc(RW.lmName(f))}</dd>` : ""}${to ? `<dt>${esc(t("f.to"))}</dt><dd>${esc(RW.lmName(to))}</dd>` : ""}
      <dt>${esc(t("f.pax"))}</dt><dd>${s.pax}</dd><dt>${esc(t("f.vehicle"))}</dt><dd>${esc(veh.join(" + "))}</dd>
      ${q && q.km ? `<dt>${esc(t("f.distance"))}</dt><dd>~${q.km} km</dd>` : ""}</dl>
      ${q ? `<div class="tot"><span>${esc(q.perMonth ? t("q.perMonth") : t("q.total"))}</span><span>${RW.money(q.total)}</span></div><p class="tiny dim" style="margin:6px 0 0">${esc(t("q.inclVat"))}${q.sample ? " · " + esc(t("q.sampleShort")) : ""}</p>` : ""}
    </aside>`;
  }

  const ferr = k => B.errs[k] ? `<span class="ferr" id="e-${k}">${esc(B.errs[k])}</span>` : "";
  const inv = k => B.errs[k] ? `aria-invalid="true" aria-describedby="e-${k}"` : "";
  const stepper = (name, val, min, max, label) => `<label>${esc(label)}<div class="stepper"><button type="button" data-dec="${name}" aria-label="${esc(t("less"))} ${esc(label)}">−</button><input type="number" inputmode="numeric" name="${name}" value="${val}" min="${min}" max="${max}" ${inv(name)}><button type="button" data-inc="${name}" aria-label="${esc(t("more"))} ${esc(label)}">+</button></div>${ferr(name)}</label>`;
  const place = (name, label, val, ph) => `<label class="ac">${esc(label)}<input id="pl-${name}" data-place="${name}" value="${esc(RW.lmName(RW.lm(val)))}" data-id="${esc(val || "")}" placeholder="${esc(ph || t("ph.search"))}" ${inv(name)}>${ferr(name)}</label>`;

  function step1(s) {
    return `<h2 id="bk-h" tabindex="-1">${esc(t("bk.h1"))}</h2><p class="muted">${esc(t("bk.p1"))}</p>
      <div class="tt-grid" role="group" aria-label="${esc(t("f.tripType"))}">${RW.pricing.TRIP_TYPES.map(k => `<button type="button" class="opt" data-tt="${k}" aria-pressed="${s.tripType === k}">${RW.icon(TT_ICON[k])}<span><b>${esc(t("tt." + k))}</b><small>${esc(t("ttd." + k))}</small></span></button>`).join("")}</div>`;
  }
  function step2(s) {
    const tt = s.tripType, today = RW.time.today(), P = RW.pricing.cfg();
    let f = "";
    if (tt === "airport") {
      f += `<div class="full row"><div class="seg" role="group" aria-label="${esc(t("f.direction"))}">${["arrival", "departure"].map(d => `<button type="button" data-dir="${d}" aria-pressed="${s.direction === d}">${esc(t("dir." + d))}</button>`).join("")}</div>
        <div class="seg" role="group" aria-label="${esc(t("f.airport"))}">${Object.keys(RW.cfg.airports).map(a => `<button type="button" data-ap="${a}" aria-pressed="${s.airport === a}">${a}</button>`).join("")}</div></div>`;
      f += `<label>${esc(t("f.flight"))}${s.direction === "departure" ? ` <span class="dim">(${esc(t("optional"))})</span>` : ""}<input name="flight" value="${esc(s.flight)}" placeholder="EK 501" autocapitalize="characters" ${inv("flight")}>${ferr("flight")}</label>`;
      f += place(s.direction === "arrival" ? "to" : "from", s.direction === "arrival" ? t("f.dropTo") : t("f.pickFrom"), s.direction === "arrival" ? s.to : s.from);
      f += B.errs.place ? `<span class="ferr full">${esc(B.errs.place)}</span>` : "";
    } else {
      f += place("from", t("f.pickup"), s.from);
      if (tt !== "citytour") f += place("to", ["hourly", "fullday", "multiday"].includes(tt) ? t("f.toOptional") : tt === "event" ? t("f.venue") : tt === "contract" ? t("f.site") : t("f.dropoff"), s.to);
    }
    if (tt === "citytour") f += `<div class="full"><div class="seg" role="group" aria-label="${esc(t("f.tour"))}">${["dubai", "abudhabi"].map(c => `<button type="button" data-city="${c}" aria-pressed="${s.cityPreset === c}">${esc(t("city." + c))}</button>`).join("")}</div></div>`;
    if (tt === "contract") f += `<div class="full"><div class="seg" role="group" aria-label="${esc(t("f.contract"))}">${["staff", "labour", "school"].map(c => `<button type="button" data-ck="${c}" aria-pressed="${s.contractKind === c}">${esc(t("ck." + c))}</button>`).join("")}</div></div>`;
    f += `<label>${esc(tt === "contract" ? t("f.startDate") : t("f.date"))}<input type="date" name="date" min="${today}" value="${esc(s.date)}" ${inv("date")}>${ferr("date")}</label>`;
    f += `<label>${esc(tt === "airport" && s.direction === "arrival" ? t("f.landing") : tt === "contract" ? t("f.firstPickup") : t("f.time"))} <span class="dim">(${esc(t("dubaiTime"))})</span><input type="time" name="time" value="${esc(s.time)}" step="300" ${inv("time")}>${ferr("time")}</label>`;
    if (["hourly", "event"].includes(tt)) f += stepper("hours", s.hours, tt === "event" ? P.eventMinHours : P.minHours, 24, t("f.hours"));
    if (tt === "multiday") f += stepper("days", s.days, 2, 30, t("f.days"));
    if (tt === "contract") f += stepper("months", s.months, 1, 36, t("f.months")) + stepper("tripsPerDay", s.tripsPerDay, 1, 6, t("f.tripsPerDay"));
    if (tt !== "airport" || true) f += `<label class="full">${esc(t("f.pickupNote"))} <span class="dim">(${esc(t("optional"))})</span><input name="pickupNote" value="${esc(s.pickupNote)}" placeholder="${esc(t("ph.note"))}"></label>`;
    if (["p2p", "interemirate", "event"].includes(tt)) f += `<div class="full"><b class="small">${esc(t("f.stops"))}</b>${s.stops.map((st, i) => `<div class="row" style="margin-top:8px"><div class="ac" style="flex:1"><input id="pl-stop${i}" data-stop="${i}" value="${esc(RW.lmName(RW.lm(st)))}" data-id="${esc(st || "")}" placeholder="${esc(t("ph.search"))}" aria-label="${esc(t("f.stop"))} ${i + 1}"></div><button type="button" class="btn ghost sm" data-rmstop="${i}">${esc(t("remove"))}</button></div>`).join("")}
      ${s.stops.length < 3 ? `<button type="button" class="linkbtn" data-addstop>+ ${esc(t("f.addStop"))}</button>` : ""}</div>`;
    if (RW.pricing.TRANSFER.includes(tt)) f += `<label class="full row" style="flex-direction:row;align-items:center;gap:10px;color:var(--ink)"><input type="checkbox" name="returnTrip" ${s.returnTrip ? "checked" : ""}> ${esc(t("f.return"))}</label>
      ${s.returnTrip ? `<label>${esc(t("f.retDate"))}<input type="date" name="returnDate" min="${esc(s.date || today)}" value="${esc(s.returnDate)}" ${inv("ret")}></label><label>${esc(t("f.retTime"))}<input type="time" name="returnTime" value="${esc(s.returnTime)}" ${inv("ret")}>${ferr("ret")}</label>` : ""}`;
    return `<h2 id="bk-h" tabindex="-1">${esc(t("bk.h2"))}</h2><p class="muted">${esc(t("bk.p2", { h: RW.pricing.bookingCfg().minNoticeHours }))}</p><div class="fields">${f}</div>`;
  }
  function step3(s) {
    const rec = RW.pricing.recommend(s.pax, s.big, s.small), cur = B.vehicles().join("+");
    const priceFor = ids => RW.pricing.quote(Object.assign(B.req(), { vehicles: ids })).total;
    const optHtml = rec.options.map(o => { const k = o.ids.join("+"), names = o.ids.map(id => RW.vName(RW.fleetById(id))); return `<button type="button" class="opt vopt" role="radio" aria-checked="${cur === k}" data-alloc="${k}"><span class="ph vth">${RW.vPhoto(RW.fleetById(o.ids[0]), { sizes: "120px", widths: [160, 320] })}</span><span><b>${esc(names.join(" + "))}${o.kind === "best" ? `<span class="tag">${esc(t("v.best"))}</span>` : o.kind === "split" ? `<span class="tag cyan">${esc(t("v.split"))}</span>` : ""}</b><small>${o.seats} ${esc(t("board.seats"))} · ${o.bags} ${esc(t("bagsLarge"))}${o.kind === "roomy" ? " · " + esc(t("v.roomy")) : ""}</small></span><span class="vprice">${RW.money(priceFor(o.ids))}</span></button>`; }).join("");
    const all = RW.pricing.fleetSorted().map(v => { const fit = RW.pricing.fitsAllocation([v.id], s.pax, s.big, s.small); return `<button type="button" class="opt vopt" role="radio" aria-checked="${cur === v.id}" data-alloc="${v.id}"><span class="ph vth">${RW.vPhoto(v, { sizes: "120px", widths: [160, 320] })}</span><span><b>${esc(RW.vName(v))}</b><small>${v.seats} ${esc(t("board.seats"))} · ${v.bags} ${esc(t("bagsLarge"))}${!fit.seatsOk ? " · " + esc(t("v.tooSmall")) : !fit.bagsOk ? " · " + esc(t("v.bagsTight")) : ""}</small></span><span class="vprice">${RW.money(priceFor([v.id]))}</span></button>`; }).join("");
    const fit = RW.pricing.fitsAllocation(B.vehicles(), s.pax, s.big, s.small);
    return `<h2 id="bk-h" tabindex="-1">${esc(t("bk.h3"))}</h2>
      <div class="fields" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${stepper("pax", s.pax, 1, 500, t("f.pax"))}${stepper("big", s.big, 0, 200, t("f.big"))}${stepper("small", s.small, 0, 300, t("f.small"))}</div>
      <h3 style="margin-top:24px">${esc(t("v.rec"))}</h3><p class="tiny muted">${esc(t("v.recNote"))}</p>
      <div class="vopts" role="radiogroup" aria-label="${esc(t("v.rec"))}">${optHtml || `<p class="badbox">${esc(t("v.none"))}</p>`}</div>
      ${ferr("veh")}${!fit.bagsOk && fit.seatsOk ? `<p class="warnbox" style="margin-top:10px">${esc(t("v.bagWarn"))}</p>` : ""}
      <details style="margin-top:18px"><summary class="linkbtn">${esc(t("v.other"))}</summary><div class="vopts" role="radiogroup" style="margin-top:10px">${all}</div></details>`;
  }
  function step4(s) {
    const P = RW.pricing.cfg(), nV = B.vehicles().length;
    const list = RW.cfg.extras.filter(e => (!e.airportOnly || s.tripType === "airport") && (!e.eventOnly || s.tripType === "event"));
    return `<h2 id="bk-h" tabindex="-1">${esc(t("bk.h4"))}</h2><p class="muted">${esc(t("bk.p4"))}</p><div class="extras">${list.map(e => { const q = +s.extras[e.id] || 0; const unit = e.unit === "each" ? t("u.each") : e.unit === "hour" ? t("u.hour", { n: nV }) : e.unit === "vehicle" ? t("u.vehicle", { n: nV }) : t("u.booking");
      return `<div class="extra"><span><b>${esc(RW.L(e))}</b><br><small class="muted">${RW.money(P.extras[e.id])} ${esc(unit)}</small></span>${e.max > 1 ? `<div class="stepper"><button type="button" data-xdec="${e.id}" aria-label="${esc(t("less"))} ${esc(RW.L(e))}">−</button><input type="number" data-x="${e.id}" value="${q}" min="0" max="${e.max}" aria-label="${esc(RW.L(e))}"><button type="button" data-xinc="${e.id}" aria-label="${esc(t("more"))} ${esc(RW.L(e))}">+</button></div>` : `<label class="row" style="flex-direction:row;color:var(--ink)"><input type="checkbox" data-xc="${e.id}" ${q ? "checked" : ""}> ${esc(t("add"))}</label>`}</div>`; }).join("")}</div>`;
  }
  function step5(s, q) {
    const left = Math.max(0, s.holdUntil - Date.now()), mins = RW.pricing.bookingCfg().holdMinutes;
    return `<h2 id="bk-h" tabindex="-1">${esc(t("bk.h5"))}</h2>
      ${q.sample ? `<p class="warnbox">${esc(t("q.sampleNote"))}</p>` : ""}
      <ul class="qlines">${q.lines.map(l => `<li><span>${esc(l.label)}</span><span>${RW.money(l.amount)}</span></li>`).join("")}
        <li class="sub"><span>${esc(t("q.subtotal"))}</span><span>${RW.money(q.taxable)}</span></li>
        <li class="sub"><span>${esc(t("q.vat", { p: q.vatPct }))}</span><span>${RW.money(q.vat, { dec: true })}</span></li>
        ${q.estimatesLines.map(l => `<li class="est"><span>${esc(l.label)} · ${esc(t("q.est"))}</span><span>${RW.money(l.amount)}</span></li>`).join("")}
        <li class="total"><span>${esc(q.perMonth ? t("q.perMonth") : t("q.total"))}</span><span>${RW.money(q.total, { dec: true })}</span></li></ul>
      <p class="tiny muted">${esc(t("q.facts", { km: q.km, min: q.mins }))}</p>
      <p class="warnbox">${esc(t("policy.tolls"))}</p>
      <div class="hold" id="hold" aria-live="off"><span>${esc(t("q.hold"))}</span><span class="bar"><i style="width:${(left / (mins * 6e4) * 100).toFixed(1)}%"></i></span><span id="holdt">${fmtLeft(left)}</span></div>`;
  }
  const fmtLeft = ms => { const m = Math.floor(ms / 6e4), sec = Math.floor(ms % 6e4 / 1e3); return ms <= 0 ? t("q.expired") : `${m}:${String(sec).padStart(2, "0")}`; };
  function step6(s, q) {
    const c = s.customer, contract = s.tripType === "contract";
    const methods = (contract ? ["invoice", "bank"] : ["deposit", "full", "driver", "bank", "invoice"]);
    if (!methods.includes(s.payMethod)) s.payMethod = methods[0];
    const amt = m => m === "deposit" ? q.deposit : m === "full" ? q.total : null;
    return `<h2 id="bk-h" tabindex="-1">${esc(t("bk.h6"))}</h2>
      <form id="det" novalidate><div class="fields">
        <label>${esc(t("f.name"))}<input name="name" autocomplete="name" value="${esc(c.name)}" ${inv("name")}>${ferr("name")}</label>
        <label>${esc(t("f.phone"))}<input name="phone" type="tel" autocomplete="tel" placeholder="050 123 4567 / +44 7700 900123" value="${esc(c.phone)}" ${inv("phone")}>${ferr("phone")}</label>
        <label>${esc(t("f.email"))}<input name="email" type="email" autocomplete="email" value="${esc(c.email)}" ${inv("email")}>${ferr("email")}</label>
        <label>${esc(t("f.company"))} <span class="dim">(${esc(t("optional"))}, ${esc(t("f.companyHint"))})</span><input name="company" autocomplete="organization" value="${esc(c.company)}" ${inv("company")}>${ferr("company")}</label>
      </div>
      <h3 style="margin-top:24px">${esc(t("pay.h"))}</h3>
      <div class="paygrid" role="radiogroup" aria-label="${esc(t("pay.h"))}">${methods.map(m => { const dis = m === "invoice" && !c.company.trim(); return `<button type="button" class="opt" role="radio" aria-checked="${s.payMethod === m}" data-pm="${m}" ${dis ? 'aria-disabled="true"' : ""}><span><b>${esc(t("pay." + m))}${amt(m) != null ? ` · <span class="mono">${RW.money(amt(m), { dec: true })}</span>` : ""}</b><small>${esc(dis ? t("pay.invoiceLocked") : t("payd." + m, { p: q.depositPct }))}</small></span></button>`; }).join("")}</div>
      <label class="row" style="flex-direction:row;align-items:flex-start;gap:10px;color:var(--ink);margin-top:16px"><input type="checkbox" name="agree" ${s.agree ? "checked" : ""} ${inv("agree")}> <span>${esc(t("pay.agree"))}</span></label>${ferr("agree")}
      <div class="bk-nav"><button type="button" class="btn ghost" data-back>${esc(t("back"))}</button><button class="btn" type="submit" id="submitbk">${esc(s.payMethod === "deposit" || s.payMethod === "full" ? t("pay.payBtn", { a: RW.money(amt(s.payMethod), { dec: true }) }) : t("pay.confirmBtn"))}</button></div></form>`;
  }
  function step7(s) {
    const b = RW.store.get("bookings", s.confirmedId); if (!b) return `<p>${esc(t("bk.lost"))}</p>`;
    const paid = b.payment.paid;
    return `<div class="row between"><div><p class="chip ok">${RW.icon("check")} ${esc(paid ? t("conf.paid", { a: RW.money(paid, { dec: true }) }) : t("conf.requested"))}</p><h2 id="bk-h" tabindex="-1" style="margin-top:10px">${esc(t("conf.h"))}</h2><p class="muted">${esc(t(paid ? "conf.pPaid" : "conf.pReq"))}</p></div></div>
      ${RW.passHtml(b)}
      <div class="conf-actions">${RW.passActions(b)}<button class="btn ghost" data-newbk>${esc(t("conf.new"))}</button></div>`;
  }

  /* ---------- shared: boarding pass ---------- */
  RW.passHtml = b => {
    const tr = b.trip, f = RW.lm(tr.from), to = RW.lm(tr.to);
    const toCode = to ? to.code : tr.type === "citytour" ? "TOUR" : tr.type === "contract" ? "SHIFT" : "HRS";
    const a = (b.assignments || [])[0], d = a && RW.store.get("drivers", a.driverId), u = a && RW.store.get("units", a.unitId);
    const veh = b.quote.vehicles.map(id => RW.vName(RW.fleetById(id))).join(" + ");
    return `<article class="pass print-area" aria-label="${esc(t("pass.label"))} ${esc(b.id)}">
      <div class="pass-main"><div class="pass-top"><span class="brand">${RW.mark()}<span>RUNWAY</span></span><span class="mono">${esc(b.id)}</span></div>
        <div class="route"><div><div class="code">${esc(f ? f.code : "—")}</div><div class="nm">${esc(RW.lmName(f))}</div></div>
          <div class="plane"><i></i>${RW.icon("plane")}<i></i></div>
          <div style="text-align:end"><div class="code">${esc(toCode)}</div><div class="nm">${esc(to ? RW.lmName(to) : t("tt." + tr.type))}</div></div></div>
        <div class="pfields">
          <div><span>${esc(t("pass.date"))}</span><b>${esc(tr.date)}</b></div><div><span>${esc(t("pass.time"))}</span><b>${esc(tr.time)}</b></div>
          <div><span>${esc(t("pass.pax"))}</span><b>${b.pax}</b></div><div><span>${esc(t("pass.bags"))}</span><b>${b.big}+${b.small}</b></div>
          ${tr.flight ? `<div><span>${esc(t("pass.flight"))}</span><b>${esc(tr.flight)}</b></div>` : ""}
          <div style="grid-column:span 2"><span>${esc(t("pass.vehicle"))}</span><b style="font-family:var(--fb);font-size:15px">${esc(veh)}</b></div>
          <div><span>${esc(t("pass.status"))}</span><b>${esc(t("st." + b.status))}</b></div>
          <div><span>${esc(t("pass.total"))}</span><b>${RW.money(b.quote.total)}</b></div>
        </div></div>
      <div class="pass-stub">${RW.qrSvg(b.id, 170)}<div><small>${esc(t("pass.scan"))}</small>
        <div class="tear">${d ? `<span>${esc(t("pass.driver"))}</span><br><b>${esc(d.name)}</b><br><a href="tel:${esc(d.phone.replace(/\s/g, ""))}" style="color:#0B1426">${esc(d.phone)}</a><br><b>${esc(u ? u.plate : "")}</b>` : `<span>${esc(t("pass.driverSoon"))}</span>`}</div></div></div>
    </article>`;
  };
  RW.passActions = b => {
    const co = RW.company(), gcal = gcalLink(b);
    return `<button class="btn" data-ics="${esc(b.id)}">${RW.icon("clock")} ${esc(t("conf.ics"))}</button>
      <a class="btn ghost" href="${esc(gcal)}" rel="noopener">${esc(t("conf.gcal"))}</a>
      <button class="btn ghost" data-print>${esc(t("conf.print"))}</button>
      <a class="btn wa" href="${RW.waLink("", RW.t("conf.shareText", { id: b.id }) + "\n" + RW.summary(b))}" rel="noopener">${esc(t("conf.share"))}</a>
      <a class="btn wa" href="${RW.waLink(co.whatsapp, RW.bookingText(b))}" rel="noopener">${esc(t("conf.sendRunway"))}</a>
      <a class="btn ghost" href="#my-trips" data-trip="${esc(b.id)}">${esc(t("conf.manage"))}</a>
      <a class="btn ghost" href="#track" data-trk="${esc(b.id)}">${esc(t("conf.track"))}</a>`;
  };
  const z = ms => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const endMs = b => (RW.pricing.windows(b)[0] || [0, b.trip.startMs + 2 * 3.6e6])[1] - 30 * 6e4;
  function gcalLink(b) { const f = RW.lm(b.trip.from); return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Runway · " + b.id)}&dates=${z(b.trip.startMs)}/${z(endMs(b))}&details=${encodeURIComponent(RW.bookingText(b))}&location=${encodeURIComponent(f ? f.name : "")}`; }
  RW.ics = b => {
    const f = RW.lm(b.trip.from), esc2 = s => String(s).replace(/[,;\\]/g, m => "\\" + m).replace(/\n/g, "\\n");
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Runway Bus Rental//Runway One//EN", "BEGIN:VEVENT", `UID:${b.id}@runwaybusrental.com`, `DTSTAMP:${z(Date.now())}`, `DTSTART:${z(b.trip.startMs)}`, `DTEND:${z(endMs(b))}`, `SUMMARY:${esc2("Runway Bus Rental · " + b.id)}`, `LOCATION:${esc2(f ? f.name : "")}`, `DESCRIPTION:${esc2(RW.bookingText(b))}`, "BEGIN:VALARM", "TRIGGER:-PT1H", "ACTION:DISPLAY", "DESCRIPTION:Pickup in 1 hour", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  };
  document.addEventListener("click", e => {
    const ic = e.target.closest("[data-ics]"); if (ic) { const b = RW.store.get("bookings", ic.dataset.ics); const txt = RW.ics(b); RW.download(b.id + ".ics", txt, "text/calendar"); setTimeout(() => RW.modal.open(`<h2>${esc(t("conf.ics"))}</h2><p class="muted small">${esc(t("ics.hint"))}</p><textarea class="copybox" rows="8" readonly>${esc(txt)}</textarea><div class="row end" style="margin-top:12px"><button class="btn" data-copyics>${esc(t("copy"))}</button></div>`).querySelector("[data-copyics]").onclick = () => RW.copy(txt), 150); }
    if (e.target.closest("[data-print]")) RW.print();
    const tr = e.target.closest("[data-trip]"); if (tr) RW.trips.pending = tr.dataset.trip;
    const tk = e.target.closest("[data-trk]"); if (tk) RW.track.setId(tk.dataset.trk);
  });

  /* ---------- events ---------- */
  function bind(s) {
    const el = B.el, upd = (k, v, rerender) => { s[k] = v; if (B.errs[k]) delete B.errs[k]; B.save(); if (rerender) B.render(); else refreshSummary(); };
    const refreshSummary = () => { const sm = $(".summary", el); if (sm && s.step > 1 && s.step < 7) sm.outerHTML = summary(s, B.quote()); };
    el.querySelectorAll("[data-goto]").forEach(b => b.onclick = () => B.go(+b.dataset.goto));
    const nx = $("[data-next]", el); nx && (nx.onclick = () => B.go(s.step + 1));
    $$("[data-back]", el).forEach(b => b.onclick = () => B.go(s.step - 1));
    $$("[data-tt]", el).forEach(b => b.onclick = () => { const tt = b.dataset.tt; s.tripType = tt; if (tt === "airport") syncAirport(); else { if (isAirport(s.from) && !["p2p", "interemirate"].includes(tt)) s.from = ""; } if (tt === "contract") s.payMethod = "invoice"; B.save(); B.go(2); });
    $$("[data-dir]", el).forEach(b => b.onclick = () => { s.direction = b.dataset.dir; syncAirport(); upd("direction", s.direction, true); });
    $$("[data-ap]", el).forEach(b => b.onclick = () => { s.airport = b.dataset.ap; syncAirport(); upd("airport", s.airport, true); });
    $$("[data-city]", el).forEach(b => b.onclick = () => upd("cityPreset", b.dataset.city, true));
    $$("[data-ck]", el).forEach(b => b.onclick = () => upd("contractKind", b.dataset.ck, true));
    $$("[data-place]", el).forEach(inp => RW.ac(inp, l => { const k = inp.dataset.place; s[k] = l ? l.id : ""; delete B.errs[k]; delete B.errs.place; B.save(); refreshSummary(); }));
    $$("[data-stop]", el).forEach(inp => RW.ac(inp, l => { s.stops[+inp.dataset.stop] = l ? l.id : ""; B.save(); }));
    const as = $("[data-addstop]", el); as && (as.onclick = () => { s.stops.push(""); B.save(); B.render(); const n = $("#pl-stop" + (s.stops.length - 1)); n && n.focus(); });
    $$("[data-rmstop]", el).forEach(b => b.onclick = () => { s.stops.splice(+b.dataset.rmstop, 1); B.save(); B.render(); });
    $$(".fields input[name], .fields select[name]", el).forEach(inp => {
      if (inp.closest("#det")) return;
      const ev = inp.type === "checkbox" ? "change" : "input";
      inp.addEventListener(ev, () => { const k = inp.name; let v = inp.type === "checkbox" ? inp.checked : inp.type === "number" ? Math.max(+inp.min || 0, Math.min(+inp.max || 999, Math.round(+inp.value || 0))) : inp.value; if (k === "flight") v = v.toUpperCase(); if (["pax", "big", "small"].includes(k)) { s.vehicleMode = "auto"; s.vehicles = []; delete B.errs.veh; } upd(k, v, inp.type === "checkbox"); });
      if (inp.type === "number" && s.step === 3) inp.addEventListener("change", () => setTimeout(() => B.render(), 0));
    });
    $$("[data-inc],[data-dec]", el).forEach(b => b.onclick = () => { const k = b.dataset.inc || b.dataset.dec, inp = el.querySelector(`input[name="${k}"]`); const v = Math.max(+inp.min, Math.min(+inp.max, (+inp.value || 0) + (b.dataset.inc ? 1 : -1))); s[k] = v; if (k === "pax" || k === "big" || k === "small") { s.vehicleMode = "auto"; s.vehicles = []; } delete B.errs[k]; delete B.errs.veh; B.save(); B.render(); const nb = el.querySelector(`[data-${b.dataset.inc ? "inc" : "dec"}="${k}"]`); nb && nb.focus(); });
    $$("[data-alloc]", el).forEach(b => b.onclick = () => { s.vehicles = b.dataset.alloc.split("+"); s.vehicleMode = "manual"; delete B.errs.veh; B.save(); B.render(); });
    $$("[data-x]", el).forEach(inp => inp.addEventListener("input", () => { s.extras[inp.dataset.x] = Math.max(0, Math.min(+inp.max, +inp.value || 0)); B.save(); refreshSummary(); }));
    $$("[data-xinc],[data-xdec]", el).forEach(b => b.onclick = () => { const id = b.dataset.xinc || b.dataset.xdec, e = RW.cfg.extras.find(x => x.id === id); s.extras[id] = Math.max(0, Math.min(e.max, (+s.extras[id] || 0) + (b.dataset.xinc ? 1 : -1))); B.save(); B.render(); const nb = el.querySelector(`[data-${b.dataset.xinc ? "xinc" : "xdec"}="${id}"]`); nb && nb.focus(); });
    $$("[data-xc]", el).forEach(c => c.onchange = () => { s.extras[c.dataset.xc] = c.checked ? 1 : 0; B.save(); refreshSummary(); });
    const det = $("#det", el);
    if (det) {
      ["name", "phone", "email", "company"].forEach(k => det[k].addEventListener("input", () => { s.customer[k] = det[k].value; delete B.errs[k]; B.save(); if (k === "company") { const inv = $('[data-pm="invoice"]', el); if (inv) { const dis = !det.company.value.trim(); inv.toggleAttribute("aria-disabled", dis); inv.querySelector("small").textContent = dis ? t("pay.invoiceLocked") : t("payd.invoice"); if (dis && s.payMethod === "invoice") { s.payMethod = "bank"; B.render(); } } } }));
      det.agree.onchange = () => { s.agree = det.agree.checked; delete B.errs.agree; B.save(); };
      $$("[data-pm]", el).forEach(b => b.onclick = () => { if (b.getAttribute("aria-disabled") === "true") { RW.toast(t("pay.invoiceLocked")); det.company.focus(); return; } s.payMethod = b.dataset.pm; B.save(); B.render(); const nb = el.querySelector(`[data-pm="${s.payMethod}"]`); nb && nb.focus(); });
      det.addEventListener("submit", e => { e.preventDefault(); B.submit(); });
    }
    const nb = $("[data-newbk]", el); nb && (nb.onclick = () => { B.s = blank(); B.save(); B.render(); });
    if (s.step === 5) { clearInterval(B.holdTimer); B.holdTimer = setInterval(() => { const h = $("#holdt"); if (!h) return clearInterval(B.holdTimer); const left = s.holdUntil - Date.now(); h.textContent = fmtLeft(left); const bar = $("#hold .bar i"); bar && (bar.style.width = Math.max(0, left / (RW.pricing.bookingCfg().holdMinutes * 6e4) * 100).toFixed(1) + "%"); if (left <= 0) { clearInterval(B.holdTimer); const hd = $("#hold"); hd.insertAdjacentHTML("beforeend", `<button class="btn sm" data-refresh>${esc(t("q.refresh"))}</button>`); $("[data-refresh]").onclick = () => { s.holdUntil = Date.now() + RW.pricing.bookingCfg().holdMinutes * 6e4; B.save(); B.render(); }; } }, 1000); }
  }
})(window.RW);
