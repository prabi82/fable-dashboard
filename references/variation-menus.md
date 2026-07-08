# Variation Menus — 12 Dashboard Axes

Deterministic roll. Seed = sum of char codes in client name (case-sensitive).
For each axis: `pick = (seed + offset) % N`.

| Axis | Offset | N |
|------|--------|---|
| login | 0 | 8 |
| shell | 11 | 6 |
| grid | 23 | 6 |
| heroWidget | 37 | 6 |
| dataviz | 53 | 5 |
| table | 71 | 5 |
| colorMode | 89 | 4 |
| density | 101 | 3 |
| type | 113 | 8 |
| radius | 127 | 4 |
| sidebar | 139 | 5 |
| emptyState | 151 | 4 |

Or run: `node scripts/roll.mjs "Client Name"`.
Combined space ≈ 33 million combinations.

**Collision rule:** compare each axis against the last 3 entries in `registry.json`.
On collision: `(pick + 1) % N`, note `Override: {axis} collision` in BRIEF.md.
The script does this automatically.

---

## Login archetype (N=8)

0. **Split brand-left** — brand panel left (color/imagery/tagline/live stat), form right
1. **Split brand-right** — mirrored: form left, brand panel right
2. **Centered card over texture** — single card floating on brand-derived texture or
   subtle pattern from the industry pack
3. **Full-bleed floating form** — industry photograph full-bleed, glass form panel
   offset (not centered), strong logo presence
4. **Terminal-minimal** — near-monochrome, logotype + two fields + button, generous
   whitespace, one brand accent; suits engineering/technical brands
5. **Two-step email-first** — email screen then password screen, progress affordance,
   large single input per step
6. **Data-teaser glass** — blurred live dashboard visible behind glass overlay with
   the form; "your data is waiting" effect
7. **Bottom-sheet mobile-first** — brand fills viewport, form slides as bottom sheet;
   desktop shows it as a lower-third panel

Every archetype must include: visible brand logo, error state, "forgot password" path,
loading state on submit. See `references/auth-flows.md`.

## Shell layout (N=6)

0. **Fixed left sidebar** — 240–280px, full-height, nav + user area
1. **Icon rail expandable** — 64px icon rail, expands on hover/pin to labels
2. **Top nav only** — horizontal modules, no sidebar; suits ≤6 modules
3. **Top + contextual bar** — top brand/nav bar plus second contextual toolbar that
   changes per module
4. **Command-palette minimal** — minimal chrome, Cmd/Ctrl+K palette is primary nav,
   small top bar; suits power-user tools
5. **Hybrid** — slim top brand bar + left module strip

Mobile collapse: 0/1/5 → overlay drawer; 2/3 → hamburger sheet; 4 → bottom tab bar.

## Dashboard grid (N=6)

0. **Asymmetric bento** — varying col/row spans, hero widget 2x, no uniform rows
1. **Uniform card grid** — allowed, but at most once in a row of projects
2. **Single-column feed** — stacked full-width modules, editorial rhythm; suits
   narrative/monitoring dashboards
3. **Split main + inspector** — main work area + persistent right inspector panel
4. **Tab-per-module** — one module visible at a time, strong tab bar
5. **Masonry stats** — mixed-height stat and chart tiles, packed

## Hero widget (N=6)

The first thing the user sees; serves the ONE primary daily task from Phase 1.

0. **Oversized primary KPI** — one giant number with trend + context line
1. **Chart-first** — dominant time-series of the core metric
2. **Activity timeline** — live feed of operational events
3. **Actionable task list** — today's queue with inline actions
4. **Greeting + quick actions** — contextual greeting with 3–4 primary action buttons
5. **Live status board** — grid of status tiles (halls, vessels, rooms, machines)

## Data-viz style (N=5)

0. **Hairline line** — 1px lines, no fill, minimal axes
1. **Filled area soft** — gradient fill at 10–20% opacity
2. **Bar/column solid** — brand-derived categorical palette
3. **Sparkline-dense** — small multiples inside cards/table rows
4. **Big-number minimal** — numbers lead, charts are secondary microviz

See `references/dataviz.md` for palettes and chart-type selection.

## Table treatment (N=5)

0. **Zebra minimal** — alternating rows, no vertical rules
1. **Row cards** — each row a separated card with radius and gap
2. **Dense hairline grid** — full grid lines, compact; data-heavy industries
3. **Expandable rows** — chevron expands detail panel inline
4. **Borderless strong header** — no row lines, bold sticky header, hover highlight

All tables: tabular numerals, right-aligned numbers, sticky header when >8 rows,
sort affordance on at least one column.

## Color mode (N=4)

0. **Light** — tinted light surfaces
1. **Dark** — tinted dark surfaces (never pure #000); justify vs brand
2. **Light with dark sidebar** — dark brand-toned rail, light content
3. **Switchable** — build light as default, include working toggle

## Density (N=3)

0. **Comfortable** — 44px rows, 16px cell padding
1. **Compact** — 36px rows, 8–12px padding; data-heavy ops tools
2. **Spacious** — 52px rows, 20px padding; customer-facing portals

## Typography pairing (N=8)

UI face + mono for data/IDs. Filter by industry pack; roll is the tiebreaker.

0. Geist + Geist Mono
1. IBM Plex Sans + IBM Plex Mono
2. Outfit + IBM Plex Mono
3. Work Sans + Space Mono
4. Archivo + JetBrains Mono
5. DM Sans + DM Mono
6. Source Sans 3 + Source Code Pro
7. Instrument Sans + Fira Code

Fallback if a face is unavailable on CDN: system-ui stack — never silently substitute Inter.

## Radius language (N=4)

0. **Sharp 0** — square corners everywhere; technical/institutional
1. **Subtle 6px** — barely-rounded, professional default
2. **Rounded 12px** — friendly, consumer-leaning
3. **Mixed** — cards 12px, inputs/buttons 4px; creates deliberate contrast

## Sidebar personality (N=5)

Applies to whichever nav surface the shell roll produced.

0. **Flat labels** — text-only nav items, active = accent bar
1. **Icon + label** — 20px line icons, consistent stroke
2. **Grouped sections** — uppercase tracked kickers group modules
3. **User card top** — avatar/name/role card above nav
4. **Brand block bottom** — logo/version/support block anchored bottom

## Empty-state style (N=4)

0. **Typographic** — large quiet headline + one-line explanation + action
1. **Subtle line art** — single-stroke illustration in brand accent
2. **Data-ghost skeleton** — faded skeleton of what data will look like
3. **Action-first CTA** — primary button leads, explanation secondary

---

## Manual roll worked example

Client "Acme Clinic": seed = sum of char codes of `Acme Clinic` = 1000.

- login = (1000+0) % 8 = 0 → split-brand-left
- shell = (1000+11) % 6 = 3 → top-plus-contextual-bar
- grid = (1000+23) % 6 = 3 → split-main-inspector
- heroWidget = (1000+37) % 6 = 5 → live-status-board
- …continue for all 12 axes, then check registry collisions.
