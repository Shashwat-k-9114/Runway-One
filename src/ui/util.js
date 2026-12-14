/* ui/util.js · shared helpers, Dubai time, i18n, modal, toast */
window.RW = window.RW || {};
(function (RW) {
  const C = window.RW_CONFIG;
  RW.cfg = C;
  RW.fleet = window.RW_FLEET.vehicles;
  RW.fleetById = id => RW.fleet.find(v => v.id === id);
  RW.$ = (s, r = document) => r.querySelector(s);
  RW.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* escape every value that joins an HTML string */
  RW.esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Dubai time (UTC+4, no DST) ---------- */
  const OFF = 4 * 3600e3;
  const pad = n => String(n).padStart(2, "0");
  RW.time = {
    toMs(date, time) { if (!date) return NaN; const [y, m, d] = date.split("-").map(Number); const [h, mi] = (time || "00:00").split(":").map(Number); return Date.UTC(y, m - 1, d, h, mi) - OFF; },
    parts(ms) { const d = new Date(ms + OFF); return { date: `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`, time: `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`, dow: d.getUTCDay(), h: d.getUTCHours(), mi: d.getUTCMinutes() }; },
    now() { return Date.now(); },
    today() { return RW.time.parts(Date.now()).date; },
    addDays(date, n) { return RW.time.parts(RW.time.toMs(date, "12:00") + n * 864e5).date; },
    fmtDate(date) { if (!date) return ""; const ms = RW.time.toMs(date, "12:00"); return new Date(ms).toLocaleDateString(RW.lang === "ar" ? "ar-AE-u-nu-latn" : "en-GB", { timeZone: "Asia/Dubai", weekday: "short", day: "numeric", month: "short", year: "numeric" }); },
    fmtShort(ms) { return new Date(ms).toLocaleString(RW.lang === "ar" ? "ar-AE-u-nu-latn" : "en-GB", { timeZone: "Asia/Dubai", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hour12: false }); },
    hm(ms) { return RW.time.parts(ms).time; },
    rel(ms) { const m = Math.round((ms - Date.now()) / 6e4); if (Math.abs(m) < 60) return (m >= 0 ? "in " : "") + Math.abs(m) + " min" + (m < 0 ? " ago" : ""); const h = Math.round(m / 60); if (Math.abs(h) < 48) return (h >= 0 ? "in " : "") + Math.abs(h) + " h" + (h < 0 ? " ago" : ""); const d = Math.round(h / 24); return (d >= 0 ? "in " : "") + Math.abs(d) + " days" + (d < 0 ? " ago" : ""); }
  };

  RW.money = (n, opts = {}) => {
    const v = Math.round((n || 0) * 100) / 100;
    const s = v.toLocaleString("en-US", { minimumFractionDigits: opts.dec ? 2 : 0, maximumFractionDigits: opts.dec ? 2 : 0 });
    return (RW.lang === "ar" ? "د.إ " : "AED ") + s;
  };

  RW.ref = () => { const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let s = ""; const r = crypto.getRandomValues(new Uint8Array(6)); r.forEach(x => s += a[x % a.length]); return "RW-" + s; };
  RW.uid = p => (p || "id") + "-" + Math.random().toString(36).slice(2, 9);

  /* ---------- i18n ---------- */
  RW.lang = (() => { try { return localStorage.getItem("rw1.lang") || "en"; } catch (e) { return "en"; } })();
  RW.t = (k, vars) => {
    const d = window.RW_I18N[RW.lang] || {}, e = window.RW_I18N.en;
    let s = d[k] != null ? d[k] : (e[k] != null ? e[k] : k);
    if (vars) s = s.replace(/\{(\w+)\}/g, (_, n) => vars[n] != null ? vars[n] : "");
    return s;
  };
  RW.L = obj => obj ? (RW.lang === "ar" && obj.ar != null ? obj.ar : obj.en) : ""; // {en,ar}
  RW.setLang = lang => {
    RW.lang = lang; try { localStorage.setItem("rw1.lang", lang); } catch (e) {}
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    RW.router && RW.router.render();
  };
  RW.vName = v => RW.lang === "ar" ? v.name_ar : v.name;
  RW.lmName = l => l ? (RW.lang === "ar" ? l.name_ar : l.name) : "";

  /* ---------- landmarks ---------- */
  RW.landmarks = C.landmarks.map(a => ({ id: a[0], code: a[1], name: a[2], name_ar: a[3], lat: a[4], lng: a[5], emirate: a[6], kind: a[7] || "place" }));
  RW.lm = id => RW.landmarks.find(l => l.id === id);

  /* ---------- validation ---------- */
  RW.valid = {
    phone(p) { const s = String(p || "").replace(/[\s\-()]/g, ""); if (/^(?:\+971|00971|0)5[024568]\d{7}$/.test(s)) return true; return /^\+\d{8,15}$/.test(s); },
    normPhone(p) { let s = String(p || "").replace(/[\s\-()]/g, ""); if (/^05\d{8}$/.test(s)) s = "+971" + s.slice(1); if (/^00/.test(s)) s = "+" + s.slice(2); return s; },
    email(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(e || "").trim()); },
    flight(f) { return /^[A-Z0-9]{2,3}\s?\d{1,4}[A-Z]?$/i.test(String(f || "").trim()); }
  };

  /* ---------- toast ---------- */
  RW.toast = (msg, kind) => {
    let host = RW.$("#toasts"); if (!host) return;
    const el = document.createElement("div"); el.className = "toast " + (kind || ""); el.setAttribute("role", "status"); el.textContent = msg;
    host.appendChild(el); setTimeout(() => el.classList.add("out"), 3600); setTimeout(() => el.remove(), 4000);
  };

  /* ---------- modal (built in page; alert/confirm are blocked in the viewer) ---------- */
  RW.modal = {
    open(html, opts = {}) {
      const root = RW.$("#modal-root");
      root.innerHTML = `<div class="modal-back" data-close></div><div class="modal ${opts.cls || ""}" role="dialog" aria-modal="true" aria-label="${RW.esc(opts.label || "Dialog")}"><button class="modal-x" data-close aria-label="${RW.esc(RW.t("close"))}">×</button>${html}</div>`;
      root.hidden = false; document.body.classList.add("modal-open");
      root.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => RW.modal.close(opts.onClose)));
      RW.modal._prev = document.activeElement;
      const f = root.querySelector("input,button:not(.modal-x),select,textarea,[tabindex]"); (f || root.querySelector(".modal")).focus && setTimeout(() => (f || root.querySelector(".modal-x")).focus(), 30);
      return root.querySelector(".modal");
    },
    close(cb) { const root = RW.$("#modal-root"); root.hidden = true; root.innerHTML = ""; document.body.classList.remove("modal-open"); RW.modal._prev && RW.modal._prev.focus && RW.modal._prev.focus(); cb && cb(); },
    confirm(title, body, okLabel) {
      return new Promise(res => {
        const m = RW.modal.open(`<h2>${RW.esc(title)}</h2><p>${body}</p><div class="row end"><button class="btn ghost" data-no>${RW.esc(RW.t("cancel"))}</button><button class="btn" data-yes>${RW.esc(okLabel || RW.t("confirm"))}</button></div>`, { onClose: () => res(false) });
        m.querySelector("[data-no]").onclick = () => { RW.modal.close(); res(false); };
        m.querySelector("[data-yes]").onclick = () => { RW.modal.close(); res(true); };
      });
    }
  };
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !RW.$("#modal-root").hidden) RW.modal.close(); });

  /* ---------- downloads & clipboard (both may be refused inside a sandboxed viewer) ---------- */
  RW.download = (name, text, type) => {
    try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type || "text/plain" })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); } catch (e) {}
  };
  RW.copy = async (text, okMsg) => {
    try { await navigator.clipboard.writeText(text); RW.toast(okMsg || RW.t("copied"), "ok"); }
    catch (e) { RW.modal.open(`<h2>${RW.esc(RW.t("copyManually"))}</h2><textarea class="copybox" readonly rows="10">${RW.esc(text)}</textarea>`); }
  };
  RW.print = () => { try { window.print(); } catch (e) {} setTimeout(() => RW.toast(RW.t("printHint")), 400); };

  /* ---------- QR (qrcode-generator, MIT, bundled) ---------- */
  RW.qrSvg = (text, size = 132) => {
    try { const q = qrcode(0, "M"); q.addData(text); q.make(); const n = q.getModuleCount(); const c = size / (n + 8); let p = "";
      for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) p += `M${((k + 4) * c).toFixed(2)},${((r + 4) * c).toFixed(2)}h${c.toFixed(2)}v${c.toFixed(2)}h-${c.toFixed(2)}z`;
      return `<svg class="qr" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="QR code for ${RW.esc(text)}"><rect width="100%" height="100%" fill="#fff"/><path d="${p}" fill="#0B1426"/></svg>`;
    } catch (e) { return `<div class="qr-fallback">${RW.esc(text)}</div>`; }
  };

  /* ---------- icons (inline SVG) ---------- */
  const I = {
    plane: '<path d="M2 16l20-6-20-6 3 6-3 6zm3-6h8"/>',
    skyline: '<path d="M2 21h20M4 21V11h3v10M9 21V4l1-2 1 2v17M13 21V9h3v12M18 21v-7h3v7"/>',
    dome: '<path d="M3 21h18M5 21v-6a7 7 0 0114 0v6M12 8V4M9 21v-4h6v4"/>',
    badge: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 17h8"/>',
    helmet: '<path d="M3 17h18M5 17a7 7 0 0114 0M12 6v4M9 7.5l1 3M15 7.5l-1 3"/>',
    book: '<path d="M4 4h7a2 2 0 012 2v14a2 2 0 00-2-2H4zM20 4h-5a2 2 0 00-2 2v14a2 2 0 012-2h5z"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
    spark: '<path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/>',
    family: '<circle cx="7" cy="6" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="12" cy="11" r="2"/><path d="M3 21v-6a4 4 0 018 0M13 21v-6a4 4 0 018 0M10 21v-3a2 2 0 014 0v3"/>',
    phone: '<path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"/>',
    chat: '<path d="M4 20l1.5-4A8 8 0 1112 20H4z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M12 22s7-7 7-12a7 7 0 00-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    seat: '<path d="M7 3v10h10M7 13l-2 8M17 13v8M7 17h10"/>',
    bag: '<rect x="5" y="7" width="14" height="13" rx="2"/><path d="M9 7V4h6v3M9 11v5M15 11v5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="M4 12l5 5L20 6"/>',
    route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8 17c6 0 2-10 8-10"/>',
    bus: '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>'
  };
  RW.icon = (n, cls) => `<svg class="ic ${cls || ""}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${I[n] || I.bus}</svg>`;

  /* vehicle silhouettes used as photo-slot placeholders until Runway's photos are added */
  RW.vehicleArt = (cls, label) => {
    const shapes = {
      van: '<path d="M30 118h220v-38l-34-38H62L30 86z"/><path d="M70 50h52v34H62zM132 50h50v34h-50zM192 50h18l22 34h-40z" class="glass"/>',
      minivan: '<path d="M24 118h236V52a14 14 0 00-14-14H60L24 76z"/><path d="M62 48h44v30H50zM116 48h40v30h-40zM166 48h40v30h-40zM216 48h30v30h-30z" class="glass"/>',
      minibus: '<path d="M18 118h248V46a12 12 0 00-12-12H52L18 70z"/><path d="M54 44h36v30H42zM98 44h34v30H98zM140 44h34v30h-34zM182 44h34v30h-34zM224 44h30v30h-30z" class="glass"/>',
      bus: '<path d="M12 118h258V36a10 10 0 00-10-10H30a18 18 0 00-18 18z"/><path d="M24 36h28v38H24zM60 36h34v30H60zM102 36h34v30h-34zM144 36h34v30h-34zM186 36h34v30h-34zM228 36h32v30h-32z" class="glass"/>',
      coach: '<path d="M8 118h266V30a12 12 0 00-12-12H34A26 26 0 008 44z"/><path d="M20 30h30v46H20zM58 28h34v32H58zM100 28h34v32h-34zM142 28h34v32h-34zM184 28h34v32h-34zM226 28h36v32h-36z" class="glass"/>'
    };
    return `<svg class="vart" viewBox="0 0 284 150" role="img" aria-label="${RW.esc(label || "Vehicle illustration")}"><g class="body">${shapes[cls] || shapes.bus}</g><circle cx="70" cy="120" r="15" class="wheel"/><circle cx="214" cy="120" r="15" class="wheel"/><path d="M0 138h284" class="road"/></svg>`;
  };

  RW.bus = { _h: {}, on(e, f) { (this._h[e] = this._h[e] || []).push(f); }, emit(e, d) { (this._h[e] || []).forEach(f => { try { f(d); } catch (x) { console.error(x); } }); } };
})(window.RW);
