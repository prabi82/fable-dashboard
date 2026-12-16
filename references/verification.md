# Phase 6 — Verification Protocol

Do not declare done without completing every section. Log results in BRIEF.md.

## 1. Screenshot matrix

Open `login.html` and `dashboard.html` in a browser. Capture and actually inspect
at three widths.

### 375px (mobile)

- [ ] Login form fully usable; brand still present; no horizontal scroll
- [ ] Shell collapses per the roll's mobile strategy (drawer/sheet/bottom tabs)
- [ ] Tables: horizontal scroll within container OR priority-column collapse — never
      page-level overflow
- [ ] Touch targets ≥ 44px on nav and actions
- [ ] KPI cards stack; hero widget remains first

### 768px (tablet)

- [ ] Sidebar/rail behavior sensible (collapsed rail or drawer)
- [ ] Grid reflows without orphan cells
- [ ] Modals fit viewport

### 1440px (desktop)

- [ ] Login makes brand impression in 2 seconds
- [ ] Dashboard hero widget answers the primary daily task immediately
- [ ] Density consistent with the roll; no cramped or cavernous regions
- [ ] Max content width handled (no 2560px-wide tables on ultrawide)

## 2. Keyboard test (gating)

Follow `references/accessibility.md` tab-through test:

- [ ] Login: every control reachable, visible focus, Enter submits
- [ ] Dashboard: skip link → nav → actions → widgets → table, no traps
- [ ] Modal/overlay: focus in, Escape closes, focus returns to trigger
- [ ] Sort buttons and row actions reachable
- [ ] Sticky shell/table chrome: no focused control entirely hidden (WCAG 2.2 2.4.11);
      `scroll-padding` set on the scrollport if needed

## 3. Chart accessibility (gating when charts ship)

Skip this section only if the dashboard has no charts.

- [ ] Primary chart has a **visible plain-language summary** (insight, not "chart shows…")
- [ ] Assistive tech gets the same takeaway (`aria-labelledby` to the summary or
      `role="img"` + `aria-label`)
- [ ] Small datasets have a semantic **data table** alternative (or download for large)
- [ ] Multi-series charts readable without color (labels, dash, markers, or patterns);
      check greyscale
- [ ] Interactive chart tooltips: keyboard focus shows the same values; Esc dismisses
      without trapping focus (WCAG 2.2 1.4.13)
- [ ] If Recharts in production: 3.x (3.11.3+ when on 3.11 line), `accessibilityLayer`
      on, theme/patterns per `references/production-nextjs.md`

## 4. Contrast audit

Spot-check with DevTools or a contrast tool:

- [ ] Body text and table cells ≥ 4.5:1
- [ ] KPI numbers ≥ 3:1
- [ ] Accent-on-surface interactive text ≥ 4.5:1 (use `--accent-text` if brand fails)
- [ ] Badges: text vs badge background ≥ 4.5:1
- [ ] Focus ring visible against all adjacent surfaces
- [ ] If dark mode rolled: re-check ALL pairs in dark

## 5. States audit

For the PRIMARY data region minimum (all regions ideally):

- [ ] Empty state designed per rolled style, industry-voice copy, next action
- [ ] Loading skeleton matches final geometry
- [ ] Error state specific and recoverable
- [ ] One region naturally demonstrates its empty state in the shipped demo

## 6. Auth flow audit

- [ ] Field validation on blur with specific copy
- [ ] Submit shows loading, disables double-submit
- [ ] Auth error banner (demo trigger acceptable)
- [ ] Forgot-password path works (in-place swap fine)
- [ ] Password paste NOT disabled

## 7. Fake data realism

- [ ] Names match client locale; entity IDs consistent format in mono
- [ ] Numbers internally consistent across KPIs and tables
- [ ] Status distribution realistic (mostly good, some warn, 1–2 critical)
- [ ] Zero "John Doe", "Item 1", "Lorem ipsum", placeholder@email.com
- [ ] Currency and date formats match locale

## 8. Console and performance

- [ ] DevTools console: zero errors
- [ ] Animations transform/opacity only; no scroll-event listeners
- [ ] Reduced-motion: shimmer/count-ups/pulses disabled, final values shown
- [ ] Fonts load with `font-display: swap`; layout stable after load

## 9. Anti-generic final look

Put the dashboard next to a stock admin template screenshot:

- [ ] Brand unmistakable (accent, type, login panel)
- [ ] Layout anatomy differs from the last 3 registry entries
- [ ] Module names in industry vocabulary, not CRUD-generic
- [ ] No banned patterns (see SKILL.md)

## 10. Defect log and sign-off

Record defects in BRIEF.md format. Fix all critical/medium before closing. Then:

```bash
node scripts/roll.mjs "Client Name" --append
```

Update the appended entry's `industry` and `paletteFamily` fields in `registry.json`.
