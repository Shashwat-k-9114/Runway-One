/* pricing/engine.js · every number comes from pricing.config.json (or the Ops Settings override). Nothing is hard-coded in the UI. */
(function (RW) {
  const TRANSFER = ["airport", "p2p", "interemirate"];
  RW.pricing = {
    TRIP_TYPES: ["airport", "p2p", "hourly", "fullday", "citytour", "interemirate", "event", "multiday", "contract"],
    TRANSFER,
    cfg() { const s = RW.store && RW.store.ready && RW.store.settings(); return (s && s.pricing) || window.RW_PRICING; },
    cancelCfg() { const s = RW.store && RW.store.settings(); return (s && s.cancellation) || RW.cfg.cancellation; },
    bookingCfg() { const s = RW.store && RW.store.settings(); return Object.assign({}, RW.cfg.booking, (s && s.booking) || {}); },
    isSample() { const P = this.cfg(); return Object.values(P.rates).some(r => r.sample); },
    fleetSorted() { return RW.fleet.slice().sort((a, b) => a.seats - b.seats || a.bags - b.bags); },

    /* Recommend the smallest vehicle that fits seats and bags (small bags count as half a large bag).
       Large groups get a split: fill the largest coaches, then the smallest vehicle that fits the rest (70 → 53 + 19). */
    recommend(pax, big, small) {
      pax = Math.max(1, +pax || 1); const load = (+big || 0) + Math.ceil((+small || 0) / 2);
      const F = this.fleetSorted(), fits = v => pax <= v.seats && load <= v.bags;
      const singles = F.filter(fits), options = [];
      if (singles[0]) options.push({ ids: [singles[0].id], kind: "best" });
      const roomy = singles.find(v => v.seats >= Math.ceil(pax * 1.15) && v.id !== (singles[0] || {}).id && v.class !== "van");
      if (roomy) options.push({ ids: [roomy.id], kind: "roomy" });
      if (!singles.length || pax > 30) {
        const split = this.split(pax, load); if (split) options.push({ ids: split, kind: "split" });
        if (pax > 35 && pax <= 70) { const b35 = F.find(v => v.id === "bus35"); if (b35 && pax <= 70 && load <= 2 * b35.bags) options.push({ ids: ["bus35", "bus35"], kind: "split" }); }
      }
      const seen = new Set(); const uniq = options.filter(o => { const k = o.ids.slice().sort().join("+"); if (seen.has(k)) return false; seen.add(k); return true; });
      uniq.forEach(o => { o.seats = o.ids.reduce((s, id) => s + RW.fleetById(id).seats, 0); o.bags = o.ids.reduce((s, id) => s + RW.fleetById(id).bags, 0); });
      return { best: uniq[0] ? uniq[0].ids : [], options: uniq, load };
    },
    split(pax, load) {
      const F = this.fleetSorted(), big = F[F.length - 1], out = []; let p = pax, l = load;
      while (p > big.seats || l > big.bags) { out.push(big.id); p -= big.seats; l = Math.max(0, l - big.bags); if (out.length > 12) return null; }
      if (p > 0 || l > 0) { const v = F.find(v => v.seats >= p && v.bags >= l); out.push((v || big).id); }
      return out.length > 1 ? out : null;
    },
    fitsAllocation(ids, pax, big, small) {
      const seats = ids.reduce((s, id) => s + (RW.fleetById(id) || {}).seats, 0), bags = ids.reduce((s, id) => s + (RW.fleetById(id) || {}).bags, 0);
      const load = (+big || 0) + Math.ceil((+small || 0) / 2);
      return { seats, bags, seatsOk: seats >= pax, bagsOk: bags >= load };
    },

    quote(r) {
      const P = this.cfg(), t = RW.t, lines = [];
      const ids = (r.vehicles && r.vehicles.length ? r.vehicles : this.recommend(r.pax, r.big, r.small).best);
      const nV = ids.length;
      const route = RW.adapters.maps.route(r.from, r.to || r.from, r.stops || []);
      const legs = r.returnTrip && TRANSFER.includes(r.tripType) ? 2 : 1;
      const km = route.km * legs;
      const fromL = RW.lm(r.from), toL = RW.lm(r.to);
      const crossEmirate = fromL && toL && fromL.emirate !== toL.emirate;
      const counts = {}; ids.forEach(id => counts[id] = (counts[id] || 0) + 1);
      let baseTotal = 0, sample = false;
      const hours = Math.max(+r.hours || 0, r.tripType === "event" ? P.eventMinHours : P.minHours);
      const days = Math.max(+r.days || 2, 2), months = Math.max(+r.months || 1, 1);
      Object.entries(counts).forEach(([id, n]) => {
        const R = P.rates[id], v = RW.fleetById(id); if (!R || !v) return; sample = sample || R.sample;
        let b = 0, inc = 0, what = t("tt." + r.tripType);
        switch (r.tripType) {
          case "airport": b = R.airport; inc = P.includedKm.airport; break;
          case "p2p": b = R.transfer; inc = P.includedKm.transfer; break;
          case "interemirate": b = R.transfer + R.interEmirate; inc = P.includedKm.interEmirate; break;
          case "hourly": b = hours * R.hourly; inc = hours * P.includedKm.perHour; what += ` · ${hours} h`; break;
          case "event": b = hours * R.hourly; inc = hours * P.includedKm.perHour; what += ` · ${hours} h`; break;
          case "fullday": b = R.full; inc = P.includedKm.full; what += ` · ${P.fullDayHours} h`; break;
          case "citytour": if (r.cityPreset === "abudhabi") { b = R.full + R.interEmirate; inc = P.includedKm.cityAbuDhabi; what = t("city.abudhabi"); } else { b = R.half; inc = P.includedKm.cityDubai; what = t("city.dubai"); } break;
          case "multiday": b = days * R.full; inc = days * P.includedKm.full; what += ` · ${days} ${t("days")}`; break;
          case "contract": {
            const tpd = Math.max(+r.tripsPerDay || P.contract.tripsPerDayIncluded, 1);
            const extraTrips = Math.max(0, tpd - P.contract.tripsPerDayIncluded);
            const band = P.contract.bands.filter(x => months >= x.minMonths).pop() || { discountPct: 0 };
            b = R.monthly * (1 + extraTrips * P.contract.extraTripPct / 100) * (1 - band.discountPct / 100); inc = Infinity;
            what = t("q.monthly") + (band.discountPct ? ` (−${band.discountPct}%)` : ""); break;
          }
        }
        const amt = Math.round(b) * n * legs; baseTotal += amt;
        lines.push({ kind: "base", label: `${n} × ${RW.vName(v)} · ${what}${legs > 1 ? " · " + t("q.return") : ""}`, amount: amt });
        if (r.tripType !== "contract" && km > inc && route.km > 0) { const xk = Math.round(km - inc); lines.push({ kind: "base", label: t("q.extraKm", { km: xk, n }), amount: Math.round(xk * R.perKm * n) }); baseTotal += Math.round(xk * R.perKm * n); }
        if (crossEmirate && (r.tripType === "airport" || r.tripType === "p2p")) { const s = R.interEmirate * n * legs; lines.push({ kind: "base", label: t("q.interEmirate"), amount: s }); baseTotal += s; }
      });
      /* surcharges */
      if (r.tripType !== "contract" && r.time) {
        const [ns, ne] = [P.night.start, P.night.end]; const tm = r.time;
        const night = ns > ne ? (tm >= ns || tm < ne) : (tm >= ns && tm < ne);
        if (night) { const s = Math.round(baseTotal * P.night.pct / 100); lines.push({ kind: "surcharge", label: t("q.night", { p: P.night.pct, s: ns, e: ne }), amount: s }); }
        const pk = (P.peakDates || []).find(p => p.date === r.date);
        if (pk) { const s = Math.round(baseTotal * pk.pct / 100); lines.push({ kind: "surcharge", label: t("q.peak", { p: pk.pct, l: pk.label || pk.date }), amount: s }); }
      }
      /* extras */
      const X = r.extras || {}, EP = P.extras;
      RW.cfg.extras.forEach(e => {
        const q = +X[e.id] || 0; if (!q) return;
        let mult = e.unit === "each" ? q : e.unit === "hour" ? q * nV : e.unit === "vehicle" ? nV : 1;
        lines.push({ kind: "extra", label: RW.L(e) + (e.unit === "each" || e.unit === "hour" ? ` × ${q}` : "") + (e.unit === "vehicle" || e.unit === "hour" ? ` (${nV} ${t("q.veh")})` : ""), amount: Math.round(EP[e.id] * mult) });
      });
      const taxable = lines.reduce((s, l) => s + l.amount, 0);
      const vat = Math.round(taxable * P.vatPct) / 100;
      /* estimates: confirmed before the trip, per Runway's stated policy */
      const est = [];
      if (r.tripType !== "contract") {
        const gates = Math.round(km / P.estimates.kmPerGate);
        if (gates > 0) est.push({ kind: "estimate", label: t("q.salik", { g: gates }), amount: gates * P.estimates.salikPerGate * nV });
        if (r.tripType === "airport" && r.direction === "arrival") est.push({ kind: "estimate", label: t("q.parkAirport"), amount: P.estimates.airportParking * nV });
        if (r.tripType === "event") est.push({ kind: "estimate", label: t("q.parkEvent"), amount: P.estimates.eventParking * nV });
      }
      const estimates = est.reduce((s, l) => s + l.amount, 0);
      const total = Math.round((taxable + vat + estimates) * 100) / 100;
      const depPct = this.bookingCfg().depositPct;
      return { lines, estimatesLines: est, taxable, vat, vatPct: P.vatPct, estimates, total, deposit: Math.round(total * depPct / 100), depositPct: depPct, km: route.km, mins: route.mins, vehicles: ids, sample, perMonth: r.tripType === "contract" };
    },

    /* time windows a booking occupies a vehicle and driver (start/end ms), used for conflict detection */
    windows(b) {
      const P = this.cfg(), t = b.trip, s = t.startMs; if (!s) return [];
      const r = RW.adapters.maps.route(t.from, t.to || t.from, t.stops || []); const buf = 30 * 6e4;
      const dur = { airport: r.mins, p2p: r.mins, interemirate: r.mins, hourly: Math.max(+t.hours || 0, P.minHours) * 60, event: Math.max(+t.hours || 0, P.eventMinHours) * 60, fullday: P.fullDayHours * 60, citytour: t.cityPreset === "abudhabi" ? P.fullDayHours * 60 : P.halfDayHours * 60, multiday: Math.max(+t.days || 2, 2) * 1440, contract: 0 }[t.type] || 120;
      const w = [[s - buf, s + Math.max(dur, 45) * 6e4 + buf]];
      if (t.returnTrip && t.returnStartMs && TRANSFER.includes(t.type)) w.push([t.returnStartMs - buf, t.returnStartMs + Math.max(r.mins, 45) * 6e4 + buf]);
      return w;
    },
    cancelFee(b, atMs) {
      const C = this.cancelCfg(); const hrs = (b.trip.startMs - (atMs || Date.now())) / 3.6e6;
      const tier = C.tiers.slice().sort((a, c) => c.hoursBefore - a.hoursBefore).find(x => hrs >= x.hoursBefore) || { feePct: 100 };
      const base = b.quote.taxable + b.quote.vat; const fee = Math.round(base * tier.feePct) / 100;
      const paid = (b.payment && b.payment.paid) || 0;
      return { pct: tier.feePct, fee, hoursBefore: Math.max(0, Math.round(hrs)), refund: Math.max(0, paid - fee), due: Math.max(0, fee - paid), sample: C.sample };
    }
  };
})(window.RW);
