# Dashboard Pack — Manufacturing & Industrial

**Slug:** `manufacturing-industrial`
**Use for:** Production dashboards, plant management, OEM order tracking, maintenance systems

## Users and jobs

- **Plant manager:** OEE, production vs plan, downtime causes
- **Shift supervisor:** line status, current orders, manning
- **Maintenance lead:** work orders, preventive schedule, spares
- **Customer portal:** order status, delivery schedule, QC certificates

Primary daily task (default): line status board and today's production plan.

## KPIs that matter

| KPI | Format | Example |
|-----|--------|---------|
| OEE | percent + components | 78% (A 92 · P 88 · Q 96) |
| Production today | units vs plan | 4,120 / 4,500 |
| Downtime today | minutes by cause | 47 min (changeover 28) |
| Open work orders | count + overdue | 23 (3 overdue) |
| Scrap rate | percent | 1.4% |
| On-time dispatch | percent | 96% |

## Modules (nav vocabulary)

Production · Lines & Machines · Orders · Quality · Maintenance · Inventory · Dispatch · Reports

Use plant language: work order, changeover, batch, lot number, downtime code, PM schedule.

## Widget ideas

- Live line status tiles: running/idle/down with reason codes (fits heroWidget=5)
- Production vs plan gauge or progress per line
- Downtime Pareto mini-chart
- Maintenance calendar strip

## Fake data rules

Machine IDs: `LINE-3-EXT-02`. Batch/lot: `LOT-26-08842`. Work orders: `WO-4471`.
Shift labels: A/B/C with times. Units and rates consistent with an actual product type
inferred from client research.

## Aesthetic notes

Status legibility beats beauty: large status tiles, unambiguous semantic colors,
compact tables. Dark mode legitimate for control-room contexts. Monospace for codes.
Sharp radius fits.

## Trust cues

ISO 9001 marks, QC cert download links, calibration due dates, safety-incident counter.
