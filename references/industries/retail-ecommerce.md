# Dashboard Pack — Retail & E-commerce

**Slug:** `retail-ecommerce`
**Use for:** Store back-office, e-commerce admin, inventory systems, POS reporting

## Users and jobs

- **Owner/manager:** sales, margins, stock health across channels
- **Store staff:** orders to fulfill, stock lookups, returns
- **Buyer:** reorder queue, supplier performance

Primary daily task (default): today's orders and fulfillment queue.

## KPIs that matter

| KPI | Format | Example |
|-----|--------|---------|
| Sales today | currency + trend | OMR 2,140, +18% |
| Orders to fulfill | count + SLA | 26 (4 late) |
| Conversion rate | percent | 2.8% |
| Stock alerts | count | 13 low, 4 out |
| Average order value | currency | OMR 34.60 |
| Returns rate | percent | 3.1% |

## Modules (nav vocabulary)

Orders · Products · Inventory · Customers · Promotions · Suppliers · Channels · Reports

Use retail language: SKU, variant, restock, fulfillment, RTO.

## Widget ideas

- Sales chart with channel split (fits heroWidget=1)
- Fulfillment queue with SLA countdown badges (fits heroWidget=3)
- Low-stock reorder list with supplier lead times
- Top products mini-table with sparklines

## Fake data rules

SKUs: `TSH-BLK-M-204`. Order numbers: `#10482`. Product names plausible to the client's
actual category (from brand research). Customer identity: first name + initial.
Prices consistent with the client's market position.

## Aesthetic notes

Product thumbnails allowed in order/product tables (graded consistently). Energetic
brand accent acceptable. Compact density for ops screens, comfortable for overview.

## Trust cues

Payment-gateway status, stock-sync freshness timestamp, channel-connection health.
