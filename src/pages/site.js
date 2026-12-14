/* pages/site.js · shell, router, home, fleet pages, service pages, before/after, shared widgets */
(function (RW) {
  const t = RW.t.bind(RW), esc = RW.esc, $ = RW.$, $$ = RW.$$;

  /* ---------- brand mark: a runway in perspective ---------- */
  RW.mark = () => `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#F5B43C"/><path d="M15 6h10l7 28H8z" fill="#0B1426"/><path d="M20 9v4M20 17v4M20 25v5" stroke="#F5B43C" stroke-width="2"/><circle cx="12" cy="31" r="1.4" fill="#fff"/><circle cx="28" cy="31" r="1.4" fill="#fff"/><circle cx="14.2" cy="21" r="1.1" fill="#fff"/><circle cx="25.8" cy="21" r="1.1" fill="#fff"/></svg>`;

  /* ---------- autocomplete (combobox) over the maps adapter ---------- */
  RW.ac = function (input, onPick) {
    const wrap = input.closest(".ac"), list = document.createElement("ul"), id = input.id + "-lb";
    list.className = "ac-list"; list.id = id; list.setAttribute("role", "listbox"); list.hidden = true; wrap.appendChild(list);
    input.setAttribute("role", "combobox"); input.setAttribute("aria-autocomplete", "list"); input.setAttribute("aria-controls", id); input.setAttribute("aria-expanded", "false"); input.autocomplete = "off";
    let items = [], act = -1;
    const show = () => {
      items = RW.adapters.maps.search(input.value); act = -1;
      list.innerHTML = items.map((l, i) => `<li role="option" id="${id}-${i}" data-i="${i}"><span>${esc(RW.lmName(l))}</span><small>${esc(l.code)}</small></li>`).join("") || `<li aria-disabled="true">${esc(t("ac.none"))}</li>`;
      list.hidden = false; input.setAttribute("aria-expanded", "true");
    };
    const hide = () => { list.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); };
    const choose = i => { const l = items[i]; if (!l) return; input.value = RW.lmName(l); input.dataset.id = l.id; input.removeAttribute("aria-invalid"); hide(); onPick && onPick(l); };
    input.addEventListener("focus", show); input.addEventListener("input", () => { input.dataset.id = ""; onPick && onPick(null); show(); });
    input.addEventListener("keydown", e => {
      if (list.hidden && (e.key === "ArrowDown")) show();
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); act = (act + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; $$("li", list).forEach((li, i) => li.setAttribute("aria-selected", i === act)); input.setAttribute("aria-activedescendant", `${id}-${act}`); }
      else if (e.key === "Enter" && !list.hidden && items.length) { e.preventDefault(); choose(act < 0 ? 0 : act); }
      else if (e.key === "Escape") hide();
    });
    list.addEventListener("mousedown", e => { const li = e.target.closest("li[data-i]"); if (li) { e.preventDefault(); choose(+li.dataset.i); } });
    input.addEventListener("blur", () => setTimeout(hide, 120));
  };

  /* ---------- Convo & Connect build credit ---------- */
  RW.ccMark = (sz = 34) => `<svg class="ccmark" width="${sz}" height="${sz}" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#F4EFE6"/><path d="M21 15.5a9.5 9.5 0 1 0 0 17" fill="none" stroke="#0B1426" stroke-width="4.2" stroke-linecap="round"/><path d="M33 15.5a9.5 9.5 0 1 0 0 17" fill="none" stroke="#D9822B" stroke-width="4.2" stroke-linecap="round"/><circle cx="24" cy="24" r="2.4" fill="#0B1426"/></svg>`;
  RW.builtBy = (kind = "foot") => {
    const c = RW.cfg.credit;
    if (kind === "chip") return `<a class="cc-chip" href="https://${c.site}" rel="noopener" aria-label="${esc(t("credit", { by: c.by }))}">${RW.ccMark(20)}<span>${esc(t("cc.built"))} <b>${esc(c.by)}</b></span></a>`;
    return `<div class="cc-band" lang="en" dir="ltr">
      <a class="cc-id" href="https://${c.site}" rel="noopener">${RW.ccMark(kind === "panel" ? 48 : 38)}<span><small>${esc(t("cc.built"))}</small><b>${esc(c.by)}</b><em>${esc(c.tag)}</em></span></a>
      <p class="cc-who"><span>${esc(t("credit", { by: c.by }))}</span><span>${esc(c.contact)}</span><span><a href="mailto:${esc(c.email)}">${esc(c.email)}</a> · <a href="tel:${c.phone.replace(/\s/g, "")}">${esc(c.phone)}</a> · <a href="https://${c.site}" rel="noopener">${esc(c.site)}</a></span></p>
    </div>`;
  };

  /* ---------- shell ---------- */
  const NAV = [["fleet", "nav.fleet"], ["services", "nav.services"], ["corporate", "nav.corporate"], ["my-trips", "nav.trips"], ["before-after", "nav.ba"]];
  RW.shell = (route, body) => {
    const co = RW.company();
    return `${RW.pricing.isSample() ? `<div class="ribbon" role="note"><b>${esc(t("ribbon.b"))}</b> ${esc(t("ribbon.t"))}</div>` : ""}
    <header class="top"><div class="wrap">
      <a class="brand" href="#home" aria-label="Runway Bus Rental home">${RW.mark()}<span>RUNWAY<small>${esc(t("brand.sub"))}</small></span></a>
      <button class="menubtn" aria-label="${esc(t("menu"))}" aria-expanded="false" aria-controls="mainnav"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      <nav class="main" id="mainnav" aria-label="${esc(t("nav.label"))}">
        ${NAV.map(([h, k]) => `<a href="#${h}" ${route === h ? 'aria-current="page"' : ""}>${esc(t(k))}</a>`).join("")}
        <button class="langbtn" data-lang lang="${RW.lang === "ar" ? "en" : "ar"}">${RW.lang === "ar" ? "English" : "عربي"}</button>
        <a class="btn sm" href="#book">${esc(t("nav.book"))}</a>
      </nav></div></header>
    <main id="main" tabindex="-1">${body}</main>
    <footer class="foot"><div class="wrap"><div class="cols">
      <div><a class="brand" href="#home">${RW.mark()}<span>${esc(co.tradingName)}</span></a><p class="small" style="margin-top:12px">${esc(co.legalName)}<br>${esc(RW.lang === "ar" ? co.addressShort_ar : co.addressShort)}</p>
        <p class="small">${[RW.claim("service247"), RW.claim("driversIncluded")].filter(Boolean).map(esc).join(" · ")}</p></div>
      <div><b>${esc(t("foot.contact"))}</b><p class="small"><a href="tel:${co.phone.replace(/\s/g, "")}">${esc(co.phone)}</a><br><a href="${RW.waLink(co.whatsapp, t("wa.hello"))}" rel="noopener">WhatsApp</a><br><a href="mailto:${esc(co.email)}">${esc(co.email)}</a><br><a href="https://${esc(co.facebook)}" rel="noopener">Facebook</a></p></div>
      <div><b>${esc(t("foot.more"))}</b><p class="small"><a href="#my-trips">${esc(t("nav.trips"))}</a><br><a href="#track">${esc(t("nav.track"))}</a><br><a href="#corporate">${esc(t("nav.corporate"))}</a><br><a href="#ops">${esc(t("nav.ops"))}</a><br><a href="#before-after">${esc(t("nav.ba"))}</a></p></div>
    </div>
    <p class="small" style="margin-top:20px">© ${new Date().getFullYear()} ${esc(co.tradingName)}. ${esc(t("foot.prices"))}</p>
    ${RW.builtBy()}
    <p class="tiny dim" style="margin-top:14px"><a href="#credits">${esc(t("credits.link"))}</a></p>
    </div></footer>`;
  };
  const bindShell = () => {
    const mb = $(".menubtn"), nav = $("#mainnav");
    mb && mb.addEventListener("click", () => { const o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
    nav && nav.addEventListener("click", e => { if (e.target.closest("a")) nav.classList.remove("open"); });
    const lb = $("[data-lang]"); lb && lb.addEventListener("click", () => RW.setLang(RW.lang === "ar" ? "en" : "ar"));
  };

  /* ---------- router (plain #name hashes) ---------- */
  const ANCHORS = { services: "s-services", fleet: "s-fleet", contact: "s-contact", faq: "s-faq", how: "s-how" };
  let first = true;
  RW.router = {
    current: "home",
    render() {
      const h = (location.hash || "#home").slice(1) || "home"; this.current = h;
      if (h === "ops") { if (!RW._opsLang) RW._opsLang = RW.lang; RW.lang = "en"; } else if (RW._opsLang) { RW.lang = RW._opsLang; RW._opsLang = null; }
      if (h !== "track" && RW.track) cancelAnimationFrame(RW.track.raf);
      document.documentElement.lang = RW.lang; document.documentElement.dir = RW.lang === "ar" ? "rtl" : "ltr";
      RW.bus.emit("route", h);
      const app = $("#app"); let route = h, html;
      if (h === "ops") { app.innerHTML = ""; RW.ops.mount(app); finish(); return; }
      if (h.startsWith("fleet-")) html = fleetPage(h.slice(6));
      else if (h.startsWith("service-")) html = servicePage(h.slice(8));
      else if (h === "book") { app.innerHTML = RW.shell("book", `<div id="booking"></div>`); bindShell(); RW.booking.mount($("#booking")); finish(); return; }
      else if (h === "my-trips") { app.innerHTML = RW.shell(h, `<div id="trips"></div>`); bindShell(); RW.trips.mount($("#trips")); finish(); return; }
      else if (h === "track") { app.innerHTML = RW.shell(h, `<div id="trackp"></div>`); bindShell(); RW.track.mount($("#trackp")); finish(); return; }
      else if (h === "corporate") { app.innerHTML = RW.shell(h, `<div id="corp"></div>`); bindShell(); RW.corporate.mount($("#corp")); finish(); return; }
      else if (h === "before-after") html = beforeAfter();
      else if (h === "credits") html = creditsPage();
      else { route = ANCHORS[h] ? h : "home"; html = home(); }
      app.innerHTML = RW.shell(route, html); bindShell(); bindHome();
      if (ANCHORS[h]) setTimeout(() => { const el = document.getElementById(ANCHORS[h]); el && el.scrollIntoView(); }, 30);
      finish();
      function finish() { RW.floating && RW.floating(); if (!first && !ANCHORS[h]) { window.scrollTo(0, 0); const m = $("#main"); m && m.focus({ preventScroll: true }); } first = false; document.title = (h === "ops" ? "Runway One · Operations" : "Runway Bus Rental · " + t("title.tag")); }
    }
  };

  /* ---------- home ---------- */
  const skyline = () => {
    let d = "M0,220", xx = 0, s = 7;
    const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    while (xx < 1440) {
      const w = 18 + r() * 40, h = 40 + r() * 110;
      if (xx > 880 && xx < 930) { d += `L${xx},${220 - 120}L${xx + 10},${220 - 150}L${xx + 14},${220 - 205}L${xx + 16},${220 - 218}L${xx + 18},${220 - 205}L${xx + 22},${220 - 150}L${xx + 32},${220 - 120}L${xx + 32},220`; xx += 44; continue; }
      d += `L${xx},${220 - h}L${xx + w},${220 - h}L${xx + w},${220 - (r() < .3 ? h * .6 : 0)}`; xx += w + 2;
    }
    return `<svg viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true"><path d="${d}L1440,220Z" fill="currentColor"/></svg>`;
  };
  const tripOpts = sel => RW.pricing.TRIP_TYPES.map(k => `<option value="${k}" ${k === sel ? "selected" : ""}>${esc(t("tt." + k))}</option>`).join("");

  function home() {
    const co = RW.company(), cl = RW.claims(), ts = RW.testimonials();
    const trust = Object.values(cl).filter(c => c.confirmed).map(c => `<span class="chip amber">${RW.icon("check")}${esc(RW.L(c))}</span>`).join("");
    const testis = ts.confirmed ? ts.items.filter(i => i.text) : [];
    return `
    <section class="hero" aria-labelledby="hero-h">
      <div class="hero-photo ph">${RW.photo("hero", { eager: true, ratio: 0.62, widths: [800, 1280, 1920, 2560], sizes: "100vw", alt: "" })}</div>
      <div class="stars"></div><div class="skyline">${skyline()}</div><div class="haze"></div>
      <div class="runway" aria-hidden="true"><div class="strip"></div></div>
      <div class="wrap">
        <h1 id="hero-h">${t("hero.h")}</h1>
        <p class="lede">${esc(t("hero.lede"))}</p>
        <div class="trust">${trust}</div>
        <form class="qq" id="qq" novalidate aria-label="${esc(t("qq.label"))}">
          <label>${esc(t("f.tripType"))}<select name="tt">${tripOpts("airport")}</select></label>
          <label>${esc(t("f.date"))}<input type="date" name="date" min="${RW.time.today()}" value="${RW.time.addDays(RW.time.today(), 1)}"></label>
          <label>${esc(t("f.pax"))}<input type="number" name="pax" min="1" max="500" value="12" inputmode="numeric"></label>
          <label class="ac">${esc(t("f.from"))}<input id="qq-from" name="from" placeholder="${esc(t("ph.from"))}"></label>
          <label class="ac">${esc(t("f.to"))}<input id="qq-to" name="to" placeholder="${esc(t("ph.to"))}"></label>
          <button class="btn" type="submit">${esc(t("qq.go"))}</button>
        </form>
      </div>
    </section>
    <hr class="centerline">
    <section class="band" id="s-services" aria-labelledby="svc-h"><div class="wrap">
      <div class="sect-head"><h2 id="svc-h">${esc(t("svc.h"))}</h2><p>${esc(t("svc.p"))}</p></div>
      <div class="services">${RW.cfg.services.map(s => `<a class="svc" href="#service-${s.id}"><span class="svc-img ph">${RW.photo(RW.svcPhotoKey(s.id), { ratio: 0.56, widths: [400, 640, 900], sizes: "(max-width:700px) 92vw, 360px", alt: "" })}<span class="svc-ic">${RW.icon(s.icon)}</span></span><h3>${esc(RW.L(s).name)}</h3><p>${esc(RW.L(s).blurb)}</p><span class="go">${esc(t("svc.go"))} →</span></a>`).join("")}</div>
    </div></section>
    <section class="band alt" id="s-fleet" aria-labelledby="fleet-h"><div class="wrap">
      <div class="sect-head"><h2 id="fleet-h">${esc(t("fleet.h"))}</h2><p>${esc(t("fleet.p"))}</p></div>
      <div class="board" id="board">
        <div class="board-head"><span>${esc(t("board.title"))}</span><span class="clock mono" id="dxbclock"></span></div>
        <div class="brow headrow" aria-hidden="true"><span>${esc(t("board.vehicle"))}</span><span>${esc(t("board.seats"))}</span><span>${esc(t("board.bags"))}</span><span>${esc(t("board.best"))}</span><span>${esc(t("board.status"))}</span><span></span></div>
        ${RW.fleet.map(v => { const av = availability(v.id); return `<a class="brow" href="#fleet-${v.id}" aria-label="${esc(RW.vName(v))}, ${v.seats} ${esc(t("board.seats"))}, ${v.bags} ${esc(t("board.bags"))}, ${esc(av.label)}">
          ${RW.lang === "ar" ? `<span class="flap txt">${esc(v.name_ar)}</span>` : `<span class="flap" data-flap="${esc(v.name.toUpperCase())}"></span>`}
          <span class="flap c-seats" data-l="${esc(t("board.seats"))}" data-flap="${v.seats}"></span><span class="flap c-bags" data-flap="${v.bags}"></span>
          <span class="c-best muted small">${esc((RW.lang === "ar" ? v.bestFor_ar : v.bestFor)[0])}</span>
          <span class="bstat c-status ${av.low ? "low" : ""}">${esc(av.label)}</span><span class="c-go">${RW.icon("route")}</span></a>`; }).join("")}
      </div>
      <p class="tiny dim" style="margin-top:10px">${esc(t("board.note"))}</p>
      <div class="fleet-cards">${RW.fleet.map(v => `<a class="fcard" href="#fleet-${v.id}"><span class="ph">${RW.vPhoto(v)}</span><span class="fc-body"><b>${esc(RW.vName(v))}</b><span class="mono small">${v.seats} ${esc(t("board.seats"))} · ${v.bags} ${esc(t("board.bags"))}</span><span class="tiny muted">${esc((RW.lang === "ar" ? v.bestFor_ar : v.bestFor)[0])}</span></span></a>`).join("")}</div>
      <p class="tiny dim" style="margin-top:10px">${esc(t("photo.rep"))}</p>
    </div></section>
    <hr class="centerline">
    <section class="band" id="s-how" aria-labelledby="how-h"><div class="wrap">
      <div class="sect-head"><h2 id="how-h">${esc(t("how.h"))}</h2></div>
      <div class="steps3">${[1, 2, 3].map(i => `<div class="step3"><b>${esc(t("how.t" + i))}</b><p class="muted">${esc(t("how.p" + i))}</p></div>`).join("")}</div>
    </div></section>
    <section class="band alt" aria-labelledby="corp-h"><div class="wrap corp-teaser">
      <div><h2 id="corp-h">${esc(t("corpT.h"))}</h2><p class="muted">${esc(t("corpT.p"))}</p><div class="row"><a class="btn" href="#corporate">${esc(t("corpT.cta"))}</a><a class="btn ghost" href="#service-staff">${esc(t("corpT.cta2"))}</a></div></div>
      <div class="corp-side"><div class="corp-img ph">${RW.photo("labour", { ratio: 0.5, widths: [480, 800, 1200], sizes: "(max-width:820px) 92vw, 520px", alt: "" })}</div><ul class="card" style="list-style:none;margin:0;display:grid;gap:12px">${["corpT.l1", "corpT.l2", "corpT.l3", "corpT.l4"].map(k => `<li class="row">${RW.icon("check")}<span>${esc(t(k))}</span></li>`).join("")}</ul></div>
    </div></section>
    ${testis.length ? `<section class="band" aria-labelledby="ts-h"><div class="wrap"><h2 id="ts-h">${esc(t("ts.h"))}</h2><div class="grid2">${testis.map(x => `<figure class="card" style="margin:0"><blockquote style="margin:0 0 12px">${esc(x.text)}</blockquote><figcaption class="muted">${esc(x.name)}</figcaption></figure>`).join("")}</div></div></section>` : ""}
    <section class="band" id="s-faq" aria-labelledby="faq-h"><div class="wrap" style="max-width:860px">
      <h2 id="faq-h">${esc(t("faq.h"))}</h2>
      <div class="faq">${RW.cfg.faq.map(f => `<details><summary>${esc(t(f.q))}</summary><p>${esc(t(f.a))}</p></details>`).join("")}</div>
    </div></section>
    <hr class="centerline">
    <section class="band" id="s-contact" aria-labelledby="ct-h"><div class="wrap contact-grid">
      <div><h2 id="ct-h">${esc(t("ct.h"))}</h2><p class="muted">${esc(t("ct.p"))}</p>
        <div class="contact-list">
          <a href="tel:${co.phone.replace(/\s/g, "")}">${RW.icon("phone")}<span><b>${esc(co.phone)}</b><small>${esc(t("ct.call"))}</small></span></a>
          <a href="${RW.waLink(co.whatsapp, t("wa.hello"))}" rel="noopener">${RW.icon("chat")}<span><b>WhatsApp</b><small>${esc(co.phone)}</small></span></a>
          <a href="mailto:${esc(co.email)}">${RW.icon("mail")}<span><b>${esc(co.email)}</b><small>${esc(t("ct.mail"))}</small></span></a>
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("International City Dubai")}" rel="noopener">${RW.icon("pin")}<span><b>${esc(RW.lang === "ar" ? co.addressShort_ar : co.addressShort)}</b><small>${esc(t("ct.map"))}</small></span></a>
        </div></div>
      <div class="mapbox">${RW.mapSvg({ markers: [{ lat: 25.164, lng: 55.408, label: "RUNWAY" }], minSpan: 0.32, label: t("ct.mapLabel") })}</div>
    </div></section>`;
  }
  function availability(vid) {
    const unit = RW.store.list("units").filter(u => u.vehicleId === vid); if (!unit.length) return { label: t("av.ask"), low: true };
    const s = RW.time.toMs(RW.time.today(), "18:00"), e = s + 12 * 3.6e6;
    const busy = unit.filter(u => RW.store.list("bookings").some(b => b.status !== "cancelled" && (b.assignments || []).some(a => a.unitId === u.id) && RW.pricing.windows(b).some(w => w[0] < e && s < w[1])));
    return busy.length >= unit.length ? { label: t("av.limited"), low: true } : { label: t("av.tonight"), low: false };
  }
  function bindHome() {
    const f = $("#qq");
    if (f) {
      RW.ac($("#qq-from")); RW.ac($("#qq-to"));
      f.addEventListener("submit", e => {
        e.preventDefault(); const tt = f.tt.value, pre = { tripType: tt, date: f.date.value, pax: Math.max(1, +f.pax.value || 1) };
        const fromId = $("#qq-from").dataset.id, toId = $("#qq-to").dataset.id;
        if (tt === "airport") { const ap = RW.lm(fromId) && RW.lm(fromId).kind === "airport" ? fromId : (RW.lm(toId) && RW.lm(toId).kind === "airport" ? toId : null); pre.direction = ap === toId && ap ? "departure" : "arrival"; if (ap) pre.airport = Object.keys(RW.cfg.airports).find(k => RW.cfg.airports[k] === ap) || (RW.lm(ap).code); pre.from = fromId || ""; pre.to = toId || ""; }
        else { pre.from = fromId || ""; pre.to = toId || ""; }
        pre.big = Math.round(pre.pax * 0.5); pre.small = Math.round(pre.pax * 0.5);
        RW.booking.prefill(pre, 2); location.hash = "book";
      });
    }
    /* split-flap board */
    const board = $("#board");
    if (board) {
      const flip = () => $$(".flap[data-flap]", board).forEach((el, n) => {
        const txt = el.dataset.flap || ""; el.setAttribute("aria-hidden", "true");
        el.innerHTML = [...txt].map(c => `<i class="${c === " " ? "sp" : ""}">${esc(c === " " ? " " : c)}</i>`).join("");
        if (matchMedia("(prefers-reduced-motion: reduce)").matches || RW.lang === "ar") return;
        const cells = $$("i", el), A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/";
        cells.forEach((c, i) => { if (c.classList.contains("sp")) return; const fin = c.textContent; let k = 0, max = 6 + ((i + n) % 7);
          const iv = setInterval(() => { c.textContent = ++k >= max ? fin : A[Math.floor(Math.random() * A.length)]; if (k >= max) clearInterval(iv); }, 45 + (n % 4) * 8); });
      });
      if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { flip(); io.disconnect(); } }, { threshold: .2 }); io.observe(board); } else flip();
      $$(".flap[data-flap]", board).forEach(el => el.innerHTML = [...(el.dataset.flap || "")].map(c => `<i class="${c === " " ? "sp" : ""}">${esc(c === " " ? " " : c)}</i>`).join(""));
      const clk = $("#dxbclock"); const tick = () => { if (!document.body.contains(clk)) return clearInterval(ci); clk.textContent = "DXB " + RW.time.hm(Date.now()); }; const ci = setInterval(tick, 15000); tick();
    }
    /* runway lights speed up with scroll */
    const strip = $(".strip");
    if (strip && !matchMedia("(prefers-reduced-motion: reduce)").matches) { let to; const on = () => { strip.style.setProperty("--spd", "1.1s"); clearTimeout(to); to = setTimeout(() => strip.style.setProperty("--spd", "3.2s"), 260); }; window.addEventListener("scroll", on, { passive: true }); }
  }

  /* ---------- fleet page ---------- */
  function fleetPage(id) {
    const v = RW.fleetById(id); if (!v) return home();
    const P = RW.pricing.cfg().rates[id], feats = Object.entries(v.features || {}).filter(([, on]) => on);
    const cls = v.class === "minivan" ? "minivan" : v.class;
    return `<section class="page-hero"><div class="wrap">
      <div class="crumbs"><a href="#fleet">${esc(t("nav.fleet"))}</a> / ${esc(RW.vName(v))}</div>
      <h1>${esc(RW.vName(v))}</h1><p class="muted">${esc(v.make)}</p></div></section>
    <section class="band" style="padding-top:28px"><div class="wrap two">
      <div><div class="gallery" tabindex="0" aria-label="${esc(t("gallery"))}">${v.photos.map((src, i) => { const k = RW.vPhotoKeys(v)[i]; return `<figure class="ph" data-src="${esc(src)}">${src ? `<img src="${esc(src)}" alt="${esc(RW.vName(v))} photo ${i + 1}">` : k ? RW.photo(k, { eager: i === 0, ratio: 0.625, widths: [560, 900, 1300], sizes: "(max-width:820px) 86vw, 520px" }) : RW.vehicleArt(cls, RW.vName(v))}<span class="ph-art">${RW.vehicleArt(cls, RW.vName(v))}</span><figcaption>${esc(src ? t("photoSlot") + " " + (i + 1) : t("photo.repShort"))}</figcaption></figure>`; }).join("")}</div><p class="tiny dim" style="margin-top:8px">${esc(t("photo.rep"))}</p></div>
      <div>
        <div class="specs"><div><b>${v.seats}</b><span>${esc(t("board.seats"))}</span></div><div><b>${v.bags}</b><span>${esc(t("bagsLarge"))}</span></div></div>
        <h3>${esc(t("board.best"))}</h3><div class="row" style="margin-bottom:18px">${(RW.lang === "ar" ? v.bestFor_ar : v.bestFor).map(b => `<span class="chip amber">${esc(b)}</span>`).join("")}</div>
        ${feats.length ? `<h3>${esc(t("features"))}</h3><div class="row">${feats.map(([k]) => `<span class="chip">${esc(t("feat." + k))}</span>`).join("")}</div>` : `<p class="tiny dim">${esc(t("featPending"))}</p>`}
        ${RW.claim("driversIncluded") ? `<p class="okbox" style="margin-top:16px">${esc(RW.claim("driversIncluded"))}</p>` : ""}
        ${P ? `<div class="card" style="margin-top:18px"><div class="row between"><span class="muted">${esc(t("from.airport"))}</span><b class="mono">${RW.money(P.airport)}</b></div><div class="row between" style="margin-top:8px"><span class="muted">${esc(t("from.full"))}</span><b class="mono">${RW.money(P.full)}</b></div><p class="tiny dim" style="margin:10px 0 0">${esc(t(P.sample ? "price.sampleNote" : "price.exVat"))}</p></div>` : ""}
        <div class="row" style="margin-top:18px"><button class="btn" data-bookv="${v.id}">${esc(t("bookThis"))}</button><a class="btn ghost" href="${RW.waLink(RW.company().whatsapp, t("wa.vehicle", { v: v.name }))}" rel="noopener">WhatsApp</a></div>
      </div></div></section>
    <section class="band alt"><div class="wrap"><h2>${esc(t("fleet.others"))}</h2><div class="vgrid">${RW.fleet.filter(x => x.id !== id).map(x => `<a class="vcard" href="#fleet-${x.id}"><span class="ph">${RW.vPhoto(x)}</span><b>${esc(RW.vName(x))}</b><span class="tiny muted">${x.seats} ${esc(t("board.seats"))} · ${x.bags} ${esc(t("board.bags"))}</span></a>`).join("")}</div></div></section>`;
  }
  /* ---------- service page ---------- */
  function servicePage(id) {
    const s = RW.cfg.services.find(x => x.id === id); if (!s) return home();
    const L = RW.L(s), tt = s.preset.tripType;
    const recs = { airport: ["kia-carnival", "hiace", "rosa", "bus53"], "city-tour": ["hiace", "sprinter", "rosa"], "abu-dhabi": ["viano", "sprinter", "bus35"], staff: ["sprinter", "coaster", "bus35"], labour: ["coaster", "bus35", "bus53"], school: ["coaster", "rosa", "bus35"], hotel: ["hyundai-h1", "hiace", "rosa"], events: ["viano", "sprinter", "bus53"], family: ["kia-carnival", "hyundai-h1", "hiace"] }[id] || [];
    return `<section class="page-hero"><div class="wrap">
      <div class="crumbs"><a href="#services">${esc(t("nav.services"))}</a> / ${esc(L.name)}</div>
      <div class="row" style="gap:16px;align-items:center">${RW.icon(s.icon)}<h1 style="margin:0">${esc(L.name)}</h1></div>
      <p class="lede muted" style="max-width:640px;margin-top:12px">${esc(L.blurb)}</p>
      <div class="row"><button class="btn" data-svc="${s.id}">${esc(tt === "contract" ? t("svc.request") : t("svc.book"))}</button>${tt === "contract" ? `<a class="btn ghost" href="#corporate">${esc(t("nav.corporate"))}</a>` : ""}</div>
    </div></section>
    <div class="wrap"><div class="svc-banner ph">${RW.photo(RW.svcPhotoKey(s.id), { eager: true, ratio: 0.36, widths: [800, 1280, 1800], sizes: "100vw", alt: "" })}</div></div>
    <section class="band"><div class="wrap two">
      <div><h2>${esc(t("svc.how"))}</h2><ul class="muted" style="display:grid;gap:10px;padding-inline-start:20px">${[1, 2, 3, 4].map(i => `<li>${esc(t("svcx." + tt + "." + i, {}))}</li>`).filter(x => !x.includes("svcx.")).join("")}</ul>
        <p class="warnbox">${esc(t("policy.tolls"))}</p></div>
      <div><h3>${esc(t("svc.vehicles"))}</h3><div class="vgrid">${recs.map(RW.fleetById).map(x => `<a class="vcard" href="#fleet-${x.id}"><span class="ph">${RW.vPhoto(x)}</span><b>${esc(RW.vName(x))}</b><span class="tiny muted">${x.seats} ${esc(t("board.seats"))}</span></a>`).join("")}</div></div>
    </div></section>`;
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-bookv]"); if (b) { const v = RW.fleetById(b.dataset.bookv); RW.booking.prefill({ vehicles: [v.id], vehicleMode: "manual", pax: Math.max(1, v.seats - 1), big: Math.min(v.bags, 2), small: 2 }, 1); location.hash = "book"; }
    const s = e.target.closest("[data-svc]"); if (s) { const sv = RW.cfg.services.find(x => x.id === s.dataset.svc); RW.booking.prefill(Object.assign({}, sv.preset, sv.id === "airport" ? { airport: "DXB", direction: "arrival" } : {}), 2); location.hash = "book"; }
  });

  /* ---------- before / after (respectful: describes gaps, does not mock) ---------- */
  function beforeAfter() {
    return `<section class="page-hero"><div class="wrap"><h1>${esc(t("ba.h"))}</h1><p class="muted" style="max-width:700px">${esc(t("ba.p"))}</p></div></section>
    <section class="band"><div class="wrap ba">
      <div class="card"><h2>${esc(t("ba.today"))}</h2><ol>${[1, 2, 3, 4, 5].map(i => `<li><span>${esc(t("ba.b" + i))}${i === 3 ? `<br><span class="wait">${esc(t("ba.wait"))}</span>` : ""}</span></li>`).join("")}</ol></div>
      <div class="card after"><h2>${esc(t("ba.with"))}</h2><ol>${[1, 2, 3, 4, 5].map(i => `<li><span>${esc(t("ba.a" + i))}</span></li>`).join("")}</ol><div class="row" style="margin-top:18px"><a class="btn" href="#book">${esc(t("ba.try"))}</a><button class="btn ghost" data-tour>${esc(t("tour.start"))}</button></div></div>
    </div>
    <div class="wrap" style="margin-top:28px"><h2>${esc(t("ba.gaps"))}</h2>
      <div class="grid2">${[1, 2, 3, 4, 5].map(i => `<div class="card"><b>${esc(t("ba.g" + i + "t"))}</b><p class="muted small" style="margin:8px 0 0">${esc(t("ba.g" + i))}</p></div>`).join("")}</div>
      <p class="tiny dim" style="margin-top:14px">${esc(t("ba.src"))}</p></div>
    <div class="wrap" style="margin-top:34px"><div class="cc-panel">${RW.builtBy("panel")}<p class="muted small" lang="en" dir="ltr">${esc(t("cc.panel"))}</p></div></div></section>`;
  }
  function creditsPage() {
    const used = [...new Set(["hero", ...Object.values(window.RW_IMAGE_MAP.services), ...Object.values(window.RW_IMAGE_MAP.vehicles).flat()])];
    return `<section class="page-hero"><div class="wrap"><h1>${esc(t("credits.h"))}</h1><p class="muted" style="max-width:700px">${esc(t("credits.p"))}</p></div></section>
    <section class="band"><div class="wrap"><div class="credit-grid">${used.map(k => `<figure class="ph">${RW.photo(k, { ratio: 0.62, widths: [320, 560], sizes: "280px" })}<figcaption class="small">${RW.credit(k)}</figcaption></figure>`).join("")}</div>
    <h2 style="margin-top:40px">${esc(t("credits.code"))}</h2><p class="muted small">qrcode-generator (MIT) · SheetJS Community Edition (Apache-2.0, loaded on demand) · Space Grotesk, Inter, JetBrains Mono, IBM Plex Sans Arabic (SIL OFL, Google Fonts)</p>
    <div style="margin-top:34px">${RW.builtBy("panel")}</div></div></section>`;
  }
})(window.RW);
