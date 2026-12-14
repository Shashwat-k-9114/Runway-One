/* pages/customer.js · My trips (look up, change with re-quote, cancel with fee, VAT invoice) and the live trip view */
(function (RW) {
  const t = RW.t.bind(RW), esc = RW.esc, $ = RW.$, $$ = RW.$$;
  const digits = p => String(p || "").replace(/\D/g, "").slice(-7);
  const find = (ref, phone) => { const b = RW.store.get("bookings", String(ref || "").trim().toUpperCase()); return b && digits(b.customer.phone) === digits(phone) ? b : null; };
  const FLOW = ["requested", "confirmed", "assigned", "enroute", "completed"];
  const timeline = b => b.status === "cancelled" ? `<p class="badbox">${esc(t("st.cancelled"))}${b.cancel ? " · " + esc(t("trips.feeCharged", { f: RW.money(b.cancel.fee, { dec: true }) })) : ""}</p>`
    : `<ol class="timeline" aria-label="${esc(t("trips.status"))}">${FLOW.map((s, i) => { const ci = FLOW.indexOf(b.status); return `<li class="${i <= ci ? "done" : ""} ${i === ci ? "now" : ""}" ${i === ci ? 'aria-current="step"' : ""}>${esc(t("st." + s))}</li>`; }).join("")}</ol>`;

  /* ======================= My trips ======================= */
  RW.trips = {
    pending: null, el: null, cur: null,
    mount(el) {
      this.el = el; const pre = this.pending ? RW.store.get("bookings", this.pending) : null; this.pending = null;
      if (pre) return this.show(pre);
      el.innerHTML = `<section class="page-hero"><div class="wrap"><h1>${esc(t("trips.h"))}</h1><p class="muted">${esc(t("trips.p"))}</p></div></section>
        <section class="band" style="padding-top:28px"><div class="wrap" style="max-width:640px"><form class="card" id="lookup" novalidate>
          <div class="fields" style="margin:0"><label>${esc(t("f.ref"))}<input name="ref" placeholder="RW-7K2QXM" autocapitalize="characters" required></label><label>${esc(t("f.phone"))}<input name="phone" type="tel" required></label></div>
          <p class="ferr" id="lkerr" aria-live="polite"></p><button class="btn wide" style="margin-top:10px">${esc(t("trips.find"))}</button>
          <p class="tiny dim" style="margin:12px 0 0">${esc(t("trips.magic"))}</p></form></div></section>`;
      $("#lookup").addEventListener("submit", e => { e.preventDefault(); const f = e.target, b = find(f.ref.value, f.phone.value); if (!b) { $("#lkerr").textContent = t("trips.notFound"); f.ref.setAttribute("aria-invalid", "true"); f.ref.focus(); return; } this.show(b); });
    },
    show(b) {
      this.cur = b; const el = this.el, a = (b.assignments || [])[0], d = a && RW.store.get("drivers", a.driverId), u = a && RW.store.get("units", a.unitId);
      const canChange = ["requested", "confirmed", "assigned"].includes(b.status) && b.trip.startMs > Date.now();
      const bal = Math.max(0, b.quote.total - (b.payment.paid || 0));
      el.innerHTML = `<section class="band" style="padding-top:28px"><div class="wrap">
        <div class="row between"><h1 style="font-size:clamp(28px,4vw,40px)">${esc(t("trips.your"))} <span class="mono" style="color:var(--amber)">${esc(b.id)}</span></h1><button class="btn ghost sm" data-other>${esc(t("trips.other"))}</button></div>
        ${timeline(b)}
        ${RW.passHtml(b)}
        <div class="grid2" style="margin-top:20px">
          <div class="card"><h3>${esc(t("trips.driver"))}</h3>${d ? `<p><b>${esc(d.name)}</b><br><a href="tel:${esc(d.phone.replace(/\s/g, ""))}">${esc(d.phone)}</a><br><span class="mono">${esc(u ? u.plate : "")}</span></p>` : `<p class="muted">${esc(t("trips.driverSoon"))}</p>`}</div>
          <div class="card"><h3>${esc(t("trips.payment"))}</h3><p class="small">${esc(t("pay." + b.payment.method))}<br>${esc(t("trips.paid"))}: <b class="mono">${RW.money(b.payment.paid || 0, { dec: true })}</b><br>${esc(t("trips.balance"))}: <b class="mono">${RW.money(bal, { dec: true })}</b></p></div>
        </div>
        <div class="conf-actions">
          ${canChange ? `<button class="btn" data-change>${esc(t("trips.change"))}</button><button class="btn danger" data-cancel>${esc(t("trips.cancel"))}</button>` : ""}
          <button class="btn ghost" data-invoice>${esc(t("trips.invoice"))}</button>
          ${["assigned", "enroute", "completed"].includes(b.status) ? `<a class="btn ghost" href="#track" data-trk="${esc(b.id)}">${esc(t("conf.track"))}</a>` : ""}
          <a class="btn wa" href="${RW.waLink(RW.company().whatsapp, t("trips.waAbout", { id: b.id }))}" rel="noopener">${esc(t("trips.ask"))}</a>
        </div>
        ${b.history && b.history.length ? `<details style="margin-top:20px"><summary class="linkbtn">${esc(t("trips.history"))}</summary><ul class="small muted">${b.history.map(h => `<li>${esc(RW.time.fmtShort(h.at))} · ${esc(t("st." + h.status))}${h.note ? " · " + esc(h.note) : ""}</li>`).join("")}</ul></details>` : ""}
      </div></section>`;
      $("[data-other]", el).onclick = () => this.mount(el);
      const ch = $("[data-change]", el); ch && (ch.onclick = () => this.change(b));
      const cn = $("[data-cancel]", el); cn && (cn.onclick = () => this.cancel(b));
      $("[data-invoice]", el).onclick = () => RW.invoiceModal(b);
    },
    change(b) {
      const m = RW.modal.open(`<h2>${esc(t("trips.change"))}</h2><p class="muted small">${esc(t("trips.changeP"))}</p>
        <form id="chg" novalidate><div class="fields"><label>${esc(t("f.date"))}<input type="date" name="date" min="${RW.time.today()}" value="${esc(b.trip.date)}"></label><label>${esc(t("f.time"))}<input type="time" name="time" value="${esc(b.trip.time)}" step="300"></label>
          <label>${esc(t("f.pax"))}<input type="number" name="pax" min="1" max="500" value="${b.pax}"></label><label>${esc(t("f.big"))}<input type="number" name="big" min="0" max="200" value="${b.big}"></label></div>
          <div id="rq" style="margin-top:16px"></div><p class="ferr" id="chgerr" aria-live="polite"></p>
          <div class="row end"><button type="button" class="btn ghost" data-close2>${esc(t("cancel"))}</button><button class="btn" id="chgok">${esc(t("trips.apply"))}</button></div></form>`, { label: t("trips.change") });
      const f = $("#chg", m);
      const calc = () => {
        const pax = Math.max(1, +f.pax.value || 1), big = Math.max(0, +f.big.value || 0);
        const fits = RW.pricing.fitsAllocation(b.quote.vehicles, pax, big, b.small);
        const veh = fits.seatsOk && fits.bagsOk ? b.quote.vehicles : RW.pricing.recommend(pax, big, b.small).best;
        const q = RW.pricing.quote({ tripType: b.trip.type, direction: b.trip.direction, from: b.trip.from, to: b.trip.to, stops: b.trip.stops, date: f.date.value, time: f.time.value, returnTrip: b.trip.returnTrip, hours: b.trip.hours, days: b.trip.days, cityPreset: b.trip.cityPreset, months: b.trip.months, tripsPerDay: b.trip.tripsPerDay, pax, big, small: b.small, vehicles: veh, extras: b.extras });
        const diff = q.total - b.quote.total;
        $("#rq", m).innerHTML = `<ul class="qlines"><li class="sub"><span>${esc(t("trips.oldTotal"))}</span><span>${RW.money(b.quote.total, { dec: true })}</span></li><li class="sub"><span>${esc(t("trips.newTotal"))}${veh.join() !== b.quote.vehicles.join() ? " · " + esc(veh.map(id => RW.vName(RW.fleetById(id))).join(" + ")) : ""}</span><span>${RW.money(q.total, { dec: true })}</span></li><li class="total"><span>${esc(t("trips.diff"))}</span><span>${diff >= 0 ? "+" : "−"}${RW.money(Math.abs(diff), { dec: true })}</span></li></ul>`;
        return { q, pax, big, veh };
      };
      f.addEventListener("input", calc); calc();
      $("[data-close2]", m).onclick = () => RW.modal.close();
      f.addEventListener("submit", async e => {
        e.preventDefault(); const ms = RW.time.toMs(f.date.value, f.time.value), BC = RW.pricing.bookingCfg();
        if (!(ms > Date.now() + BC.minNoticeHours * 3.6e6)) { $("#chgerr", m).textContent = t("e.notice", { h: BC.minNoticeHours }); return; }
        const { q, pax, big } = calc(), old = `${b.trip.date} ${b.trip.time}, ${b.pax} pax`;
        b.trip.date = f.date.value; b.trip.time = f.time.value; b.trip.startMs = ms; b.pax = pax; b.big = big; b.quote = q;
        let note = `Changed by customer (was ${old})`;
        if (b.assignments.length && RW.bookings.conflicts(b, b.assignments).length) { b.assignments = []; b.status = "confirmed"; note += " · re-assignment needed"; }
        b.history.push({ at: Date.now(), status: b.status, note }); await RW.store.put("bookings", b); await RW.audit("booking.change", b.id);
        await RW.adapters.messaging.send(RW.company().whatsapp, "runway_new_booking", b, { text: `CHANGE ${b.id}: ${note}\n` + RW.bookingText(b) });
        RW.modal.close(); RW.toast(t("trips.changed"), "ok"); this.show(b);
      });
    },
    async cancel(b) {
      const c = RW.pricing.cancelFee(b);
      const ok = await RW.modal.confirm(t("trips.cancelQ"), `${esc(t("trips.cancelFee", { h: c.hoursBefore, p: c.pct, f: RW.money(c.fee, { dec: true }) }))}<br>${esc(c.refund ? t("trips.refund", { r: RW.money(c.refund, { dec: true }) }) : c.due ? t("trips.due", { d: RW.money(c.due, { dec: true }) }) : "")}${c.sample ? `<br><span class="tiny dim">${esc(t("trips.policySample"))}</span>` : ""}`, t("trips.cancelYes"));
      if (!ok) return;
      if (c.refund) await RW.adapters.payments.refund({ ref: b.id, amount: c.refund });
      b.cancel = { at: Date.now(), pct: c.pct, fee: c.fee, refund: c.refund };
      await RW.bookings.setStatus(b, "cancelled", `Cancelled by customer · fee ${RW.money(c.fee)}`);
      await RW.adapters.messaging.send(RW.company().whatsapp, "runway_new_booking", b, { text: `CANCELLED ${b.id} by customer. Fee ${RW.money(c.fee)} (${c.pct}%). Refund ${RW.money(c.refund)}.` });
      RW.toast(t("trips.cancelled"), "ok"); this.show(b);
    }
  };

  /* VAT invoice (layout follows UAE tax invoice fields; TRN from Settings) */
  RW.invoiceModal = (b, acct) => {
    const co = RW.company(), q = b.quote, paid = b.payment ? b.payment.paid || 0 : 0;
    const fee = b.cancel ? b.cancel.fee : null;
    const m = RW.modal.open(`<div class="invoice print-area"><div class="inv-head"><div><b style="font-size:18px">${esc(t("inv.title"))}</b><br>${esc(co.legalName)}<br>${esc(co.addressFull)}<br>TRN: ${esc(co.trn || t("inv.trnPending"))}</div>
      <div style="text-align:end"><b class="mono">INV-${esc(b.id.slice(3))}</b><br>${esc(t("inv.date"))}: ${esc(RW.time.parts(b.createdAt).date)}<br>${esc(t("inv.booking"))}: ${esc(b.id)}</div></div>
      <p><b>${esc(t("inv.billTo"))}</b><br>${esc(b.customer.company || b.customer.name)}<br>${esc(b.customer.email)} · ${esc(b.customer.phone)}</p>
      <table><thead><tr><th>${esc(t("inv.desc"))}</th><th style="text-align:end">${esc(t("inv.amount"))}</th></tr></thead><tbody>
      ${fee != null ? `<tr><td>${esc(t("inv.cancelFee", { p: b.cancel.pct }))}</td><td style="text-align:end">${RW.money(fee, { dec: true })}</td></tr>` : q.lines.map(l => `<tr><td>${esc(l.label)}</td><td style="text-align:end">${RW.money(l.amount, { dec: true })}</td></tr>`).join("") + `<tr><td>${esc(t("q.subtotal"))}</td><td style="text-align:end">${RW.money(q.taxable, { dec: true })}</td></tr><tr><td>${esc(t("q.vat", { p: q.vatPct }))}</td><td style="text-align:end">${RW.money(q.vat, { dec: true })}</td></tr>${q.estimatesLines.map(l => `<tr><td>${esc(l.label)} (${esc(t("q.est"))})</td><td style="text-align:end">${RW.money(l.amount, { dec: true })}</td></tr>`).join("")}`}
      <tr><td><b>${esc(t("q.total"))}</b></td><td style="text-align:end"><b>${RW.money(fee != null ? fee : q.total, { dec: true })}</b></td></tr>
      <tr><td>${esc(t("trips.paid"))}</td><td style="text-align:end">${RW.money(paid, { dec: true })}</td></tr></tbody></table>
      ${q.sample ? `<p style="margin-top:12px;font-size:12px">${esc(t("inv.sample"))}</p>` : ""}</div>
      <div class="row end noprint" style="margin-top:14px"><button class="btn ghost" data-copyinv>${esc(t("copy"))}</button><button class="btn" data-print>${esc(t("conf.print"))}</button></div>`, { cls: "wide", label: t("inv.title") });
    $("[data-copyinv]", m).onclick = () => RW.copy($(".invoice", m).innerText);
  };

  /* ======================= Live trip view ======================= */
  RW.track = {
    id: null, raf: null,
    setId(id) { this.id = id; try { sessionStorage.setItem("rw1.track", id); } catch (e) {} },
    mount(el) {
      this.el = el; if (!this.id) { try { this.id = sessionStorage.getItem("rw1.track"); } catch (e) {} }
      const b = this.id && RW.store.get("bookings", this.id);
      if (!b) {
        el.innerHTML = `<section class="page-hero"><div class="wrap"><h1>${esc(t("trk.h"))}</h1><p class="muted">${esc(t("trk.p"))}</p></div></section><section class="band" style="padding-top:28px"><div class="wrap" style="max-width:640px"><form class="card" id="tlk" novalidate><div class="fields" style="margin:0"><label>${esc(t("f.ref"))}<input name="ref" autocapitalize="characters"></label><label>${esc(t("f.phone"))}<input name="phone" type="tel"></label></div><p class="ferr" id="tlkerr" aria-live="polite"></p><button class="btn wide" style="margin-top:10px">${esc(t("trk.find"))}</button></form></div></section>`;
        $("#tlk").addEventListener("submit", e => { e.preventDefault(); const bb = find(e.target.ref.value, e.target.phone.value); if (!bb) { $("#tlkerr").textContent = t("trips.notFound"); return; } this.setId(bb.id); this.mount(el); });
        return;
      }
      const a = (b.assignments || [])[0], d = a && RW.store.get("drivers", a.driverId), u = a && RW.store.get("units", a.unitId);
      const f = RW.lm(b.trip.from), to = RW.lm(b.trip.to) || f;
      const live = ["assigned", "enroute"].includes(b.status);
      el.innerHTML = `<section class="band" style="padding-top:24px"><div class="wrap">
        <div class="row between"><h1 style="font-size:clamp(26px,4vw,40px);margin:0">${esc(t("trk.trip"))} <span class="mono" style="color:var(--amber)">${esc(b.id)}</span></h1><span class="${live ? "live" : "chip"}">${esc(live ? t("trk.live") : t("st." + b.status))}</span></div>
        <div class="track-grid" style="margin-top:18px">
          <div class="mapbox" id="tmap"></div>
          <div class="card" style="display:grid;gap:14px;align-content:start">
            <div><span class="dim small">${esc(t("trk.eta"))}</span><div class="eta" id="eta">—</div><span class="small muted" id="etap"></span></div>
            <div class="small"><b>${esc(RW.lmName(f))}</b> → <b>${esc(RW.lmName(to))}</b><br><span class="muted">${esc(RW.time.fmtShort(b.trip.startMs))} · ${b.pax} ${esc(t("pax"))}</span></div>
            ${d ? `<div><span class="dim small">${esc(t("trips.driver"))}</span><p style="margin:4px 0"><b>${esc(d.name)}</b> · <span class="mono">${esc(u ? u.plate : "")}</span></p><div class="row"><a class="btn sm" href="tel:${esc(d.phone.replace(/\s/g, ""))}">${RW.icon("phone")} ${esc(d.phone)}</a><a class="btn wa sm" href="${RW.waLink(d.phone, t("trk.waDriver", { id: b.id }))}" rel="noopener">WhatsApp</a></div></div>` : `<p class="warnbox">${esc(t("trk.noDriver"))}</p>`}
            <p class="tiny dim" style="margin:0">${esc(RW.adapters.tracking.mode === "simulated" ? t("trk.sim") : t("trk.real"))}</p>
            ${live ? `<button class="btn ghost sm" id="replay">${esc(t("trk.replay"))}</button>` : ""}
          </div></div></div></section>`;
      const route = RW.adapters.maps.route(b.trip.from, b.trip.to || b.trip.from, b.trip.stops);
      const markers = [f && { lat: f.lat, lng: f.lng, label: f.code }, b.trip.to && to && { lat: to.lat, lng: to.lng, label: to.code }].filter(Boolean);
      const draw = p => { const map = $("#tmap"); if (!map) return false; const pos = live || b.status === "completed" ? RW.adapters.tracking.position(b, p) : null;
        map.innerHTML = RW.mapSvg({ points: route.points, markers, progressIdx: pos ? pos.idx : null, label: t("trk.mapLabel") });
        const left = Math.max(0, Math.round(route.mins * (1 - p))); $("#eta").textContent = live ? (left ? left + " min" : t("trk.arrived")) : b.status === "completed" ? t("trk.arrived") : "—";
        $("#etap").textContent = live ? t("trk.left", { km: Math.round(route.km * (1 - p)) }) : ""; return true; };
      cancelAnimationFrame(this.raf); const DUR = 75000; let st = performance.now(), last = 0;
      const loop = now => { const p = Math.min(1, (now - st) / DUR); if (now - last > 220 || p >= 1) { last = now; if (!draw(p)) return; } if (p < 1) this.raf = requestAnimationFrame(loop); };
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (live && !reduced) this.raf = requestAnimationFrame(loop);
      else draw(b.status === "completed" ? 1 : live ? 0.35 : 0);
      const rp = $("#replay"); rp && (rp.onclick = () => { st = performance.now(); last = 0; if (reduced) draw(0.6); else { cancelAnimationFrame(this.raf); this.raf = requestAnimationFrame(loop); } });
    }
  };
})(window.RW);
