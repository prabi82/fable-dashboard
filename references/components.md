# Component Library

Copy-paste HTML/CSS wired to the token system. Every component reads the roll
(radius, density, table treatment) through custom properties — restyle by changing
tokens, not markup.

## Token contract

All components assume these tokens exist (define in Phase 2):

```css
:root {
  /* Surfaces */
  --surface-0: /* page */;
  --surface-1: /* card */;
  --surface-2: /* overlay/popover */;
  --border: /* hairline divider */;
  --ink: /* primary text */;
  --ink-2: /* secondary text */;
  --ink-3: /* tertiary/placeholder */;

  /* Brand */
  --brand: /* identity moments */;
  --accent: /* interactive: buttons, active nav, focus */;
  --accent-ink: /* text on accent */;
  --brand-surface: /* brand tinted background */;

  /* Semantic */
  --ok: ; --ok-bg: ;
  --warn: ; --warn-bg: ;
  --danger: ; --danger-bg: ;
  --info: ; --info-bg: ;

  /* Geometry (set by roll) */
  --radius-card: ; --radius-input: ;
  --row-h: ; --cell-pad: ; --gap: ;

  /* Type */
  --font-ui: ; --font-mono: ;
}
```

---

## KPI card

```html
<article class="kpi">
  <div class="kpi-label">On-time delivery</div>
  <div class="kpi-value">94.2<span class="kpi-unit">%</span></div>
  <div class="kpi-trend up">+1.1pt vs last month</div>
</article>
```

```css
.kpi {
  background: var(--surface-1);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  padding: calc(var(--cell-pad) * 1.5);
}
.kpi-label {
  font-size: 0.75rem; text-transform: uppercase;
  letter-spacing: 0.08em; color: var(--ink-2);
}
.kpi-value {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 650; line-height: 1.1;
  font-variant-numeric: tabular-nums;
  color: var(--ink); margin-top: 0.25rem;
}
.kpi-unit { font-size: 0.6em; color: var(--ink-2); margin-left: 2px; }
.kpi-trend { font-size: 0.8125rem; margin-top: 0.375rem; }
.kpi-trend.up { color: var(--ok); }
.kpi-trend.down { color: var(--danger); }
```

Never four identical KPI cards in a row as the whole top section — vary card sizes
or mix a chart/list into the band.

## Data table (base — restyled by table roll)

```html
<div class="table-wrap">
  <table class="table" data-treatment="zebra">
    <thead>
      <tr>
        <th>Shipment</th>
        <th>Client</th>
        <th class="num">Weight (kg)</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="mono">MSCU 482913-7</td>
        <td>Al Batinah Trading LLC</td>
        <td class="num">24,300</td>
        <td><span class="badge ok">Cleared</span></td>
      </tr>
    </tbody>
  </table>
</div>
```

```css
.table-wrap { overflow-x: auto; border-radius: var(--radius-card); }
.table { width: 100%; border-collapse: collapse; font-size: 0.875rem; }
.table th {
  text-align: left; font-size: 0.6875rem; text-transform: uppercase;
  letter-spacing: 0.06em; color: var(--ink-2);
  padding: var(--cell-pad); position: sticky; top: 0;
  background: var(--surface-1); z-index: 1;
}
.table td { padding: var(--cell-pad); height: var(--row-h); color: var(--ink); }
.table .num { text-align: right; font-variant-numeric: tabular-nums; }
.table .mono { font-family: var(--font-mono); font-size: 0.8125rem; }
.table tbody tr:hover { background: var(--brand-surface); }

/* Treatment variants — apply per roll */
[data-treatment="zebra"] tbody tr:nth-child(even) { background: color-mix(in srgb, var(--surface-1) 50%, var(--surface-0)); }
[data-treatment="hairline"] td, [data-treatment="hairline"] th { border: 1px solid var(--border); }
[data-treatment="borderless"] th { border-bottom: 2px solid var(--ink); }
[data-treatment="row-cards"] { border-collapse: separate; border-spacing: 0 8px; }
[data-treatment="row-cards"] tbody tr { background: var(--surface-1); }
[data-treatment="row-cards"] td:first-child { border-radius: var(--radius-card) 0 0 var(--radius-card); }
[data-treatment="row-cards"] td:last-child { border-radius: 0 var(--radius-card) var(--radius-card) 0; }
```

## Status badge

