// functions/tracking.js · returns the latest vehicle position for a booking.
// Option A: your GPS/IVMS provider's API (most UAE fleet telematics providers offer a REST "last position by vehicle" endpoint).
// Option B: a simple driver web app that POSTs {bookingId, lat, lng, at} here every 15 seconds while a trip is active.
// Env: TRACKING_API_BASE, TRACKING_API_KEY
exports.handler = async (event) => {
  const { bookingId } = JSON.parse(event.body || "{}");
  // TODO: look up the assigned vehicle plate for bookingId, then:
  const r = await fetch(`${process.env.TRACKING_API_BASE}/vehicles/last-position?bookingId=${encodeURIComponent(bookingId)}`, { headers: { Authorization: `Bearer ${process.env.TRACKING_API_KEY}` } });
  if (!r.ok) return { statusCode: 502, body: "Tracking provider error" };
  const p = await r.json();
  return { statusCode: 200, body: JSON.stringify({ lat: p.lat, lng: p.lng, speed: p.speed, at: p.timestamp }) };
};
