/* store/domain.js · picks the backend, seeds sample data, and holds booking rules shared by the site and Ops. */
(function (RW) {
  RW.store = RW.cfg.adapters.store === "supabase" ? RW.supabaseStore : RW.localStore;

  /* effective config = config.js + Ops Settings overrides */
  RW.company = () => Object.assign({}, RW.cfg.company, (RW.store.settings().company) || {});
  RW.claims = () => { const o = RW.store.settings().claims || {}; const c = {}; Object.entries(RW.cfg.claims).forEach(([k, v]) => c[k] = Object.assign({}, v, { confirmed: o[k] != null ? o[k] : v.confirmed })); return c; };
  RW.claim = k => { const c = RW.claims()[k]; return c && c.confirmed ? RW.L(c) : ""; };
  RW.testimonials = () => { const s = RW.store.settings().testimonials; return s || RW.cfg.testimonials; };

  const STATUS = ["requested", "confirmed", "assigned", "enroute", "completed", "cancelled"];
  RW.STATUS = STATUS;

  RW.summary = b => {
    const t = b.trip, f = RW.lm(t.from), to = RW.lm(t.to);
    return `${RW.t("tt." + t.type)} · ${f ? f.code : "?"}${to ? " → " + to.code : ""} · ${RW.time.fmtShort(t.startMs)} · ${b.pax} ${RW.t("pax")}`;
  };
  RW.bookingText = b => {
    const t = b.trip, f = RW.lm(t.from), to = RW.lm(t.to), q = b.quote;
    const veh = b.quote.vehicles.map(id => RW.fleetById(id).name).join(" + ");
    return [`NEW BOOKING ${b.id} (via Runway One)`,
      `Trip: ${RW.t("tt." + t.type)}${t.direction ? " (" + t.direction + ")" : ""}`,
      `When: ${t.date} ${t.time} Dubai time`,
      `From: ${f ? f.name : "-"}${t.pickupNote ? " (" + t.pickupNote + ")" : ""}`,
      to ? `To: ${to.name}` : "", t.flight ? `Flight: ${t.flight}` : "",
      t.returnTrip ? `Return: ${t.returnDate} ${t.returnTime}` : "",
      `Passengers: ${b.pax} · Large bags: ${b.big} · Small bags: ${b.small}`,
      `Vehicle: ${veh}`,
      `Customer: ${b.customer.name} · ${b.customer.phone} · ${b.customer.email}${b.customer.company ? " · " + b.customer.company : ""}`,
      `Payment: ${b.payment.method}${b.payment.paid ? " · paid " + RW.money(b.payment.paid) : ""}`,
      `Total: ${RW.money(q.total)} incl. VAT (tolls/parking estimated ${RW.money(q.estimates)})`].filter(Boolean).join("\n");
  };

  RW.bookings = {
    async create(o) {
      const b = Object.assign({ id: RW.ref(), createdAt: Date.now(), status: "requested", source: "website", assignments: [], history: [] }, o);
      while (RW.store.get("bookings", b.id)) b.id = RW.ref();
      b.history.push({ at: Date.now(), status: b.status, note: "Created via " + b.source });
      await RW.store.put("bookings", b); await RW.audit("booking.create", b.id); RW.bus.emit("booking:new", b); return b;
    },
    async setStatus(b, status, note) { b.status = status; b.history = b.history || []; b.history.push({ at: Date.now(), status, note: note || "" }); await RW.store.put("bookings", b); await RW.audit("booking.status", b.id + " → " + status); return b; },
    async assign(b, assignments, override) {
      b.assignments = assignments; b.status = "assigned"; b.history.push({ at: Date.now(), status: "assigned", note: override ? "Assigned with override" : "Driver assigned" });
      await RW.store.put("bookings", b); await RW.audit("booking.assign", b.id + (override ? " (override)" : ""));
      await RW.adapters.messaging.send(b.customer.phone, "driver_assigned", b); return b;
    },
    /* Conflict detection: vehicle or driver double-booked, or seats too small */
    conflicts(b, assignments) {
      const out = [], mine = RW.pricing.windows(b);
      const overlap = (w1, w2) => w1.some(a => w2.some(c => a[0] < c[1] && c[0] < a[1]));
      const others = RW.store.list("bookings").filter(x => x.id !== b.id && x.status !== "cancelled" && x.assignments && x.assignments.length);
      assignments.forEach(a => {
        others.forEach(o => {
          if (!overlap(mine, RW.pricing.windows(o))) return;
          o.assignments.forEach(oa => {
            if (a.unitId && oa.unitId === a.unitId) out.push({ type: "vehicle", other: o.id, msg: RW.t("ops.cVehicle", { plate: (RW.store.get("units", a.unitId) || {}).plate, id: o.id, when: RW.time.fmtShort(o.trip.startMs) }) });
            if (a.driverId && oa.driverId === a.driverId) out.push({ type: "driver", other: o.id, msg: RW.t("ops.cDriver", { name: (RW.store.get("drivers", a.driverId) || {}).name, id: o.id, when: RW.time.fmtShort(o.trip.startMs) }) });
          });
        });
        RW.store.list("maintenance").forEach(m => { if (a.unitId === m.unitId && overlap(mine, [[m.start, m.end]])) out.push({ type: "maintenance", msg: RW.t("ops.cMaint", { plate: (RW.store.get("units", a.unitId) || {}).plate }) }); });
      });
      const ids = assignments.map(a => a.unitId).filter(Boolean);
      if (new Set(ids).size < ids.length) out.push({ type: "vehicle", msg: RW.t("ops.cSameUnit") });
      const dids = assignments.map(a => a.driverId).filter(Boolean);
      if (new Set(dids).size < dids.length) out.push({ type: "driver", msg: RW.t("ops.cSameDriver") });
      const seats = ids.reduce((s, id) => s + ((RW.store.get("units", id) || {}).seats || 0), 0);
      if (ids.length && seats < b.pax) out.push({ type: "seats", msg: RW.t("ops.cSeats", { s: seats, p: b.pax }) });
      return out;
    }
  };
  RW.audit = (action, detail) => RW.store.put("audit", { id: RW.uid("aud"), at: Date.now(), action, detail, role: (RW.session && RW.session.role) || "public" });

  /* ======================= seed data (all fictional, labelled sample) ======================= */
  RW.seed = function (db) {
    let s = 20261214; const rnd = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const pick = a => a[Math.floor(rnd() * a.length)];
    const wpick = obj => { const tot = Object.values(obj).reduce((a, b) => a + b, 0); let r = rnd() * tot; for (const [k, w] of Object.entries(obj)) { if ((r -= w) <= 0) return k; } return Object.keys(obj)[0]; };
    const plates = ["K 31482", "M 70215", "Q 55803", "H 26419", "R 91374", "N 48120", "T 63057", "P 17796", "S 82641"];
    db.units = RW.fleet.map((v, i) => ({ id: "unit-" + v.id, vehicleId: v.id, plate: "Dubai " + plates[i], seats: v.seats, sample: true }));
    const dn = ["Imran Khalid", "Rashid Mahmood", "Suresh Pillai", "Bilal Ahmed", "Joseph D'Souza", "Kamal Hassan", "Arif Siddiqui", "Naveed Rana", "Prakash Varma", "Tariq Farooq", "Sameer Joshi", "Daniel Otieno"];
    const today = RW.time.today();
    db.drivers = dn.map((n, i) => ({ id: "drv-" + (i + 1), name: n + " (sample)", phone: "+971 50 " + String(1000000 + Math.floor(rnd() * 8999999)).replace(/(\d{3})(\d{4})/, "$1 $2"), languages: i % 3 === 0 ? ["English", "Arabic", "Urdu"] : i % 3 === 1 ? ["English", "Hindi", "Malayalam"] : ["English", "Urdu"], licenceExpiry: RW.time.addDays(today, i === 2 ? -4 : i === 5 ? 12 : i === 8 ? 26 : 60 + Math.floor(rnd() * 600)), licenceClass: i < 7 ? "Heavy bus" : "Light bus", shift: i % 2 ? "Night (18:00–06:00)" : "Day (06:00–18:00)", sample: true }));
    const names = ["Aisha Rahman", "Oliver Grant", "Priya Nair", "Khalid Al Mansoori", "Sofia Petrova", "Rahul Mehta", "Fatima Zahra", "Liam O'Connor", "Mei Lin", "Omar Haddad", "Grace Mwangi", "Hassan Qureshi", "Elena Rossi", "Yusuf Demir", "Ananya Iyer", "Noah Fischer"];
    const dubaiPlaces = ["marina", "jbr", "downtown", "business-bay", "deira", "barsha", "palm", "bur-dubai", "jlt", "media-city", "difc", "creek-harbour", "festival-city", "al-quoz", "intl-city", "dso", "expo", "global-village"];
    const now = Date.now(), H = 3.6e6;
    const mk = (startMs, forced) => {
      const type = forced && forced.type || wpick({ airport: 36, p2p: 14, hourly: 9, fullday: 9, citytour: 11, interemirate: 8, event: 9, multiday: 4 });
      let vid = forced && forced.vid || wpick({ "kia-carnival": 10, "hyundai-h1": 10, viano: 6, hiace: 16, sprinter: 16, coaster: 10, rosa: 12, bus35: 10, bus53: 10 });
      if (vid === "coaster" && Math.abs(startMs - now) < 36 * H) vid = "rosa";
      const v = RW.fleetById(vid); const pax = Math.max(1, Math.round(v.seats * (0.5 + rnd() * 0.5)));
      const big = Math.min(v.bags, Math.round(pax * 0.4 * rnd())), small = Math.round(pax * 0.3 * rnd());
      const p = RW.time.parts(startMs);
      const trip = { type, date: p.date, time: p.time, startMs, from: pick(dubaiPlaces), to: pick(dubaiPlaces), stops: [], returnTrip: false, hours: 0, days: 0 };
      if (type === "airport") { trip.direction = rnd() < 0.6 ? "arrival" : "departure"; trip.airport = rnd() < 0.8 ? "DXB" : "DWC"; const ap = RW.cfg.airports[trip.airport]; if (trip.direction === "arrival") trip.from = ap; else trip.to = ap; trip.flight = pick(["EK", "FZ", "QR", "AI", "6E", "BA", "LH"]) + " " + (100 + Math.floor(rnd() * 899)); trip.meet = rnd() < 0.5; }
      if (type === "interemirate") trip.to = pick(["ad-corniche", "majaz", "ajman-corniche", "yas", "shj-corniche", "rak"]);
      if (type === "hourly" || type === "event") trip.hours = 4 + Math.floor(rnd() * 5);
      if (type === "citytour") { trip.cityPreset = rnd() < 0.6 ? "dubai" : "abudhabi"; trip.to = trip.cityPreset === "abudhabi" ? "grand-mosque" : "frame"; }
      if (type === "multiday") trip.days = 2 + Math.floor(rnd() * 3);
      const extras = {}; if (trip.meet) extras.meetGreet = 1; if (rnd() < 0.2) extras.water = 1; if (type === "event" && rnd() < 0.4) extras.decor = 1;
      const quote = RW.pricing.quote({ tripType: type, direction: trip.direction, from: trip.from, to: trip.to, stops: [], date: trip.date, time: trip.time, hours: trip.hours, days: trip.days, cityPreset: trip.cityPreset, pax, big, small, vehicles: [vid], extras });
      const source = forced && forced.source || wpick({ website: 40, whatsapp: 30, phone: 20, corporate: 10 });
      const nm = pick(names);
      const method = wpick({ deposit: 30, full: 20, driver: 25, bank: 15, invoice: 10 });
      return { id: "RW-" + Array.from({ length: 6 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(rnd() * 32)]).join(""), createdAt: startMs - (2 + rnd() * 10) * 24 * H, source, status: "requested", trip, pax, big, small, extras,
        quote, customer: { name: nm + " (sample)", phone: "+971 5" + pick(["0", "2", "5", "6"]) + " " + String(1000000 + Math.floor(rnd() * 8999999)).replace(/(\d{3})(\d{4})/, "$1 $2"), email: nm.toLowerCase().replace(/[^a-z]+/g, ".") + "@example.com", company: source === "corporate" ? pick(["Sandline Hospitality", "Gulfwise Logistics", "Palmgate Events"]) + " (sample)" : "" },
        payment: { method, paid: 0 }, assignments: [], history: [{ at: startMs - 3 * 24 * H, status: "requested", note: "Created via " + source }], sample: true };
    };
    const list = [];
    for (let i = 0; i < 34; i++) { const day = Math.round(rnd() * 74) - 60; const hh = pick([5, 6, 7, 8, 9, 10, 13, 15, 17, 19, 21, 23]); list.push(mk(RW.time.toMs(RW.time.addDays(today, day), String(hh).padStart(2, "0") + ":" + pick(["00", "15", "30", "45"])))); }
    list.push(mk(now + 2 * H, { type: "airport", source: "website" }));          // unassigned within 3h → alert
    list.push(mk(now - 0.5 * H, { type: "p2p", source: "phone" }));               // late pickup → alert
    list.push(mk(now - 0.3 * H, { type: "hourly", source: "whatsapp" }));         // on the way
    list.push(mk(now + 5 * H, { type: "airport", vid: "bus53", source: "corporate" }));
    list.push(mk(now + 26 * H, { type: "event", vid: "sprinter", source: "website" }));
    list.push(mk(now + 50 * H, { type: "citytour", vid: "hiace", source: "website" }));
    list.forEach(b => b.trip.startMs = RW.time.toMs(b.trip.date, b.trip.time));
    list.sort((a, b) => a.trip.startMs - b.trip.startMs);
    db.bookings = [];
    const tryAssign = b => { const u = db.units.find(x => x.vehicleId === b.quote.vehicles[0]); const ds = db.drivers.slice().sort(() => rnd() - 0.5);
      for (const d of ds) { const a = [{ unitId: u.id, driverId: d.id }]; db.bookings.push(b); const c = RW.bookings.conflicts(b, a).filter(x => x.type !== "seats"); db.bookings.pop(); if (!c.length) { b.assignments = a; return true; } } return false; };
    RW.store._tmp = db; const orig = RW.store.list; RW.store.list = t => db[t] || []; const og = RW.store.get; RW.store.get = (t, id) => (db[t] || []).find(x => x.id === id) || null;
    list.forEach((b, i) => {
      const st = b.trip.startMs, ins = (status, note, at) => b.history.push({ at: at || st - 24 * H, status, note: note || "" });
      if (i === list.length - 1 - 0 && false) return;
      if (st < now - 3 * H) { if (rnd() < 0.12) { b.status = "cancelled"; ins("cancelled", "Customer cancelled"); b.cancel = { at: st - 30 * H, pct: 0, fee: 0 }; } else { ins("confirmed"); if (tryAssign(b)) ins("assigned"); b.status = "completed"; ins("completed", "", st + 2 * H); b.payment.paid = b.quote.total; } }
      else if (Math.abs(st - (now - 0.3 * H)) < 6e4 && b.trip.type === "hourly") { ins("confirmed"); tryAssign(b); ins("assigned"); b.status = "enroute"; ins("enroute", "Driver on the way", st - 0.5 * H); }
      else if (Math.abs(st - (now - 0.5 * H)) < 6e4) { ins("confirmed"); if (tryAssign(b)) { b.status = "assigned"; ins("assigned"); } else b.status = "confirmed"; }
      else if (Math.abs(st - (now + 2 * H)) < 6e4) { b.status = "requested"; }
      else { const r = rnd(); if (r < 0.3) b.status = "requested"; else { b.status = "confirmed"; ins("confirmed"); if (r > 0.62 && tryAssign(b)) { b.status = "assigned"; ins("assigned"); } } if (b.payment.method === "deposit" && b.status !== "requested") b.payment.paid = b.quote.deposit; if (b.payment.method === "full" && b.status !== "requested") b.payment.paid = b.quote.total; }
      db.bookings.push(b);
    });
    RW.store.list = orig; RW.store.get = og; delete RW.store._tmp;

    /* maintenance blocks */
    db.maintenance = [{ id: "mnt-1", unitId: "unit-hiace", start: RW.time.toMs(RW.time.addDays(today, 2), "08:00"), end: RW.time.toMs(RW.time.addDays(today, 2), "16:00"), note: "Scheduled service (sample)" },
      { id: "mnt-2", unitId: "unit-bus35", start: RW.time.toMs(RW.time.addDays(today, 4), "06:00"), end: RW.time.toMs(RW.time.addDays(today, 5), "12:00"), note: "Tyres and A/C check (sample)" }];

    /* corporate accounts, contracts and invoices */
    const corp = [["Sandline Hospitality", "staff", "coaster", 2, "intl-city", "downtown", "06:30 / 18:30", 52], ["Gulfwise Logistics", "staff", "sprinter", 1, "dso", "jafza", "07:00 / 19:00", 18], ["Al Noor Facilities", "labour", "bus53", 2, "muhaisnah", "expo", "05:30 / 17:30", 98],
      ["Crescent School Group", "school", "rosa", 3, "mirdif", "festival-city", "06:45 / 14:30", 90], ["Harbor Point Construction", "labour", "bus35", 1, "shj-industrial", "creek-harbour", "05:00 / 17:00", 33], ["Palmgate Events", "events", "sprinter", 0, "", "", "", 0]];
    db.corporate = corp.map((c, i) => ({ id: "corp-" + (i + 1), name: c[0] + " (sample)", contact: pick(names) + " (sample)", phone: "+971 4 " + (3000000 + Math.floor(rnd() * 999999)), email: "transport@" + c[0].toLowerCase().replace(/[^a-z]+/g, "") + ".example", trn: "1000" + String(Math.floor(rnd() * 1e11)).padStart(11, "0"),
      contract: c[3] ? { kind: c[1], vehicleId: c[2], vehicles: c[3], route: { from: c[4], to: c[5] }, shifts: c[6], headcount: c[7], days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].slice(0, c[1] === "school" ? 5 : 6), monthly: Math.round(RW.pricing.cfg().rates[c[2]].monthly * c[3]), startDate: RW.time.addDays(today, -200 + i * 20) } : null, sample: true }));
    db.invoices = [];
    db.corporate.filter(c => c.contract).forEach(c => { for (let m = 1; m <= 3; m++) { const d = new Date(); d.setUTCMonth(d.getUTCMonth() - m); const month = d.toISOString().slice(0, 7); const net = c.contract.monthly; db.invoices.push({ id: `INV-${month.replace("-", "")}-${c.id.slice(-1)}${m}`, accountId: c.id, month, net, vat: Math.round(net * 5) / 100, total: Math.round(net * 105) / 100, status: m === 1 && rnd() < 0.6 ? "due" : "paid", issued: RW.time.toMs(month + "-28", "10:00"), sample: true }); } });

    /* enquiries: quotes that did not convert */
    db.enquiries = Array.from({ length: 12 }, (_, i) => { const b = mk(now + (rnd() * 20 - 4) * 24 * H); return { id: "ENQ-" + (1001 + i), at: now - rnd() * 20 * 24 * H, source: wpick({ website: 45, whatsapp: 25, phone: 20, corporate: 10 }), name: b.customer.name, phone: b.customer.phone, email: b.customer.email, summary: `${RW.fleetById(b.quote.vehicles[0]).name} · ${b.trip.type} · ${b.pax} pax · ${b.trip.date}`, total: b.quote.total, status: pick(["open", "open", "open", "followed", "lost"]), draft: { trip: b.trip, pax: b.pax, big: b.big, small: b.small, extras: b.extras, quote: b.quote, customer: b.customer }, sample: true }; });
    db.outbox = []; db.audit = [{ id: "aud-0", at: now, action: "seed", detail: "Sample data created (fictional people and companies)", role: "system" }];
  };
})(window.RW);
