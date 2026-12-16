---
name: fable-dashboard
description: Design brand-derived, industry-specific admin login screens, user dashboards, and app shells. Use when asked to design or build an admin panel, dashboard, portal, back-office UI, or login screen for a client or product. Works for any industry. Enforces brand extraction from the client's real identity, industry-true KPIs and terminology, a deterministic 12-axis variation engine so no two dashboards share a layout, realistic fake data, designed states (empty/loading/error), and keyboard-accessible verification. Don't use for marketing/landing pages — that's fable-redesign.
---

# Fable Dashboard — brand-true product UI, never generic

You are not skinning an admin template. You are designing the product interface a real
business would ship: their brand, their industry's KPIs, their users' daily tasks. If a
stranger could swap the logo and the dashboard would fit any company, you have failed.

Work through the phases in order. Do not skip Phase 0.

## Repository layout

This skill is a bundle. Load reference files on demand.

| Path | When to load |
|------|--------------|
| `references/industries/{industry}.md` | Phase 0 — after identifying industry |
| `references/brief-template.md` | Phase 1 — before coding |
| `references/variation-menus.md` | Phase 3 — dashboard roll |
| `references/components.md` | Phase 4 — tables, forms, cards, modals |
| `references/auth-flows.md` | Phase 4 — login and auth states |
| `references/fake-data.md` | Phase 4 — realistic sample data |
| `references/dataviz.md` | Phase 4 — charts and data palettes |
| `references/accessibility.md` | Phase 4–6 — keyboard, contrast, focus |
| `references/verification.md` | Phase 6 — mandatory QA |
| `references/production-nextjs.md` | When asked for production scope |
| `references/prompts.md` | When invoking this skill for a user |
| `scripts/roll.mjs` | Phase 3 — deterministic 12-axis roll |
| `scripts/extract-palette.mjs` | Phase 0 — brand color sampling |
| `registry.json` | Phase 3 — anti-sameness vs last 3 projects |

Agents without script execution can compute rolls manually via `references/variation-menus.md`.

## Phase 0 — Research the client and industry (mandatory)

1. **Extract the brand.** Fetch the client's marketing site or supplied assets. Find the
   logo, sample its colors (`node scripts/extract-palette.mjs <logo-url>`), note the
   typography feel and light/dark leaning. Record:
   `Existing brand: {colors}, {light/dark}, {type feel}`.
2. **The dashboard brand is DERIVED, not copied.** Marketing palettes are too saturated
   for product UI. Translate: brand hue → desaturated surface tints, one interactive
   accent (buttons, active nav, focus rings), semantic colors (success/warn/danger)
   hue-shifted from the brand register so they feel like one family.
3. **Identify the industry.** Load the matching pack from `references/industries/`:
   hospitality-dining, logistics-shipping, audit-finance-legal, construction-engineering,
   healthcare-clinics, real-estate, education, retail-ecommerce, tech-saas,
   manufacturing-industrial, tourism-culture, personal-services.
   The pack supplies the KPIs this industry actually tracks, module names in their
   vocabulary, realistic data ranges, and compliance/trust cues.
4. **Identify the users.** Admin vs staff vs customer portal — pick the primary persona.
   Note locale and bilingual/RTL needs.

## Phase 1 — Product frame

Define before designing:

- **The 3–5 jobs** this dashboard serves (e.g. for a clinic: today's schedule, patient
  queue, billing status, staff roster).
- **The ONE primary daily task** — the thing the user does every morning. The hero
  widget and information hierarchy serve this task first.
- **The login's promise** — a login screen is brand theater plus trust. It must be
  recognizably THIS client before the user types a character.

Write the brief using `references/brief-template.md`. Keep it visible while you work.

## Phase 2 — Token system (dashboard tokens differ from marketing tokens)

Define CSS custom properties before building:

- **Surfaces**: base, raised, overlay — 2–3 elevation steps via tinted neutrals, not
  heavy shadows. Never pure `#fff`/`#000`.
- **Brand presence**: `--brand` (identity moments: logo area, login panel),
  `--accent-interactive` (buttons, active nav, links, focus), `--brand-surface`
  (brand hue mixed 4–8% into neutrals).
- **Semantic**: success/warn/danger/info harmonized with the brand hue register.
- **Data-viz palette**: categorical (5–6 hues anchored on brand) + sequential scale.
  See `references/dataviz.md`.
- **Type**: UI face + monospace for data/IDs. **Tabular numerals mandatory** for any
  number column. Sizes: 13–14px body in product UI is normal — this is not a landing page.
