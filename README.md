# Runway One

A booking and operations product for **Runway Bus Rental** (Dubai), prepared by **Convo & Connect**.

Public site (English and Arabic, full RTL) → 7-step booking with instant pricing → simulated card payment → boarding pass with a real QR code → the booking appears in the operations dashboard → assign a vehicle and a driver (with double-booking checks) → live trip map → the customer changes or cancels from My trips.

Contact: Shashwat Kashyap, Founder & Proprietor, Convo & Connect · connect@convoandconnect.com · +91 98183 83499

---

## Run it

**Zero setup:** open `index.html` in any modern browser. Everything works in local mode: sample data loads on first visit, and bookings you make appear in the dashboard.

To rebuild after editing anything in `src/` or `styles/`:

```bash
python3 build.py        # writes index.html (one self-contained file) + my-trips.html, track.html, corporate.html, ops/index.html
python3 -m http.server  # optional: serve on http://localhost:8000
```

| Area | URL |
|---|---|
| Public site | `index.html` |
| Booking flow | `index.html#book` |
| My trips | `my-trips.html` (or `#my-trips`) |
| Live trip view | `track.html` (or `#track`) |
| Corporate portal | `corporate.html` (or `#corporate`) |
| Operations dashboard | `ops/index.html` (or `#ops`) · preview password **runway-preview** |
| Before / After pitch view | `#before-after` |
| 90-second guided tour | **Tour** button, bottom-left |

Test cards in simulated checkout: `4242 4242 4242 4242` succeeds, `4000 0000 0000 0002` is declined. Any future expiry, any CVV.

## Project layout

```
index.template.html      page shell, SEO, JSON-LD (LocalBusiness + Service), Open Graph
build.py                 inlines everything into index.html
src/config.js            company facts, public claims with confirmed flags, adapter modes, services, extras, 60 UAE landmarks, policies
src/pricing.config.json  every rate (sample until Runway confirms)
src/fleet.json           9 vehicle types, photo slots, "best for" tags, feature flags (37-seater slot noted)
src/i18n/en.json, ar.json
src/store/               local.js (default), supabase.js (same interface), domain.js (seed data, booking rules, conflict detection)
src/adapters/            payments, messaging (WhatsApp), maps, email, tracking, assistant (LLM slot)
src/pricing/engine.js    quote, vehicle recommendation and split, time windows, cancellation fee
src/ui/                  helpers, i18n, modal, QR, SVG map
src/pages/               site, booking, customer (My trips + tracking), corporate, ops, assist (chat + tour)
styles/app.css
supabase/schema.sql      tables, overlap constraints, row-level security
functions/               payment (N-Genius/Telr/Stripe), whatsapp, email, maps, tracking, assistant
```

## How Runway edits prices and claims

Sign in to Ops as **Owner** → **Settings**:

- **Rates:** every vehicle's airport, transfer, hourly, half day, full day, extra hour, per-km, inter-emirate and monthly rate. Untick **Sample** on each vehicle once confirmed. The "Sample prices for preview" ribbon disappears when no rate is a sample.
- **Extras, VAT, night window and supplement, minimum hours, Salik estimate, peak dates.**
- **Booking and cancellation:** minimum notice, price-hold minutes, deposit %, cancellation tiers.
- **Public claims:** only switched-on claims render. The site ships with two on (24/7 service, drivers included); everything else from Clutch and the website (13+ years, 200+ vehicles, 30k+ tours, RTA/DOT approval, GPS/IVMS, 25-minute replacement, 600+ daily movements, 2022+ models, 7–84 seats) is off until Runway confirms it.
- **Testimonials:** four names from the current site are listed. Paste each exact text and switch on once Runway approves. Empty text never renders.
- **Company details:** phone, WhatsApp, email, address, **TRN** (appears on every VAT invoice).

In local mode, settings are stored on that device. With Supabase they are shared across the team. The same values live in `src/config.js` and `src/pricing.config.json` as defaults.

## What is simulated today, and what it takes to go live

