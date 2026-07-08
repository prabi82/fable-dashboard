# fable-dashboard

Agent skill bundle for designing brand-derived, industry-specific **admin logins and
user dashboards** — never the generic admin template.

Sibling of [fable-redesign](https://github.com/prabi82/fable-redesign) (marketing
sites). This skill covers product UI: login screens, app shells, dashboards, portals.

## What it does

- **Brand-derived:** extracts the client's real brand, translates it into functional
  UI tokens (surfaces, interactive accent, semantic colors, data-viz palettes)
- **Industry-true:** 12 dashboard packs with the KPIs each industry actually tracks,
  module vocabulary, realistic fake-data formats, and trust cues
- **Structurally unique:** 12-axis deterministic roll (~33M combinations) + committed
  anti-sameness registry compared across projects
- **Product-grade:** designed empty/loading/error/success states, keyboard
  accessibility, contrast verification — gating, not optional

## Repository structure

```
fable-dashboard/
├── SKILL.md                          # Lean phase router — start here
├── registry.json                     # Anti-sameness memory
├── scripts/
│   ├── roll.mjs                      # 12-axis deterministic roll
│   └── extract-palette.mjs           # Brand color sampling
└── references/
    ├── variation-menus.md            # All 12 axes with labels
    ├── components.md                 # Token-wired tables, forms, cards, modals
    ├── auth-flows.md                 # Login states, validation, 2FA
    ├── fake-data.md                  # Realistic per-industry sample data
    ├── dataviz.md                    # Brand-derived chart palettes + SVG recipes
    ├── accessibility.md              # Keyboard, contrast, RTL — gating rules
    ├── brief-template.md             # BRIEF.md template
    ├── verification.md               # Phase 6 QA protocol
    ├── production-nextjs.md          # Prototype → Next.js migration
    ├── prompts.md                    # Invocation templates
    └── industries/                   # 12 dashboard packs
        ├── hospitality-dining.md     #   KPIs, modules, widgets, data formats
        ├── logistics-shipping.md
        ├── audit-finance-legal.md
        ├── construction-engineering.md
        ├── healthcare-clinics.md
        ├── real-estate.md
        ├── education.md
        ├── retail-ecommerce.md
        ├── tech-saas.md
        ├── manufacturing-industrial.md
        ├── tourism-culture.md
        └── personal-services.md
```

## Variation axes

login (8) · shell (6) · grid (6) · heroWidget (6) · dataviz (5) · table (5) ·
colorMode (4) · density (3) · type (8) · radius (4) · sidebar (5) · emptyState (4)

Seeded per client name; collisions with the last 3 registry projects auto-bump.

## Install

### Cursor

```
git clone https://github.com/prabi82/fable-dashboard.git ~/.cursor/skills/fable-dashboard
```

### Paperclip

Skills page → paste source:

```
https://github.com/prabi82/fable-dashboard
```

Attach `fable-dashboard` on your agent's Skills tab.

### skills.sh

```
npx skills add prabi82/fable-dashboard
```

## Quick start

```bash
# Roll structure for a client
node scripts/roll.mjs "Acme Clinic"

# Extract brand colors from their logo
node scripts/extract-palette.mjs "https://example.com/logo.png"

# After shipping, append to registry
node scripts/roll.mjs "Acme Clinic" --append
```

Then invoke with a prompt from `references/prompts.md`.

## Deliverable

Default (prototype): self-contained `login.html` + `dashboard.html` + `BRIEF.md` —
no build step, fake data inline. Production scope: `references/production-nextjs.md`.

## License

MIT
