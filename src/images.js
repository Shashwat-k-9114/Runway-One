/* images.js · photography served from the Unsplash CDN (hotlinked, as Unsplash recommends), resized per device.
   Every photo is representative until Runway's own photos are added: replace `src` with /assets/photos/... files.
   Photos chosen to show no other transport company's branding. Credits render on /#credits. */
window.RW_IMAGES = {
  hero:        { src: "flagged/photo-1559717201-fbb671ff56b7", alt: "Downtown Dubai at night with the Burj Khalifa and lit highways", by: "ZQ Lee", u: "zqlee", id: "DcyL0IoCY0A" },
  night:       { src: "photo-1693946954012-4bbc26cfb6a4", alt: "A Dubai highway at night", id: "T1ugdMvuVqM" },
  city:        { src: "photo-1665150923099-614270a2dc9c", alt: "Dubai interchanges at night, seen from above", id: "DZri7hfGwho" },
  marina:      { src: "photo-1590264539175-39df72442833", alt: "Dubai Marina at night", id: "O1ulT7On0WQ" },
  dhow:        { src: "photo-1778008452928-8da3c5b9b9cd", alt: "A dhow on the water past lit towers at night", id: "MhnUXgtsiD0" },
  mosque:      { src: "photo-1512632578888-169bbbc64f33", alt: "Sheikh Zayed Grand Mosque reflected at dusk", by: "David Rodrigo", u: "david__r", id: "kZ1zThg6G40" },
  airport:     { src: "photo-1663271784319-ecc97ce8d4aa", alt: "Travellers silhouetted at a terminal window", id: "jhX-rAPVmn0" },
  vanAirport:  { src: "photo-1787028331201-75a0abb8ab0e", alt: "A white high-roof van at an airport drop-off", by: "Yazid N", u: "mzynasx", id: "XDw-MK_Kp6Q" },
  carnival:    { src: "photo-1672216197924-89b8d14a47b1", alt: "A white Kia Carnival", by: "NAM CZ", u: "czon00", id: "Vol9i-VaUV0" },
  carnival2:   { src: "photo-1653022779664-3a9d0616548c", alt: "A Kia Carnival parked by the sea", by: "Hyundai Motor Group", u: "hyundaimotorgroup", id: "owV1KjM6e7s" },
  h1:          { src: "photo-1746985094087-e703bf52c71b", alt: "A grey people carrier on the move", id: "CuTNGnapPEk" },
  seats:       { src: "photo-1570125909994-e06d01047c28", alt: "Rows of leather coach seats", by: "Jonathan Borba", u: "jonathanborba", id: "LnggkK8864c" },
  cabin:       { src: "photo-1656501029164-d1fefd9689f9", alt: "Inside a coach cabin", id: "75yQg9Bi5pQ" },
  sprinter:    { src: "photo-1688619102725-f2fd886313e6", alt: "A white high-roof van", by: "Negley Stockman", u: "negley", id: "XEbePyOAEb0" },
  coaster:     { src: "photo-1534011056808-50c1c6082fe7", alt: "A white Toyota Coaster minibus", id: "T-WRLSsiZYE" },
  minibus:     { src: "photo-1794878528602-2f39bff91ead", alt: "A white minibus by the roadside", id: "--MfJmHC1zI" },
  minibus2:    { src: "photo-1669886845445-c2350d2431f5", alt: "A minibus on an open waterfront road", id: "cyLCf_8mnKE" },
  bus:         { src: "photo-1544620347-c4fd4a3d5957", alt: "A coach with its lights on at dusk", by: "Juan Encalada", u: "juanencalada", id: "6mcVaoGNz1w" },
  coachNight:  { src: "photo-1730127143554-4342739f2732", alt: "A white coach at night", id: "xRzi3T__vck" },
  coachRoad:   { src: "photo-1786545638379-2c556a8ab23b", alt: "A white coach on a curving road", id: "lLZG4pU86xw" },
  coachAerial: { src: "photo-1786545638116-1e78f52d1783", alt: "A coach on an open road", id: "dMT_UBYVe2k" },
  labour:      { src: "photo-1694521787162-5373b598945c", alt: "A construction crew on site, seen from above", id: "DWp5nUqTn6E" },
  office:      { src: "photo-1629904869392-ae2a682d4d01", alt: "A team at work in a sunlit office", id: "AQTA5E6mCNU" },
  hotel:       { src: "photo-1567214871203-640282b6bdd3", alt: "A hotel entrance at night", id: "klJRk6S4_oQ" },
  wedding:     { src: "photo-1758810409971-a5e93f7a4f98", alt: "Wedding guests celebrating outdoors", id: "bxxAiW6xuss" },
  family:      { src: "photo-1792257830916-4650ac029055", alt: "Travellers walking with luggage and a stroller", id: "IFqvtCO49u0" }
};
/* which photos stand in for each vehicle and service until Runway's own photos replace them */
window.RW_IMAGE_MAP = {
  vehicles: {
    "kia-carnival": ["carnival", "carnival2", "seats"], "hyundai-h1": ["h1", "vanAirport", "seats"], "viano": ["h1", "carnival2", "seats"],
    "hiace": ["vanAirport", "sprinter", "cabin"], "sprinter": ["sprinter", "vanAirport", "cabin"], "coaster": ["coaster", "minibus", "seats"],
    "rosa": ["minibus", "minibus2", "seats"], "bus35": ["coachRoad", "bus", "cabin"], "bus53": ["coachNight", "coachAerial", "seats"]
  },
  services: { airport: "vanAirport", "city-tour": "city", "abu-dhabi": "mosque", staff: "office", labour: "labour", school: "cabin", hotel: "hotel", events: "wedding", family: "family" }
};
(function (RW) {
  const I = window.RW_IMAGES, M = window.RW_IMAGE_MAP;
  const url = (k, w, h) => { const p = I[k]; return p ? `https://images.unsplash.com/${p.src}?auto=format&fit=crop&crop=entropy&q=66&w=${w}${h ? "&h=" + h : ""}` : ""; };
  RW.imgUrl = url;
  /* <img> with a responsive srcset; ratio is height/width of the crop */
  RW.photo = (k, o = {}) => {
    const p = I[k]; if (!p) return "";
    const r = o.ratio || 0.625, ws = o.widths || [480, 800, 1200, 1600], w0 = ws[1] || ws[0];
    const set = ws.map(w => `${url(k, w, Math.round(w * r))} ${w}w`).join(", ");
    return `<img src="${url(k, w0, Math.round(w0 * r))}" srcset="${set}" sizes="${o.sizes || "(max-width:700px) 100vw, 50vw"}" alt="${RW.esc(o.alt || p.alt)}" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" width="${w0}" height="${Math.round(w0 * r)}"${o.cls ? ` class="${o.cls}"` : ""}>`;
  };
  RW.vPhotoKeys = v => (M.vehicles[v.id] || []);
  /* card image for a vehicle: Runway's own photo when set, otherwise a representative photo, otherwise the silhouette */
  RW.vPhoto = (v, o = {}) => {
    const own = (v.photos || []).find(Boolean); const k = RW.vPhotoKeys(v)[0];
    if (own) return `<img src="${RW.esc(own)}" alt="${RW.esc(RW.vName(v))}" loading="lazy" decoding="async"${o.cls ? ` class="${o.cls}"` : ""}>`;
    if (k) return RW.photo(k, Object.assign({ ratio: 0.62, widths: [320, 560, 900], sizes: o.sizes || "(max-width:700px) 90vw, 300px", alt: RW.vName(v) }, o));
    return RW.vehicleArt(v.class === "minivan" ? "minivan" : v.class, RW.vName(v));
  };
  RW.svcPhotoKey = id => M.services[id];
  RW.credit = k => { const p = I[k]; if (!p) return ""; const link = `https://unsplash.com/photos/${p.id}?utm_source=runway_one&utm_medium=referral`;
    return p.by ? `<a href="https://unsplash.com/@${p.u}?utm_source=runway_one&utm_medium=referral" rel="noopener">${RW.esc(p.by)}</a> on <a href="${link}" rel="noopener">Unsplash</a>` : `<a href="${link}" rel="noopener">Photo on Unsplash</a>`; };
  /* if a photo cannot load (offline, blocked), fall back quietly to the illustrated placeholder */
  document.addEventListener("error", e => { const im = e.target; if (im && im.tagName === "IMG" && im.src.includes("images.unsplash.com") && !im.dataset.failed) { im.dataset.failed = "1"; const f = im.closest(".ph"); f ? f.classList.add("ph-off") : (im.style.display = "none"); } }, true);
})(window.RW);