| Part | Today | To make it live |
|---|---|---|
| **Data** | `localStorage` in the browser, seeded with 40 bookings (last 60 and next 14 days), 9 vehicles, 12 drivers, 6 corporate accounts, 12 enquiries. All people and companies are fictional and labelled sample. | Create a Supabase project, run `supabase/schema.sql`, add staff to `profiles` with roles, set `adapters.store = "supabase"`, `supabaseUrl`, `supabaseAnonKey` (anon key only), and add the supabase-js script tag (see `src/store/supabase.js`). ~1 day. |
| **Ops login** | Preview login with a shared password, clearly labelled. | Supabase Auth (email magic link or password) with `profiles.role`. Replace `RW.ops.login` with `supabase.auth.signInWithOtp`. |
| **Payments** | Hosted-checkout-style screen, Luhn validation, success/decline. | Merchant account with **Network International (N-Genius)**, **Telr** or **Stripe** (all serve UAE merchants). Put keys in Netlify/Vercel env vars, deploy `functions/payment.js`, add a webhook that marks bookings paid, set `adapters.payments = "live"`. 2–10 working days for merchant onboarding. |
| **WhatsApp** | Every message goes to Ops → Messages with a ready `wa.me` link. The confirmation screen also offers "Send to Runway on WhatsApp" with the full booking, so the team sees new bookings immediately. | Meta Business verification, WhatsApp Business Platform number, approve 5 templates (`booking_confirmation`, `driver_assigned`, `reminder_1h`, `trip_completed`, `runway_new_booking`), deploy `functions/whatsapp.js` with `WA_TOKEN` and `WA_PHONE_ID`. 3–10 days for approvals. |
| **Email** | Logged in Ops → Messages. | Resend account + verified domain (`MAIL_FROM`), deploy `functions/email.js`. ~1 hour after DNS. |
| **Maps** | 60 UAE landmarks; distance = straight line × 1.3 road factor; dark vector map drawn in SVG. | Google Places Autocomplete (browser key restricted to the domain) and Distance Matrix via `functions/maps.js`; optional MapLibre GL basemap. ~1 day. |
| **Tracking** | Vehicle animates along the planned route. | Runway's GPS/IVMS provider API, or a small driver web app posting positions, via `functions/tracking.js`. Depends on provider. |
| **Assistant** | Rule-based, uses the same pricing engine, hands off to booking or WhatsApp. | Optional: `adapters.assistant = "llm"` and deploy `functions/assistant.js` with `ANTHROPIC_API_KEY`. It answers only from config and FAQ and never invents prices. |

Security: no secret key is in front-end code. Live adapters call serverless functions; all rendered text is escaped; inputs are validated in the browser and must be re-validated in the functions (amounts are re-priced server-side, never trusted from the client).

## Go-live checklist

- [ ] Confirm every rate in Settings → Rates and untick **Sample** (ribbon disappears)
- [ ] Confirm the cancellation policy and untick its sample flag
- [ ] Confirm public claims one by one; paste and approve testimonials
- [ ] Confirm the address (website says "Behind Al Awer"; Clutch says "Morocco Cluster G05, Shop #12") and the contact title (Operations Manager vs General Manager)
- [ ] Add the **TRN** for VAT invoices
- [ ] Add real vehicle photos: set `photos` in `src/fleet.json` (three per vehicle) and confirm features (A/C, USB, Wi-Fi)
- [ ] Add the full fleet with plates (one sample unit per type ships today), and real drivers with licence expiry dates
- [ ] Connect the payment gateway (N-Genius, Telr or Stripe) and its webhook
- [ ] Register WhatsApp Business templates and connect the Cloud API
- [ ] Connect email (Resend) on the company domain
- [ ] Move data to Supabase; create staff accounts and roles
- [ ] Have a native Arabic copywriter review `src/i18n/ar.json`
- [ ] Point the domain (runwaybusrental.com), add `assets/og-image.png` and `assets/apple-touch-icon.png`, submit the sitemap
- [ ] Run Lighthouse on mobile and fix anything under 90

## Notes on choices

- **One file, no build tooling required.** Vanilla JS modules kept as separate source files and inlined by `build.py`, so the product opens from a double-click and also deploys to any static host. Vite can bundle the same `src/` folder if preferred.
- **Libraries.** To keep it fast on mid-range Android phones and runnable offline, motion is CSS plus a little JS (no GSAP/Lenis), dates use native pickers (accessible, mobile-native; no Flatpickr), charts and the map are hand-drawn SVG (no Chart.js/MapLibre tiles), and the QR encoder (qrcode-generator, MIT) is bundled. SheetJS loads on demand only when someone uploads an Excel manifest. All user text is escaped before rendering, which removes the need for DOMPurify.
- **Local store** uses `localStorage` behind the same interface as Supabase; switch to IndexedDB if local data grows beyond a few MB.
- **Operations dashboard is in English** (internal tool); the public site, booking flow, My trips, tracking, corporate portal and assistant are in English and Arabic.
- **Photos.** Vehicles show drawn silhouettes in `data-src` photo slots until Runway's own photos are added, so no other company's branding can appear.

## Production build (Vercel)

```
python3 build.py --dist https://<your-domain>
```

Writes `dist/`: hashed `assets/app.*.js` and `app.*.css` (cached for a year), icons, a 1200×630 share image, `robots.txt`, `sitemap.xml`, `site.webmanifest`, a `404.html`, and `vercel.json` with clean URLs (`/book`, `/fleet`, `/ops`, `/my-trips`…), a strict Content-Security-Policy, HSTS and other security headers.

Deploy: import the repository in Vercel with **Root Directory = `dist`**, Framework = Other, no build command. Or run `vercel deploy dist --prod`.

Photography is representative stock from Unsplash (hotlinked from images.unsplash.com as Unsplash recommends; credits at `/credits`). Replace with Runway's own photos by filling `photos` in `src/fleet.json`, which takes priority over the stock images.

Built by Convo & Connect · convoandconnect.com