```css
.badge {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 2px 10px; font-size: 0.75rem; font-weight: 550;
  border-radius: 999px;
}
.badge::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.badge.ok { color: var(--ok); background: var(--ok-bg); }
.badge.warn { color: var(--warn); background: var(--warn-bg); }
.badge.danger { color: var(--danger); background: var(--danger-bg); }
```

## Form field

```html
<label class="field">
  <span class="field-label">Email address</span>
  <input type="email" class="field-input" placeholder="you@company.com" required>
  <span class="field-error" hidden>Enter a valid email address</span>
</label>
```

```css
.field { display: grid; gap: 6px; }
.field-label { font-size: 0.8125rem; font-weight: 550; color: var(--ink); }
.field-input {
  height: 42px; padding: 0 14px;
  background: var(--surface-0);
  border: 1px solid var(--border);
  border-radius: var(--radius-input);
  font: inherit; color: var(--ink);
  transition: border-color 0.15s, box-shadow 0.15s;
}
.field-input:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent);
}
.field-input[aria-invalid="true"] { border-color: var(--danger); }
.field-error { font-size: 0.75rem; color: var(--danger); }
```

## Buttons

```css
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  height: 42px; padding: 0 20px;
  font: inherit; font-weight: 550; font-size: 0.875rem;
  border-radius: var(--radius-input); border: 1px solid transparent;
  cursor: pointer; transition: transform 0.1s, background 0.15s;
}
.btn:active { transform: scale(0.98); }
.btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.btn-primary { background: var(--accent); color: var(--accent-ink); }
.btn-secondary { background: var(--surface-1); color: var(--ink); border-color: var(--border); }
.btn-ghost { background: transparent; color: var(--ink-2); }
.btn-danger { background: var(--danger); color: #fff; }
```

## Modal

```html
<dialog class="modal" id="confirm-modal">
  <header class="modal-head">
    <h2>Cancel booking RSV-2418?</h2>
  </header>
  <div class="modal-body">The guest will be notified by email.</div>
  <footer class="modal-foot">
    <button class="btn btn-secondary" data-close>Keep booking</button>
    <button class="btn btn-danger">Cancel booking</button>
  </footer>
</dialog>
```

Use native `<dialog>` + `showModal()` — free focus trap and Escape handling.

```css
.modal {
  border: 1px solid var(--border); border-radius: var(--radius-card);
  background: var(--surface-2); color: var(--ink);
  max-width: 420px; padding: 0;
}
.modal::backdrop { background: rgb(0 0 0 / 0.4); }
.modal-head, .modal-body, .modal-foot { padding: 1.25rem; }
.modal-foot { display: flex; gap: 8px; justify-content: flex-end; border-top: 1px solid var(--border); }
```

## Toast

```css
.toast {
  position: fixed; bottom: 1.5rem; right: 1.5rem; z-index: 100;
  display: flex; gap: 10px; align-items: center;
  padding: 12px 16px; max-width: 360px;
  background: var(--surface-2); border: 1px solid var(--border);
  border-left: 3px solid var(--ok);
  border-radius: var(--radius-card);
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.12);
  animation: toast-in 0.25s cubic-bezier(0.32, 0.72, 0, 1);
}
@keyframes toast-in { from { translate: 0 12px; opacity: 0; } }
```

## Skeleton loader

Skeletons must match final layout geometry — same heights, same grid.

```css
.skeleton {
  background: linear-gradient(90deg, var(--surface-1) 25%, var(--border) 50%, var(--surface-1) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
  border-radius: var(--radius-input);
}
@keyframes shimmer { to { background-position: -200% 0; } }
@media (prefers-reduced-motion: reduce) { .skeleton { animation: none; } }
```

## Sidebar nav item

```css
.nav-item {
  display: flex; align-items: center; gap: 12px;
  padding: 10px 14px; border-radius: var(--radius-input);
  color: var(--ink-2); text-decoration: none; font-size: 0.875rem;
  position: relative;
}
.nav-item:hover { background: var(--brand-surface); color: var(--ink); }
.nav-item[aria-current="page"] {
  color: var(--accent); background: var(--brand-surface); font-weight: 550;
}
.nav-item[aria-current="page"]::before {
  content: ''; position: absolute; left: 0; top: 20%; bottom: 20%;
  width: 3px; border-radius: 2px; background: var(--accent);
}
```

## Anti-generic reminders

- Wire EVERYTHING to tokens; hardcoded grays are how templates creep back in
- Icons: one consistent set, light stroke (Phosphor/Lucide thin), never mixed
- Shadows: one subtle ambient shadow definition max; elevation via surface tint
- Never ship a component in only its happy state — see SKILL.md Phase 5
