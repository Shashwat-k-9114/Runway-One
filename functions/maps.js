// functions/maps.js · distance and duration for quotes (Google Distance Matrix; Mapbox/OpenRouteService work the same way).
// Env: GOOGLE_MAPS_KEY (restricted to Distance Matrix + Places). Places Autocomplete can use a browser key restricted by HTTP referrer.
exports.handler = async (event) => {
  const { origin, destination } = JSON.parse(event.body || "{}"); // "lat,lng" strings or place ids ("place_id:...")
  const u = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(origin)}&destinations=${encodeURIComponent(destination)}&departure_time=now&key=${process.env.GOOGLE_MAPS_KEY}`;
  const d = await fetch(u).then(r => r.json());
  const el = d.rows?.[0]?.elements?.[0];
  if (!el || el.status !== "OK") return { statusCode: 502, body: "No route" };
  return { statusCode: 200, body: JSON.stringify({ km: Math.round(el.distance.value / 1000), mins: Math.round((el.duration_in_traffic || el.duration).value / 60) }) };
};
