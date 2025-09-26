# Track Your Bus – Real-Time Public Transport Tracking for Punjab

A low-bandwidth-first web app prototype to provide real-time location, ETA, and route info for buses (and extensible to trains/airways) in Punjab, India.

## Goals
- Accurate, real-time tracking (GPS integration-ready)
- ETA and route details
- Optimized for low bandwidth (small payloads, caching, text-only mode)
- Simple, sequential UI: Login → Select Mode → Tracking

## Project Structure
- `index.html` – Login with mock OTP and Demo mode
- `selection.html` – Choose Bus / Train / Airways
- `tracking.html` – Enter trip details, live status, route, ETA, fare
- `assets/css/styles.css` – Compact, low-contrast dark theme CSS
- `assets/js/app.js` – Page logic, state, polling, UI updates
- `assets/js/mockApi.js` – Simulated GPS stream and ETA
- `service-worker.js` – Static asset caching for low-data usage
- `manifest.json` – PWA metadata

## Run Locally
Open `index.html` directly, or use a static file server (recommended for service worker):

- Python: `python -m http.server 8000`
- Node: `npx http-server -p 8000`

Then open http://localhost:8000/index.html

## Low Bandwidth Optimizations
- Text-only mode toggle hides map UI entirely
- Adjustable polling cadence (5s in low-data mode)
- Service worker caches static assets for repeat visits
- Minimal CSS/JS, no images, no external fonts

## Replacing Mock Data with Real GPS
Implement a simple backend that devices (driver phones, onboard GPS) can push into, and the web app can poll/WebSocket from.

### Suggested Backend (Node/Express)
- `POST /api/telemetry` – Authenticated device posts `{ serviceId, lat, lon, speed, ts }`
- `GET /api/telemetry/:serviceId/latest` – Returns latest record
- `GET /api/route?from=...&to=...` – Returns route geometry or list of stops

Store telemetry in a timeseries DB (e.g., Postgres + Timescale, or Redis streams). For tier-2 deployments, a simple Postgres or even SQLite can work initially.

### Security
- Use device secrets per bus to post telemetry (no public write keys)
- Rate-limit public read endpoints
- Avoid exposing personal data; only service IDs

### Integrating Frontend
Replace calls to `MockAPI` in `assets/js/app.js` with real fetch/WebSocket:
```js
// Example polling
const res = await fetch(`/api/telemetry/${serviceId}/latest`);
const data = await res.json();
```

For maps, prefer lightweight libraries (MapLibre GL JS is heavier). For ultra-low bandwidth, keep the simplified map or a stop-by-stop textual list.

## Future Enhancements
- OTP integration via SMS/email provider (e.g., AWS SNS, Twilio, SendGrid)
- WebSocket live channels per service
- Real fare tables per operator
- Multilingual UI (Punjabi, Hindi, English)
- Accessibility audits (ARIA, contrast, keyboard nav)

## Attribution / Inspiration
- Urban Mobility India Report 2024 – inefficiencies in tier-2 city transport and digital access gaps
