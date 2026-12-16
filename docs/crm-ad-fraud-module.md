# CRM module « Surveillance Google Ads » (anti-fraude clics)

Prompt / spec for whoever builds the extranet CRM (extranet.safecourtage.fr).
The website side is done: it already sends every paid visit and every lead with the data below.

```text
You are working on the Safe Courtage CRM (extranet.safecourtage.fr). Build a "Surveillance Google Ads"
module that detects invalid / fraudulent ad clicks, protects the ad budget, and lets us exclude bad IPs
in Google Ads. The comparator website (comparateur.safecourtage.fr) already sends the data below.
Respect the GDPR: IP addresses are kept 30 days maximum, then deleted or anonymised (keep only aggregates).

## 1. New endpoint: ad visit reports

POST https://extranet.safecourtage.fr/api/ad-visits
- Same auth as /api/leads: header `Authorization: Bearer <CRM_API_KEY>`, 401 if wrong.
- Answer 2xx fast (< 2 s); never block. Body ≤ 8 KB, validate it, 422 if invalid.
- UPSERT on `visitId`: one visit sends a `start` report on arrival, then `update` reports
  (each time the page is hidden/left, and when a quote is sent). Keep the latest counters,
  never decrease them.

Payload (exact shape):
{
  "visitId": "V-MXQLHGJU-945B",
  "kind": "start",                       // or "update"
  "source": "safecourtage-web",
  "receivedAt": "2026-12-16T20:30:12.000Z",
  "channel": "google-ads",               // google-ads | paid-other | organic-search | referral | direct
  "attribution": { "gclid": "…", "gbraid": "…", "wbraid": "…", "utmSource": "google", "utmMedium": "cpc",
                   "utmCampaign": "mutuelle-senior", "utmTerm": "…", "landingPage": "/lp/mutuelle-sante?gclid=…",
                   "referrer": "https://www.google.com", "firstSeenAt": "…" },
  "page": "/lp/mutuelle-sante/devis",
  "startedAt": "2026-12-16T20:30:01.000Z",
  "activeMs": 10323,                     // time the page was really visible
  "clicks": 1, "keyPresses": 0,          // counts only, never the content typed
  "maxScrollPercent": 64,
  "events": ["quote_start", "quote_step_complete", "quote_offers_view", "generate_lead"],
  "leadReference": "SC-MXQLINAN-E8DE",   // present once a quote was sent → join with the lead
  "signals": { "webdriver": false, "screen": "390x844", "language": "fr-FR", "timezone": "Europe/Paris" },
  "ip": "203.0.113.50",                  // personal data, 30 days max
  "userAgent": "Mozilla/5.0 …",
  "device": "mobile",                    // mobile | tablet | desktop | bot
  "suspicion": ["bounce-no-interaction"] // bot-user-agent | automated-browser | bounce-no-interaction | no-click-id
}

## 2. Leads now carry security data

POST /api/leads (existing) now also contains:
"security": { "ip": "…", "userAgent": "…", "visitId": "V-…" | null,
              "riskSignals": ["repeat-ip", "fast-submit", "no-journey", "bot-user-agent"] }
and "journey": { "entry": "lp-mutuelle-sante" | "site", "startedAt", "stepsCompleted": [...],
                 "offersViewedAt", "backClicks", "secondsToLead" }
- Join lead ↔ visit with `security.visitId` (and `leadReference` on the visit).
- Show a "⚠ Suspect" badge on a lead with any riskSignal; advisors confirm or dismiss it.
- The website already refuses more than 5 quote requests per IP in 10 minutes and 15 per 24 h.

## 3. Detection rules (configurable thresholds, start with these)

| Rule | Window | Action |
|---|---|---|
| ≥ 3 ad visits from the same IP | 10 min | Alert |
| ≥ 5 ad visits from the same IP | 24 h | "To verify" |
| ≥ 10 visits from the same IP with no interaction (clicks = 0 and activeMs < 3 s) | 7 days | Deep analysis |
| Visit with suspicion bot-user-agent or automated-browser | — | Mark invalid |
| ≥ 2 leads flagged fast-submit / bot from the same IP | 24 h | Form protection alert |
| Same gclid reported by several IPs | — | Alert |
| Confirmed fraudulent IP (human decision) | — | Add to Google Ads exclusion list |

An IP can be shared by real customers (offices, mobile carriers, public Wi-Fi):
never exclude automatically; an advisor confirms first. Never flag our own office IPs
(France and Tunisia), keep them in an "internal IPs" list and ignore them.

## 4. Screens

- Dashboard per day / campaign: ad visits, visits with interaction, leads, cost per lead
  (cost from the Google Ads API), % suspicious visits, top suspicious IPs.
- IP page: all visits and leads of that IP, rule hits, buttons "Exclure dans Google Ads",
  "Marquer comme interne", "Faux positif".
- Export of suspicious clicks (gclid, date, IP, reason) for a Google Ads invalid-click
  investigation request.

## 5. Google Ads API (customer 361-430-8648)

Credentials (developer token, OAuth client, refresh token, login customer id if MCC) in env vars.
- IP exclusion: when an advisor confirms an IP, add it as a campaign criterion
  (CampaignCriterionService, negative IpBlock criterion) on the active campaigns.
  Google allows up to 500 excluded IPs per campaign: show the count, remove the oldest when full.
- Budget watch every 10 minutes (GoogleAdsService search on metrics.cost_micros, clicks,
  segments.date = TODAY) compared with ad visits and leads received:
  | Situation | Action |
  |---|---|
  | ≥ 20 € spent in 10 min | Alert (email + CRM notification) |
  | ≥ 50 € spent today with 0 lead | "To verify" alert |
  | ≥ 80 € spent today with 0 lead | Pause the campaign (CampaignService, status PAUSED) + alert |
  | ≥ 15 Google clicks with 0 ad visit received on the site | Pause + diagnostic (tracking may be broken) |
  Every automatic pause is logged with its reason and can be undone with one click.
  Google Ads data arrives with a delay (up to a few hours): pauses are never exact to the cent.
- Offline conversions (already specified in the lead module): upload signed contracts with the gclid.

## 6. Retention

- Ad visits: delete IP and userAgent after 30 days (keep anonymised counters).
- Keep gclid 90 days (Google's import window).

## 7. Done means

- Posting a `start` then an `update` with the same visitId gives one visit with the update's counters.
- 3 visits from one IP in 10 minutes raise exactly one alert.
- A confirmed IP appears in the campaign's IP exclusions in Google Ads.
- With test data "80 € spent, 0 lead", the campaign is paused and the pause is logged.
- IPs older than 30 days are gone.
```
