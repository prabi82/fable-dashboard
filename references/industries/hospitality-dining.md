# Dashboard Pack — Hospitality & Dining

**Slug:** `hospitality-dining`
**Use for:** Restaurant admin, banquet/hall booking systems, catering ops, hotel F&B

## Users and jobs

- **Admin/owner:** revenue overview, occupancy, staff costs
- **Floor manager:** tonight's reservations, table status, hall bookings
- **Kitchen lead:** ticket queue, prep lists, stock alerts

Primary daily task (default): today's reservations and covers per service.

## KPIs that matter

| KPI | Format | Example |
|-----|--------|---------|
| Covers today | integer + trend | 142 covers, +12% vs last Tue |
| Occupancy per service | percent | Lunch 68% · Dinner 91% |
| Hall bookings this month | count + value | 9 events · OMR 14,200 |
| Average check | currency | OMR 18.40 |
| No-show rate | percent | 4.2% |
| Top dishes tonight | ranked list | Shuwa, Majboos, Umm Ali |

## Modules (nav vocabulary)

Reservations · Halls & Events · Menu · Kitchen tickets · Staff roster · Reviews · Reports

Never: "Items", "Products", "Users" — use Guests, Dishes, Bookings.

## Widget ideas

- Live table/hall status board (fits heroWidget=5)
- Tonight's reservations timeline with party sizes
- Service-period occupancy bars (lunch/dinner split)
- Event pipeline: inquiry → confirmed → deposit paid

## Fake data rules

Guest names: regionally plausible (Omani/Gulf + expat mix). Booking refs: `RSV-2418`.
Halls by real-sounding names (Majlis Hall, Garden Terrace). Times in service windows
(12:00–15:00, 18:30–23:00). Currency: match client locale (OMR, AED, SAR).

## Aesthetic notes

Warmth is allowed in product UI here: warm-tinted neutrals, brand accent from the
restaurant's identity. Photography thumbnails acceptable in menu/hall modules.
Dark mode pairs well with evening-service brands.

## Trust cues

Deposit status badges, allergen flags on dishes, HACCP/municipality compliance
reminders where relevant.
