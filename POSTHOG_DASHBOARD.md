# 📊 PostHog Cloud Series A Metrics & Dashboard Configuration

This document outlines the zero-cost Series A dashboard structure and precise HogQL (PostHog's SQL dialect) queries to monitor the **CalorIA North Star Metric** and vital onboarding/retention funnels.

---

## ⭐️ 1. North Star Metrics Dashboard

### Metric 1: Monthly Active Users (MAU) & Weekly Active Users (WAU)
- **Visualization**: Time Series Area/Line Chart.
- **HogQL Query**:
```sql
SELECT
    toStartOfDay(timestamp) AS day,
    count(DISTINCT distinct_id) AS active_users
FROM events
WHERE timestamp >= now() - INTERVAL 30 DAY
GROUP BY day
ORDER BY day ASC
```

### Metric 2: Average Meals Logged per DAU
- **Aesthetic**: Key Performance Indicator (KPI) Single Value with trend indicator.
- **HogQL Query**:
```sql
SELECT
    countIf(event = 'meal_logged') / count(DISTINCT distinct_id) AS meals_per_dau
FROM events
WHERE timestamp >= now() - INTERVAL 1 DAY
```

---

## 📈 2. Retention Cohorts (D1, D7, D30)

PostHog Cohort and Retention queries calculated over a rolling 30-day window based on sign-up day (`user_signed_up` event or onboarding completion).

### D1 Retention Query (HogQL)
```sql
WITH signup_users AS (
    SELECT DISTINCT distinct_id, toStartOfDay(timestamp) AS signup_day
    FROM events
    WHERE event = 'onboarding_completed' AND timestamp >= now() - INTERVAL 30 DAY
),
returning_users AS (
    SELECT DISTINCT distinct_id, toStartOfDay(timestamp) AS return_day
    FROM events
    WHERE event = 'meal_logged' AND timestamp >= now() - INTERVAL 30 DAY
)
SELECT
    s.signup_day AS cohort_date,
    count(DISTINCT s.distinct_id) AS cohort_size,
    count(DISTINCT r.distinct_id) AS returned_d1,
    (count(DISTINCT r.distinct_id) * 100.0) / count(DISTINCT s.distinct_id) AS retention_rate_d1
FROM signup_users s
LEFT JOIN returning_users r 
    ON s.distinct_id = r.distinct_id 
   AND r.return_day = s.signup_day + INTERVAL 1 DAY
GROUP BY cohort_date
ORDER BY cohort_date DESC
```

### D7 & D30 Cohort Trend
For cohort visualization, configure PostHog's native **Retention Lifecycle** module:
1. **First event**: `onboarding_completed` (Cohort Birth)
2. **Returning event**: `meal_logged` or `voice_coach_session_completed`
3. **Periodicity**: Weekly / Monthly
4. **Visual**: Cohort Retention Matrix (classic heat map gradient).

---

## 🛒 3. Conversions & Funnels

Monitoring the core activation funnel: **Onboarding ➔ First Scan ➔ Premium Paywall View ➔ Paywall Subscription (Plus/Pro)**.

### Funnel Performance Query (HogQL)
```sql
SELECT
    step,
    count(DISTINCT distinct_id) AS unique_users,
    (count(DISTINCT distinct_id) * 100.0) / max(count(DISTINCT distinct_id)) OVER () AS conversion_percentage
FROM (
    SELECT distinct_id, 1 AS step FROM events WHERE event = 'onboarding_completed'
    UNION ALL
    SELECT distinct_id, 2 AS step FROM events WHERE event = 'scan_completed'
    UNION ALL
    SELECT distinct_id, 3 AS step FROM events WHERE event = 'paywall_viewed'
    UNION ALL
    SELECT distinct_id, 4 AS step FROM events WHERE event = 'paywall_converted'
)
GROUP BY step
ORDER BY step ASC
```

---

## 🛠 4. Uptime Kuma Configuration (Self-Host Free)

To monitor system resilience and verify `/healthz` uptime:
1. **Monitor Type**: `HTTP(s)`
2. **Friendly Name**: `CalorIA Production API`
3. **URL**: `https://caloria.ai/healthz` (Internal container health endpoint mapped through Cloud Run)
4. **Heartbeat Interval**: `60 seconds`
5. **Retries**: `3`
6. **Alert Notification**: webhook integrations mapped to Telegram or Discord Channel.
