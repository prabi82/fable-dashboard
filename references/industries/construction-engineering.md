# Dashboard Pack — Construction & Engineering

**Slug:** `construction-engineering`
**Use for:** Contractor project management, site progress tracking, consultant portals

## Users and jobs

- **Project director:** portfolio health, budget vs actual, critical path risks
- **Site engineer:** daily logs, inspections, material requests
- **Client/consultant portal:** progress reports, RFIs, approvals pending

Primary daily task (default): today's site activities and blockers.

## KPIs that matter

| KPI | Format | Example |
|-----|--------|---------|
| Projects active | count + value | 7 projects · OMR 4.2M |
| Overall progress | percent per project | Tower B: 62% |
| Budget variance | percent +/- | -3.1% (over) |
| Open RFIs | count + age | 14 (5 >7 days) |
| Safety days | integer streak | 218 days LTI-free |
| Pending approvals | count | 6 submittals |

## Modules (nav vocabulary)

Projects · Daily logs · RFIs & Submittals · Drawings · Materials · Manpower · Safety · Reports

Use site language: BOQ, variation order, snag list, method statement, HSE.

## Widget ideas

- Project progress bars with milestone markers (fits heroWidget=1)
- S-curve: planned vs actual progress
- RFI/submittal aging queue
- Site headcount + equipment status board

## Fake data rules

Project names: infrastructure-plausible (Muscat Expressway Package 3, Al Mouj Tower B).
Drawing numbers: `STR-DWG-2104-R2`. RFI refs: `RFI-0087`. Progress percentages
consistent with dates. Manpower counts by trade (steel fixers 24, masons 18).

## Aesthetic notes

Technical: hairline grid texture works, monospace for drawing/RFI numbers, safety
orange strictly semantic (warnings). Radius sharp or subtle. Dark mode plausible for
site-office contexts but light is default.

## Trust cues

ISO 9001/45001 badges, HSE stats prominence, consultant approval-chain visibility.
