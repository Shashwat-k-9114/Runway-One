// functions/email.js · confirmation and invoice emails through Resend (or swap for SMTP via nodemailer).
// Env: RESEND_API_KEY, MAIL_FROM (e.g. "Runway Bus Rental <bookings@runwaybusrental.com>" on a verified domain)
exports.handler = async (event) => {
  const { to, subject, body } = JSON.parse(event.body || "{}");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to || "")) return { statusCode: 400, body: "Bad email" };
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.MAIL_FROM, to: [to], subject: String(subject).slice(0, 200), text: String(body).slice(0, 20000) })
  });
  return { statusCode: r.ok ? 200 : 502, body: await r.text() };
};
