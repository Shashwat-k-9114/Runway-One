// functions/assistant.js · optional LLM mode for the site assistant (config.adapters.assistant = "llm").
// Env: ANTHROPIC_API_KEY. Uses Claude via the Anthropic Messages API. The model answers ONLY from the
// company config, FAQ and a quote tool backed by the same pricing engine; it must never invent prices.
const config = require("../src/pricing.config.json");
const SYSTEM = `You are the website assistant for Runway Bus Rental, Dubai. Answer only from the facts and FAQ provided.
Every rental includes a driver. Tolls (Salik), parking and extra mileage are estimates confirmed before the trip.
Payment: card (deposit or full), cash or card to the driver, bank transfer, invoice for corporate contracts.
Areas: Dubai and all emirates including Abu Dhabi, Sharjah and Ajman.
Never state a price unless it comes from the get_quote tool, and say prices are samples while rates are marked sample.
If unsure, offer to hand over to a person on WhatsApp +971 58 839 9887. Reply in the user's language (English or Arabic), briefly.`;
exports.handler = async (event) => {
  const { history = [], lang = "en" } = JSON.parse(event.body || "{}");
  const messages = history.slice(-12).map(m => ({ role: m.who === "me" ? "user" : "assistant", content: String(m.text).slice(0, 2000) }));
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5", max_tokens: 400, system: SYSTEM + `\nRate card (AED, excl. VAT): ${JSON.stringify(config.rates)}`, messages })
  }).then(x => x.json());
  // Production: expose a get_quote tool (tools: [...]) that runs src/pricing/engine.js server-side and return its result.
  const text = (r.content || []).filter(c => c.type === "text").map(c => c.text).join("\n") || "Let me connect you with the team on WhatsApp.";
  return { statusCode: 200, body: JSON.stringify({ text }) };
};
