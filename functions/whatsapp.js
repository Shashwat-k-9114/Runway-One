// functions/whatsapp.js · WhatsApp Cloud API template sender (Meta). Netlify Function.
// Env: WA_TOKEN (permanent system-user token), WA_PHONE_ID (the business phone number id)
// Templates must be approved in WhatsApp Manager first: booking_confirmation, driver_assigned, reminder_1h, trip_completed, runway_new_booking.
const TEMPLATES = {
  booking_confirmation: b => [b.id, b.summary, b.total],
  driver_assigned: b => [b.id, b.driverName, b.driverPhone, b.plate],
  reminder_1h: b => [b.id, b.pickup],
  trip_completed: b => [b.id],
  runway_new_booking: b => [b.id, b.summary, b.customer, b.total]
};
exports.handler = async (event) => {
  const { to, template, bookingId } = JSON.parse(event.body || "{}");
  if (!TEMPLATES[template]) return { statusCode: 400, body: "Unknown template" };
  // TODO: load booking `bookingId` from the database and build the variables server-side.
  const b = { id: bookingId };
  const params = TEMPLATES[template](b).map(text => ({ type: "text", text: String(text ?? "") }));
  const r = await fetch(`https://graph.facebook.com/v20.0/${process.env.WA_PHONE_ID}/messages`, {
    method: "POST", headers: { Authorization: `Bearer ${process.env.WA_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", to: String(to).replace(/\D/g, ""), type: "template",
      template: { name: template, language: { code: "en" }, components: [{ type: "body", parameters: params }] } })
  });
  return { statusCode: r.ok ? 200 : 502, body: await r.text() };
};
// Schedule reminder_1h with a scheduled function (Netlify: export const config = { schedule: "*/5 * * * *" }) that finds bookings starting in 55–65 minutes.
