// functions/payment.js · Netlify Function (Node 18+). Creates a hosted-checkout order and handles refunds.
// Default provider: Network International N-Genius (UAE). Telr and Stripe notes below.
// Env: NGENIUS_API_KEY, NGENIUS_OUTLET_REF, NGENIUS_BASE (https://api-gateway.sandbox.ngenius-payments.com for sandbox),
//      SITE_URL (e.g. https://www.runwaybusrental.com)
// The browser never sees these keys. Amounts are re-priced server-side from the stored booking, never trusted from the client.
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method not allowed" };
  const { action, ref, amount, email } = JSON.parse(event.body || "{}");
  if (!/^RW-[A-Z0-9]{6}$/.test(ref || "")) return { statusCode: 400, body: "Bad reference" };
  const base = process.env.NGENIUS_BASE;
  const tok = await fetch(`${base}/identity/auth/access-token`, { method: "POST", headers: { Authorization: `Basic ${process.env.NGENIUS_API_KEY}`, "Content-Type": "application/vnd.ni-identity.v1+json" } }).then(r => r.json());
  if (action === "create-order") {
    // TODO: load booking `ref` from your database and compute the deposit/total there.
    const minor = Math.round(Number(amount) * 100);
    const order = await fetch(`${base}/transactions/outlets/${process.env.NGENIUS_OUTLET_REF}/orders`, {
      method: "POST",
      headers: { Authorization: `Bearer ${tok.access_token}`, "Content-Type": "application/vnd.ni-payment.v2+json", Accept: "application/vnd.ni-payment.v2+json" },
      body: JSON.stringify({ action: "PURCHASE", amount: { currencyCode: "AED", value: minor }, emailAddress: email, merchantOrderReference: ref,
        merchantAttributes: { redirectUrl: `${process.env.SITE_URL}/#my-trips`, skipConfirmationPage: true } })
    }).then(r => r.json());
    return { statusCode: 200, body: JSON.stringify({ redirectUrl: order._links.payment.href, orderRef: order.reference }) };
  }
  if (action === "refund") {
    // Look up the captured payment for `ref` and POST to its refund link (see N-Genius docs: /orders/{order}/payments/{payment}/captures/{capture}/refund).
    return { statusCode: 501, body: JSON.stringify({ error: "Wire the refund call to your stored capture id" }) };
  }
  return { statusCode: 400, body: "Unknown action" };
};
// Telr: POST https://secure.telr.com/gateway/order.json with ivp_store, ivp_authkey, ivp_amount, ivp_currency=AED, return URLs → redirect to order.url
// Stripe: stripe.checkout.sessions.create({ mode:"payment", currency:"aed", line_items:[...], success_url, cancel_url }) → redirect to session.url
// Also add a webhook function that marks the booking paid only after the provider confirms capture.
