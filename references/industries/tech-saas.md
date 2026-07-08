# Dashboard Pack — Tech & SaaS

**Slug:** `tech-saas`
**Use for:** SaaS product admin, developer tools, internal platforms, analytics consoles

## Users and jobs

- **Founder/admin:** MRR, churn, activation funnel
- **Support/success:** account health, ticket queue
- **Developer/ops:** API usage, error rates, system status

Primary daily task (default): depends on product — pick from jobs above and justify.

## KPIs that matter

| KPI | Format | Example |
|-----|--------|---------|
| MRR | currency + trend | $18,420, +4.2% |
| Active users (DAU/WAU) | count + ratio | 1,284 DAU (0.41 DAU/WAU) |
| Churn | percent | 2.3% monthly |
| API requests | count/rate | 4.1M/day, p95 142ms |
| Error rate | percent + budget | 0.04% (budget 0.1%) |
| Trials converting | percent | 18% |

## Modules (nav vocabulary)

Overview · Customers · Usage · Billing · API & Keys · Logs · Team · Settings

Use product language: workspace, seat, plan, webhook, rate limit.

## Widget ideas

- Time-series of the core product metric (fits heroWidget=1)
- Account-health list with churn-risk scores
- Live API status board with latency sparklines (fits heroWidget=5)
- Activation funnel steps

## Fake data rules

Company names: startup-plausible (Northbeam Labs, Kite Analytics). Emails:
`ops@northbeam.io`. API keys masked: `sk_live_••••4f2a`. Timestamps in ISO or
relative ("4 min ago"). Realistic latency/error distributions.

## Aesthetic notes

This is where dark mode and command-palette shells are most at home — but only when
the roll or the client brand supports it. Monospace prominent for IDs/keys/logs.
Never the purple-gradient AI cliché; accent comes from the client's brand.

## Trust cues

System status indicator, SOC2/GDPR badges where claimed, audit-log visibility.
