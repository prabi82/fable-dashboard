# Fake Data Guide

Realistic sample data is what separates a believable product from a mockup.
"John Doe" and "Item 1" are banned. Data must look like it came from the client's
actual operation.

## Global rules

1. **Names match locale.** Gulf client → Omani/Gulf + expat mix (Fatma Al Balushi,
   Salim Al Harthy, Priya Nair, James Okafor). Never all-Western names for a Muscat
   business.
2. **IDs follow a consistent format** per entity, defined once and reused:
   `RSV-2418`, `ENG-2026-0142`, `MSCU 482913-7`. Render IDs in `--font-mono`.
3. **Numbers are internally consistent.** If "Sales today OMR 2,140" and the order
   table shows 26 orders, the average should plausibly match (~OMR 82).
4. **Dates cluster realistically.** Most activity recent; timestamps in working hours;
   deadlines distributed, not all "today".
5. **Currency matches the client's market** (OMR for Oman, with correct 3-decimal
   convention: OMR 18.400 — or 2 decimals if brand's site does that).
6. **Statuses are distributed** — mostly good, some warning, one or two critical.
   A dashboard where everything is green looks fake; all-red looks broken.
7. **Quantities per view:** tables 6–12 rows, feeds 5–8 events, lists 4–7 items.
   Enough to show the pattern, not filler.

## Person identity by sensitivity

| Context | Format | Example |
|---------|--------|---------|
| Staff/agents | Full name | Aisha Al Riyami |
| Customers (B2B) | Company name | Al Batinah Trading LLC |
| Customers (B2C) | First name + initial | Noor A. |
| Patients | First name + initial ONLY | Fatma A. |
| Students | First name + initial | Ahmed S. |

## Per-industry formats (quick reference)

| Industry | Entity ID | Sample entities |
|----------|-----------|-----------------|
| hospitality-dining | `RSV-{4d}` | Majlis Hall, table 12, Shuwa platter |
| logistics-shipping | `MSCU {6d}-{1d}`, `B/L MAEU-{yy}-{6d}` | MSC Aurelia, port OMSLL |
| audit-finance-legal | `ENG-{yyyy}-{4d}` | VAT return, Gulf Minerals SAOG |
| construction-engineering | `WO-{4d}`, `RFI-{4d}` | Tower B, steel fixers |
| healthcare-clinics | `MRN-{5d}` | consultation, Dr. Anwar |
| real-estate | `MH-T2-{4d}` | Marsa Heights, 2BR, viewing |
| education | `STU-{yy}-{4d}` | G8-B, term 2, assessment |
| retail-ecommerce | `#1{4d}`, SKU `XXX-XXX-X-{3d}` | fulfillment, restock |
| tech-saas | `sk_live_••••{4h}` | workspace, webhook, seat |
| manufacturing-industrial | `LOT-{yy}-{5d}`, `LINE-{1d}-XXX-{2d}` | changeover, shift B |
| tourism-culture | `BKG-{yy}-{5d}` | Wadi Shab 4x4, 8 pax |
| personal-services | appointment time + staff | 45-min deep tissue, Layla |

## Time formatting

- Relative for feeds: "4 min ago", "yesterday 14:20"
- Absolute for records: "12 Mar 2026" or locale format
- Tabular numerals everywhere; 24h clock for ops tools

## Chart data shape

- Time series: 12–30 points with believable noise + one visible trend or event
- Never perfectly linear or perfectly random
- Include one anomaly worth noticing (a dip, a spike) — dashboards exist to show these

## Empty-state seeding

At least ONE region of the dashboard should demonstrate the empty state naturally
("No lab results pending") rather than hiding it — it proves the state design exists.
