# Web Application Firewall (WAF) & Anomaly Rules

This document outlines the business and security justifications for the multi-dimensional adaptive rate limiters and behavioral anomaly protection rules deployed in CalorIA's edge layers.

## Layered Rate-Limiting Protections

### L1: Network IP-Level Rate Limiting
- **Rule**: `60 requests per minute` per unique IP address.
- **Business Justification**: Prevents traditional brute-force layer 7 DDoS attacks, crawler scrapers, and malicious script scanning. This limits bandwidth consumption and ensures site availability.

### L2: Auth UID-Level Rate Limiting
- **Rule**: `30 requests per minute` per authenticated Firebase User ID (UID).
- **Business Justification**: Prevents malicious users from spinning up multiple cloud proxy IPs to crawl our backend under a single account. Prevents account-sharing abuses and mitigates high variable costs from unauthorized API usage.

### L3: Fingerprint-Level Rate Limiting
- **Rule**: `40 requests per minute` per client hardware fingerprint (User-Agent + Accept-Language + IP Subnet /24).
- **Business Justification**: Blocks advanced, distributed IP-rotating scraping bots that change proxy IPs but share client headers and operate from the same server subnets.

### L4: AI Route Cost-Based Limiting
- **Rule**: Max cost of `100 points per minute` per UID.
- **Route Costs**:
  - `Food Analysis (analyze, scan-label, parse-delivery)`: **10 pts**
  - `Coach Voice / SSE Streams`: **15 pts**
  - `Standard Coach Chats / Questions`: **3 pts**
- **Business Justification**: Protects CalorIA against ruinous API billing surges. Under standard usage, an active user never exceeds 100 points. A malicious attacker abusing the Gemini model is immediately throttled when point limits are reached, capping individual abuse exposure to below **$0.30/user/day**.

---

## Behavioral Anomaly Safeguards

### 1. Burst Food Analysis Anomaly
- **Trigger**: More than `20 food analyses within 5 minutes` by a single user.
- **Mitigation**: Blocks request and triggers an explicit **CAPTCHA Turnstile challenge**.
- **Business Justification**: Blocks automation scripts scanning random grocery barcode databases or food pictures, saving immense AI token resources.

### 2. Impossible Travel (Geolocation Hijacking)
- **Trigger**: Change in user's geolocation country code (`cf-ipcountry`) in `less than 30 minutes`.
- **Mitigation**: Returns `HTTP 401 Unauthorized`, invalidating the current session and forcing re-authentication.
- **Business Justification**: Shields user accounts from session hijacking, token theft, and coordinated international account-selling networks.

### 3. Repeated Image Hash (Duplication Abuse)
- **Trigger**: Exact same image uploaded or analyzed more than `10 times within 1 hour`.
- **Mitigation**: Enforces a **Shadow-Ban** which injects an artificial `2-second latency delay` per request, while returning cached lookup results.
- **Business Justification**: Attacking scripts trying to overload the model with loop replays are neutralized through response throttling, minimizing execution load on upstream OCR and Gemini engines.