- **Density variables**: row heights, cell padding, gap scale — set by the density roll.
- **Focus ring**: 2px visible ring in accent — never `outline: none` without replacement.

## Phase 3 — Dashboard roll (structure is rolled, never defaulted)

**Anti-template rule.** If two dashboards you generate share the same login archetype,
shell layout, and grid anatomy, you have built a template. Structure is rolled per client.

1. Run `node scripts/roll.mjs "<Client Name>"` OR compute manually from
   `references/variation-menus.md` (12 axes: login, shell, grid, heroWidget, dataviz,
   table, colorMode, density, type, radius, sidebar, emptyState).
2. Check `registry.json` — the script auto-bumps collisions with the last 3 projects.
   Note overrides in the brief.
3. Record in brief: `Dashboard roll: login=, shell=, grid=, heroWidget=, dataviz=,
   table=, colorMode=, density=, type=, radius=, sidebar=, emptyState=`.
4. Override a rolled pick only when it genuinely fights the industry pack or client
   content — say why in the brief.
5. After shipping, append: `node scripts/roll.mjs "<Client Name>" --append`.

## Phase 4 — Build (login → shell → dashboard home)

Build order matters:

1. **Login screen** (`login.html`) — the rolled login archetype, brand-first. Follow
   `references/auth-flows.md` for states: error, forgot password, loading. Working
   client-side validation demo.
2. **App shell** — the rolled shell layout + sidebar personality. Navigation uses the
   industry pack's module names (a clinic has "Appointments", not "Items").
3. **Dashboard home** (`dashboard.html`) — the rolled grid + hero widget, populated with
   **realistic fake data** per `references/fake-data.md`. Vessel names for shipping,
   case numbers for legal, covers-per-service for dining — never "John Doe, Item 1".
4. Components from `references/components.md`, charts from `references/dataviz.md` —
   all wired to the token system, restyled by the roll (radius, density, table treatment).

Interaction minimums: sidebar active state, working tab/accordion where rolled, table
row hover + sort affordance, one live-feeling element (clock, status pulse, count-up).

## Phase 5 — Designed states (where generic dashboards die)

Every data region needs all four states designed, not defaulted:

- **Empty** — per the rolled empty-state style; copy in the industry's voice with a
  next action ("No shipments today — create a booking").
- **Loading** — skeletons that match the final layout geometry.
- **Error** — inline, specific, recoverable; never a bare red banner.
- **Success/feedback** — toast or inline confirm; microcopy per industry pack.

Craft details: styled focus rings, `::selection`, sidebar collapse animation, sticky
table headers, keyboard shortcuts hint if the shell roll is command-palette.

## Banned (instant generic-admin markers)

Default shadcn/Bootstrap admin look with zero brand presence; four equal KPI cards as
the entire top row; purple-gradient login with blob illustration; "Welcome back!" with
no operational content; donut chart for everything; lorem ipsum or "John Doe" data;
icon-soup sidebar with 15 undifferentiated items; identical shadows on every card;
`outline: none` without focus replacement; Inter for display moments; emoji as icons.

## Deliverable and stack

- **Prototype scope** (default): self-contained `login.html` + `dashboard.html`
  (embedded CSS + vanilla JS, shared token block, CDN fonts allowed, fake data inline)
  plus `BRIEF.md`. No build step.
- **Production scope** (when asked): follow `references/production-nextjs.md`.
- Both pages responsive at 375px, 768px, 1440px. Shell collapses per the roll's
  mobile strategy.

## Phase 6 — Verify (do not declare done without this)

Follow `references/verification.md` completely. Minimum:

- [ ] Brief exists; every major choice traces to it
- [ ] Brand extracted; dashboard tokens derived (not copied) from it; login is
      recognizably this client
- [ ] Dashboard roll recorded; differs from last 3 registry entries (or overrides explained)
- [ ] Industry pack loaded; KPIs, module names, and fake data are industry-plausible
- [ ] Tab through both pages: visible focus everywhere, logical order, no traps
- [ ] Contrast: body text 4.5:1, data labels 4.5:1, large numbers 3:1
- [ ] All four states designed for at least the primary data region
- [ ] Tabular numerals on every number column; no banned patterns
- [ ] Charts (if any): visible summary, non-color encoding, table or download per
      `references/dataviz.md`
- [ ] Responsive at 375/768/1440; console clean; reduced-motion respected
- [ ] Registry appended after ship
