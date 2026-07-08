# Dashboard Pack — Logistics & Shipping

**Slug:** `logistics-shipping`
**Use for:** Freight forwarder ops, shipping agency portals, customs clearance tracking

## Users and jobs

- **Operations manager:** shipment pipeline, exceptions, vessel schedules
- **Customer service:** shipment status lookups, document requests
- **Client portal user:** track my cargo, download documents, request quotes

Primary daily task (default): exception board — shipments needing action today.

## KPIs that matter

| KPI | Format | Example |
|-----|--------|---------|
| Active shipments | count by mode | 47 sea · 12 air · 8 road |
| On-time delivery | percent + trend | 94.2%, +1.1pt |
| TEU this month | integer | 312 TEU |
| Pending customs | count + urgency | 6 (2 overdue) |
| Demurrage risk | currency exposure | OMR 3,400 at risk |
| Quote conversion | percent | 31% |

## Modules (nav vocabulary)

Shipments · Bookings · Vessels & Schedules · Customs · Documents · Quotes · Clients · Reports

Use trade language: B/L, AWB, ETA/ETD, POL/POD, HS code, manifest.

## Widget ideas

- Shipment status board grouped by milestone (fits heroWidget=5 or 2)
- Vessel arrivals this week (ETA list with port codes: OMSLL, AEJEA)
- Exception queue: held at customs, missing docs, demurrage countdown
- Route map placeholder with active corridors

## Fake data rules

Container numbers: `MSCU 482913-7` format. B/L: `MAEU-2024-118842`. Vessels: real-sounding
names (MSC Aurelia, Salalah Express). Ports as UN/LOCODEs with names. Dates within a
realistic 2–6 week window. Weights in kg/tons, values in client currency.

## Aesthetic notes

Institutional light theme typical; monospace shines for container/B-L numbers.
Signal accent (orange/teal) for exceptions only — never decorate with it.
Dense tables are expected: density=compact fits naturally.

## Trust cues

Customs status badges, document verified checkmarks, ISO/FIATA membership in footer.
