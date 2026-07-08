# Accessibility

Product UI is used for hours daily — accessibility failures here are workplace
failures. These rules are verification-gating, not suggestions.

## Keyboard navigation

- **Everything interactive is reachable by Tab** in a logical order (DOM order =
  visual order; avoid positive `tabindex`)
- **Visible focus everywhere:** `:focus-visible` ring in `--accent`, 2px, offset 2px.
  `outline: none` without replacement is banned
- **No traps:** modals use native `<dialog>` (free focus trap + Escape); overlay menus
  close on Escape and return focus to the trigger
- **Skip link** to main content as first focusable element in the shell
- Sidebar nav: arrow-key navigation is a bonus; Tab order must work regardless
- Tables: sortable headers are `<button>` inside `<th>`, not clickable `<th>`

## Tab-through test (mandatory in Phase 6)

1. Load login. Tab through: logo-skip → email → password → forgot → submit. Every
   stop visibly focused.
2. Load dashboard. Tab from top: skip link → nav items → page actions → widget
   controls → table. No dead ends, no invisible stops, no order jumps.
3. Open any modal/overlay: focus moves in, Escape closes, focus returns.

## Contrast minimums (WCAG AA)

| Element | Ratio |
|---------|-------|
| Body text, table cells, form labels | 4.5:1 |
| Large numbers (24px+ bold) | 3:1 |
| Placeholder text | 4.5:1 (yes, placeholders too) |
| Focus ring against adjacent colors | 3:1 |
| Chart series vs surface | 3:1 |
| Disabled elements | exempt, but must look disabled |

Check the brand-derived accent: if the client's brand color fails 4.5:1 as text,
create `--accent-text` (darkened variant) and use the pure brand only for fills.

## Semantic structure

- One `<h1>` per page (page title); widgets use `<h2>`/`<h3>` consistently
- Landmark elements: `<header>`, `<nav aria-label="Main">`, `<main>`, `<aside>`
- Active nav: `aria-current="page"`
- Icon-only buttons: `aria-label` always
- Status badges: text inside, never color-only dots without labels
- Live regions: toast container `aria-live="polite"`; critical alerts `assertive`

## Forms

- Every input has a `<label>` (visible — placeholder is not a label)
- Errors: `aria-invalid="true"` + error text linked via `aria-describedby`
- Required: `required` attribute + visual indicator that isn't color-only
- Error summary focuses first invalid field on submit

## Motion

- `prefers-reduced-motion: reduce` disables: skeleton shimmer, count-ups (render
  final value), pulse animations, panel slide-ins (use instant or opacity-only)
- Nothing auto-animates indefinitely except intentional live indicators (status
  pulse) — and those pause under reduced motion

## Color modes

If the roll produced dark or switchable mode:
- Re-verify ALL contrast pairs in dark — semantic colors usually need lightening
- Focus rings must remain visible on dark surfaces
- Charts: re-check series contrast against dark plot background

## Touch targets

44×44px minimum for: nav items on mobile, table row actions, form controls on
portal/customer-facing views. Density=compact applies to pointer-first admin tools
only; keep mobile targets large regardless.

## RTL (bilingual clients)

- Logical properties (`margin-inline-start`, `padding-inline`) from the start
- `dir="rtl"` flips: sidebar position, table alignment (numbers stay right-aligned
  or become left-aligned consistently — pick one and verify readability), chevrons
- Numerals: keep Western Arabic numerals unless client's existing material uses
  Eastern Arabic-Indic
