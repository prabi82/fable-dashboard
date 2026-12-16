# Data Visualization

Charts derive from the brand, respect the dataviz roll, and never decorate.

## Brand-derived palettes

Build both palettes in Phase 2 from the extracted brand hue:

**Categorical (5–6 hues):** start at the brand hue, step around the wheel at 40–70°
intervals, normalize lightness/saturation so no series shouts:

```css
:root {
  --viz-1: /* brand hue, viz register */;
  --viz-2: /* +50deg */;
  --viz-3: /* +110deg */;
  --viz-4: /* +180deg */;
  --viz-5: /* +230deg */;
  --viz-muted: /* gray for context series */;
}
```

**Sequential (single-hue ramp):** brand hue from 15% to 85% lightness, 5–7 steps.
Use for heatmaps and intensity.

Semantic overrides: when a chart encodes good/bad (on-time vs late), use
`--ok`/`--danger`, not viz-1/viz-2.

## Chart type selection

| Data shape | Use | Never |
|------------|-----|-------|
| Trend over time | Line or area | Donut |
| Compare categories | Horizontal bar (sorted) | 3D anything |
| Part of whole (2–4 parts) | Stacked bar or 2–3 segment donut MAX | Pie with 8 slices |
| Distribution | Histogram | |
| Single KPI vs target | Number + progress bar or bullet | Gauge dial |
| Many small trends | Sparklines | Grid of full charts |

**Donut budget: one per dashboard, maximum.** If tempted by a second, use a bar.

## Rendering without a chart library (prototype)

Inline SVG is enough and keeps the prototype dependency-free.

### Line/area

```html
<svg viewBox="0 0 300 80" class="chart" preserveAspectRatio="none" role="img"
     aria-label="Revenue trend, last 30 days, up 9 percent">
  <polyline fill="none" stroke="var(--viz-1)" stroke-width="1.5"
    points="0,60 25,55 50,58 75,48 100,50 125,42 150,45 175,38 200,40 225,30 250,33 275,25 300,22"/>
</svg>
```

Area fill (dataviz roll = 1): duplicate as `<polygon>` closing to the baseline with
`fill: color-mix(in srgb, var(--viz-1) 15%, transparent)`.

### Bars

```html
<div class="bars" role="img" aria-label="Bookings by tour">
  <div class="bar" style="--v: 87%"><span>Wadi Shab</span><b>87%</b></div>
  <div class="bar" style="--v: 64%"><span>Nizwa Fort</span><b>64%</b></div>
</div>
```

```css
.bar { display: grid; grid-template-columns: 110px 1fr 42px; align-items: center; gap: 10px; }
.bar::after {
  content: ''; grid-column: 2; height: 8px; border-radius: 4px;
  background: linear-gradient(to right, var(--viz-1) var(--v), var(--border) var(--v));
}
```

### Sparkline (dataviz roll = 3)

Same polyline at 90×24, `stroke-width: 1`, no axes, inline with the number it supports.

## Axis and label discipline

- Max 4–5 y-axis labels; no gridline forest — hairlines at 6–8% opacity
- Numbers: tabular numerals, abbreviated (14.2k, 4.1M)
- Direct-label series where possible instead of legends
- Time axis: first, last, and 1–2 middle labels only

## Accessibility

Charts must satisfy WCAG 2.2 AA for non-text content and use of color
([SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html),
[SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)).

**Plain-language summary (visible).** Above or below every non-trivial chart, write
one or two sentences with the insight in the industry's voice — not a description
of the drawing ("line goes up") but what the data means
([NSW Digital Design System — charts](https://designsystem.nsw.gov.au/methods/charts-and-graphs.html)).

**Text alternative for assistive tech.** The summary can be referenced from the
chart with `aria-labelledby` pointing at its element id; otherwise use `role="img"`
+ `aria-label` with the same takeaway text. Screen reader users should hear the
insight without guessing from axes alone.

**Data table.** For small datasets (roughly ≤12 points or ≤6 categories), include a
semantic `<table>` with `<th scope="col|row">` beside or below the chart — real
markup, not an image
([technique H51](https://www.w3.org/WAI/WCAG22/Techniques/html/H51)).
For larger series, the summary plus a "Download data" action is enough; do not hide
the only copy of the numbers behind a disclosure toggle.

**Beyond color.** Never encode meaning by color alone — pair with position, direct
labels, **stroke dash styles**, **distinct marker shapes** on lines, or SVG
hatching. Multi-series prototypes: alternate `stroke-dasharray` and node shapes;
confirm the chart still reads in greyscale.

- Contrast: chart text and labels 4.5:1; series marks 3:1 against adjacent colors
  ([SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html),
  [SC 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html))

**Tooltips and focus (interactive charts).** When values appear on hover (library
tooltips, custom popovers), the same content must be available on keyboard focus,
dismissible without moving focus (usually Escape), and persistent enough to read
([SC 1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)).
Re-run this after wiring Recharts `Tooltip` or drill-down controls.

## No-chartjunk rules

Banned: 3D, drop shadows on bars, gradient fills above 20% opacity, background
images in plot areas, animated chart entrances longer than 400ms, axis lines heavier
than data lines.
