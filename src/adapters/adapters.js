/* adapters/ · each adapter has `simulated` and `live` modes, chosen in config.adapters.
   Live modes call small serverless functions (see /functions) so no secret key ever ships to the browser. */
(function (RW) {
  const A = RW.cfg.adapters;
  const fn = (name, body) => fetch(`${A.functionsBase}/${name}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then(r => { if (!r.ok) throw new Error(name + " " + r.status); return r.json(); });
  RW.adapters = {};

  /* ===================== maps ===================== */
  const hav = (a, b) => { const R = 6371, r = x => x * Math.PI / 180; const dLa = r(b.lat - a.lat), dLo = r(b.lng - a.lng); const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
  RW.adapters.maps = {
    mode: A.maps,
    search(q) {
      q = String(q || "").trim().toLowerCase(); if (!q) return RW.landmarks.slice(0, 8);
      return RW.landmarks.filter(l => (l.name + " " + l.name_ar + " " + l.code + " " + l.emirate).toLowerCase().includes(q)).slice(0, 8);
    },
    haversine: hav,
    /* simulated: straight-line distance × 1.3 road factor between known landmarks */
    route(fromId, toId, stops) {
      const ids = [fromId, ...(stops || []), toId].filter(Boolean);
      const seq = ids.map(RW.lm).filter(Boolean);
      if (seq.length < 2) return { km: 0, mins: 0, points: seq.map(p => [p.lat, p.lng]), seq };
      let km = 0, pts = [];
      for (let i = 0; i < seq.length - 1; i++) {
        const a = seq[i], b = seq[i + 1], d = hav(a, b) * 1.3; km += d;
        const n = 28, dx = b.lng - a.lng, dy = b.lat - a.lat;
        for (let j = 0; j <= n; j++) { const f = j / n, bend = Math.sin(f * Math.PI) * 0.12; pts.push([a.lat + dy * f + dx * bend * 0.35, a.lng + dx * f - dy * bend * 0.35]); }
      }
      const mins = Math.round(km / (km > 60 ? 88 : 40) * 60 + 6 * (seq.length - 1));
      return { km: Math.round(km), mins, points: pts, seq };
    },
    async routeLive(fromId, toId, stops) { return fn("maps", { fromId, toId, stops }); }
  };

  /* ===================== payments ===================== */
  const luhn = n => { const s = n.replace(/\D/g, ""); if (s.length < 13) return false; let sum = 0, alt = false; for (let i = s.length - 1; i >= 0; i--) { let d = +s[i]; if (alt) { d *= 2; if (d > 9) d -= 9; } sum += d; alt = !alt; } return sum % 10 === 0; };
  RW.adapters.payments = {
    mode: A.payments, provider: A.paymentsProvider,
    /* Returns a promise of { ok, txn, last4, reason } */
    checkout(o) {
      if (this.mode === "live") return fn("payment", { action: "create-order", amount: o.amount, ref: o.ref, email: o.email }).then(r => { location.href = r.redirectUrl; return new Promise(() => {}); });
      const t = RW.t, esc = RW.esc;
      return new Promise(resolve => {
        const m = RW.modal.open(`
          <div class="checkout">
            <div class="co-head"><span class="co-lock">${RW.icon("check")}</span><div><b>${esc(t("co.title"))}</b><small>${esc(t("co.sim", { p: "N-Genius" }))}</small></div></div>
            <div class="co-amt"><span>${esc(o.description)}</span><b class="mono">${RW.money(o.amount, { dec: true })}</b></div>
            <form class="co-form" novalidate>
              <label>${esc(t("co.name"))}<input name="nm" autocomplete="cc-name" required value="${esc(o.name || "")}"></label>
              <label>${esc(t("co.card"))}<input name="cn" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" required></label>
              <div class="row2"><label>${esc(t("co.exp"))}<input name="ex" placeholder="MM/YY" autocomplete="cc-exp" required></label><label>CVV<input name="cv" inputmode="numeric" maxlength="4" autocomplete="cc-csc" required></label></div>
              <p class="err" aria-live="polite"></p>
              <button class="btn wide" type="submit">${esc(t("co.pay", { a: RW.money(o.amount, { dec: true }) }))}</button>
              <p class="hint">${esc(t("co.test"))}</p>
            </form>
          </div>`, { cls: "co-modal", label: t("co.title"), onClose: () => resolve({ ok: false, reason: "closed" }) });
        const f = m.querySelector("form"), err = m.querySelector(".err");
        f.cn.addEventListener("input", () => { f.cn.value = f.cn.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim(); });
        f.ex.addEventListener("input", () => { let v = f.ex.value.replace(/\D/g, "").slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2); f.ex.value = v; });
        f.addEventListener("submit", e => {
          e.preventDefault();
          const cn = f.cn.value.replace(/\s/g, ""), [mm, yy] = f.ex.value.split("/").map(Number);
          if (f.nm.value.trim().length < 2) return err.textContent = t("co.errName");
          if (!luhn(cn)) return err.textContent = t("co.errCard");
          if (!mm || mm > 12 || !yy || (2000 + yy) < new Date().getFullYear()) return err.textContent = t("co.errExp");
          if (!/^\d{3,4}$/.test(f.cv.value)) return err.textContent = t("co.errCvv");
          err.textContent = ""; const b = f.querySelector("button"); b.disabled = true; b.innerHTML = `<span class="spin"></span> ${esc(t("co.processing"))}`;
          setTimeout(() => {
            if (cn === "4000000000000002") { b.disabled = false; b.textContent = t("co.retry"); err.textContent = t("co.declined"); return; }
            RW.modal.close(); resolve({ ok: true, txn: "SIM-" + Date.now().toString(36).toUpperCase(), last4: cn.slice(-4) });
          }, 1300);
        });
        if (o.auto) setTimeout(() => { f.cn.value = "4242 4242 4242 4242"; f.ex.value = "12/29"; f.cv.value = "123"; if (!f.nm.value) f.nm.value = "Tour Guest"; setTimeout(() => f.requestSubmit(), 900); }, 700);
      });
    },
    refund(o) { return this.mode === "live" ? fn("payment", { action: "refund", ...o }) : Promise.resolve({ ok: true, txn: "SIMR-" + Date.now().toString(36).toUpperCase() }); }
  };

  /* ===================== messaging (WhatsApp Cloud API templates) ===================== */
  const waLink = (num, text) => `https://wa.me/${String(num || "").replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
  RW.waLink = waLink;
  RW.adapters.messaging = {
    mode: A.messaging,
    templates: {
      booking_confirmation: b => `Runway Bus Rental: booking ${b.id} received. ${RW.summary(b)}. Total ${RW.money(b.quote.total)}. Manage it any time with your reference and phone number.`,
      driver_assigned: b => { const a = (b.assignments || [])[0] || {}; const d = RW.store.get("drivers", a.driverId) || {}; const u = RW.store.get("units", a.unitId) || {}; return `Runway Bus Rental: your driver for ${b.id} is ${d.name || "assigned"} (${d.phone || ""}), vehicle ${u.plate || ""}. Pickup ${RW.time.fmtShort(b.trip.startMs)}.`; },
      reminder_1h: b => `Runway Bus Rental: reminder, your pickup for ${b.id} is in 1 hour at ${RW.lmName(RW.lm(b.trip.from))}.`,
      trip_completed: b => `Runway Bus Rental: thank you for travelling with us (${b.id}). Tell us how it went in one tap.`,
      runway_new_booking: b => RW.bookingText(b)
    },
    async send(to, template, booking, extra) {
      const text = extra && extra.text ? extra.text : this.templates[template](booking);
      const msg = { id: RW.uid("msg"), at: Date.now(), channel: "whatsapp", to, template, bookingId: booking && booking.id, text, status: this.mode === "live" ? "queued" : "simulated", link: waLink(to, text) };
      if (this.mode === "live") { try { await fn("whatsapp", { to, template, bookingId: booking.id }); msg.status = "sent"; } catch (e) { msg.status = "failed"; } }
      await RW.store.put("outbox", msg); return msg;
    }
  };

  /* ===================== email (Resend / SMTP) ===================== */
  RW.adapters.email = {
    mode: A.email,
    async send(to, subject, body, bookingId) {
      const msg = { id: RW.uid("eml"), at: Date.now(), channel: "email", to, template: subject, bookingId, text: body, status: this.mode === "live" ? "queued" : "simulated" };
      if (this.mode === "live") { try { await fn("email", { to, subject, body }); msg.status = "sent"; } catch (e) { msg.status = "failed"; } }
      await RW.store.put("outbox", msg); return msg;
    }
  };

  /* ===================== tracking (GPS/IVMS provider or driver web app) ===================== */
  RW.adapters.tracking = {
    mode: A.tracking,
    /* simulated: a position along the planned route for progress 0..1 */
    position(booking, progress) {
      const r = RW.adapters.maps.route(booking.trip.from, booking.trip.to || booking.trip.from, booking.trip.stops);
      const pts = r.points; if (!pts.length) return null;
      const i = Math.max(0, Math.min(pts.length - 1, Math.floor(Math.max(0, progress) * (pts.length - 1))));
      return { lat: pts[i][0], lng: pts[i][1], route: r, idx: i };
    },
    async live(bookingId) { return fn("tracking", { bookingId }); }
  };

  /* ===================== assistant LLM slot =====================
     In "llm" mode the widget posts to functions/assistant.js, which calls Claude via the
     Anthropic API with a system prompt that holds ONLY config + FAQ + a quote tool backed by
     this same pricing engine. It must never invent prices. */
  RW.adapters.assistant = {
    mode: A.assistant,
    async ask(history) { return fn("assistant", { history, lang: RW.lang }); }
  };
})(window.RW);
