# Dashboard Pack — Healthcare & Clinics

**Slug:** `healthcare-clinics`
**Use for:** Clinic management, appointment systems, patient portals, dental/wellness admin

## Users and jobs

- **Clinic manager:** today's schedule utilization, revenue, staff coverage
- **Reception:** appointment queue, walk-ins, patient check-in
- **Practitioner:** my day list, patient summaries, pending results
- **Patient portal:** upcoming appointments, results, invoices

Primary daily task (default): today's appointment schedule and queue.

## KPIs that matter

| KPI | Format | Example |
|-----|--------|---------|
| Appointments today | count + status | 34 (28 confirmed, 3 walk-in) |
| No-show rate | percent + trend | 6.8%, -1.2pt |
| Chair/room utilization | percent | 82% |
| Patients waiting now | count + longest wait | 4 (max 12 min) |
| Revenue today | currency | OMR 1,240 |
| Pending lab results | count | 9 |

## Modules (nav vocabulary)

Appointments · Patients · Queue · Practitioners · Billing · Lab & Results · Inventory · Reports

Use clinical-adjacent language carefully: patient (never "customer"), encounter,
follow-up. Avoid diagnosis details in dashboard fake data.

## Widget ideas

- Day schedule board by practitioner/room (fits heroWidget=5)
- Live waiting queue with wait-time badges (fits heroWidget=3)
- Utilization heatmap by hour
- Follow-up reminders due list

## Fake data rules

Patient identity: initials or first name + family initial (Fatma A., Salim R.) —
never full fake medical records. MRN format: `MRN-08214`. Appointment types:
consultation, follow-up, cleaning, x-ray. Times in clinic hours (08:00–20:00).

## Aesthetic notes

Calm and legible above all: spacious or comfortable density, larger touch targets
(reception uses tablets), soft teal/blue derived from brand, generous whitespace.
Rounded radius fits. Semantic colors must be unmistakable (queue urgency).

## Trust cues

MOH license number in footer, data-privacy note on patient views, practitioner
credentials on profiles.
