/* ui/map.js · dark vector map of the UAE coast drawn in SVG (no tile server needed).
   Live mode can swap this for MapLibre GL with a dark basemap; the tracking adapter feeds both. */
(function (RW) {
  const LAND = [[54.0,24.15],[54.25,24.32],[54.35,24.47],[54.42,24.52],[54.55,24.56],[54.62,24.62],[54.75,24.75],[54.95,24.93],[55.03,25.01],[55.10,25.07],[55.13,25.10],[55.18,25.14],[55.24,25.19],[55.28,25.24],[55.31,25.27],[55.36,25.33],[55.40,25.37],[55.45,25.42],[55.52,25.50],[55.60,25.57],[55.75,25.65],[55.88,25.74],[55.96,25.82],[56.05,25.95],[56.10,26.05],[56.45,26.05],[56.45,23.9],[54.0,23.9]];
  const PALM = [[55.115,25.098],[55.12,25.125],[55.14,25.135],[55.155,25.12],[55.14,25.1]];
  const K = Math.cos(24.9 * Math.PI / 180);
  RW.mapSvg = function (o) {
    const W = o.w || 800, Hh = o.h || 520;
    const pts = (o.points || []).concat((o.markers || []).map(m => [m.lat, m.lng]));
    let la0 = Math.min(...pts.map(p => p[0])), la1 = Math.max(...pts.map(p => p[0])), lo0 = Math.min(...pts.map(p => p[1])), lo1 = Math.max(...pts.map(p => p[1]));
    if (!pts.length) { la0 = 24.9; la1 = 25.4; lo0 = 55.0; lo1 = 55.6; }
    const minSpan = o.minSpan || 0.14;
    let cla = (la0 + la1) / 2, clo = (lo0 + lo1) / 2, sla = Math.max(la1 - la0, minSpan) * 1.35, slo = Math.max(lo1 - lo0, minSpan) * 1.35;
    if (slo * K / sla > W / Hh) sla = slo * K * Hh / W; else slo = sla * W / Hh / K;
    const x = lng => (lng - (clo - slo / 2)) / slo * W, y = lat => ((cla + sla / 2) - lat) / sla * Hh;
    const poly = a => a.map(p => `${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join(" ");
    const path = a => a.map((p, i) => (i ? "L" : "M") + x(p[1]).toFixed(1) + "," + y(p[0]).toFixed(1)).join("");
    let g = "";
    for (let i = 1; i < 8; i++) g += `<path class="map-grid" d="M${W * i / 8},0V${Hh}M0,${Hh * i / 8}H${W}"/>`;
    const inView = RW.landmarks.filter(l => l.lat > cla - sla / 2 && l.lat < cla + sla / 2 && l.lng > clo - slo / 2 && l.lng < clo + slo / 2);
    const lmk = inView.map(l => `<circle class="map-lm" cx="${x(l.lng).toFixed(1)}" cy="${y(l.lat).toFixed(1)}" r="2.6"/>${inView.length < 26 ? `<text class="map-lm-t" x="${(x(l.lng) + 6).toFixed(1)}" y="${(y(l.lat) + 3).toFixed(1)}">${RW.esc(RW.lmName(l))}</text>` : ""}`).join("");
    let route = "", done = "", veh = "";
    if (o.points && o.points.length > 1) {
      route = `<path class="map-route" d="${path(o.points)}"/>`;
      if (o.progressIdx != null) {
        done = `<path class="map-done" d="${path(o.points.slice(0, o.progressIdx + 1))}"/>`;
        const p = o.points[o.progressIdx]; veh = `<g transform="translate(${x(p[1]).toFixed(1)},${y(p[0]).toFixed(1)})"><circle class="map-pulse" r="14" stroke-width="2"/><circle class="map-veh" r="7"/></g>`;
      }
    }
    const mk = (o.markers || []).map(m => `<circle class="map-end" cx="${x(m.lng).toFixed(1)}" cy="${y(m.lat).toFixed(1)}" r="8"/><text class="map-lbl" x="${(x(m.lng) + 12).toFixed(1)}" y="${(y(m.lat) - 10).toFixed(1)}">${RW.esc(m.label)}</text>`).join("");
    return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${RW.esc(o.label || "Map")}"><rect class="map-sea" width="${W}" height="${Hh}"/>${g}<polygon class="map-land" points="${poly(LAND)}"/><polygon class="map-land" points="${poly(PALM)}"/>${lmk}${route}${done}${mk}${veh}</svg>`;
  };
})(window.RW);
