# BRIEF.md Template

Copy to the project output folder and fill every section before coding.

---

# Dashboard Brief — {Client Name}

**Date:** {YYYY-MM-DD}
**Industry pack:** `references/industries/{industry}.md`
**Brand source:** {marketing site URL or supplied assets}
**Output folder:** {path}

## Client summary

{2–3 sentences: who they are, what operation this dashboard runs}

## Users

| Persona | Role | Primary need |
|---------|------|--------------|
| {primary} | | |
| {secondary} | | |

**Primary persona for this build:** {persona}

## Jobs (3–5)

1. {job}
2. {job}
3. {job}

**The ONE primary daily task:** {task — this drives the hero widget}

## Existing brand

```
Existing brand: {hex colors}, {light/dark}, {type feel}
```

Logo source: {URL}

## Derived dashboard tokens

| Token | Value | Derivation |
|-------|-------|------------|
| --brand | | logo primary |
| --accent | | {refined how} |
| --brand-surface | | brand at 4–8% into neutral |
| --surface-0/1/2 | | |
| --ok / --warn / --danger | | hue-shifted from brand register |
| --font-ui / --font-mono | | pack + roll |

## Dashboard roll

```
Dashboard roll: login={n}, shell={n}, grid={n}, heroWidget={n}, dataviz={n}, table={n}, colorMode={n}, density={n}, type={n}, radius={n}, sidebar={n}, emptyState={n}
```

Seed: {number}
Registry collision overrides: {none / list}
Manual overrides + reasons: {none / list}

## Login concept

{One line: archetype + how the brand shows up + trust cue used}

## Module map (nav)

{List nav items in the industry's vocabulary, from the pack}

## Dashboard section plan

| Region | Widget | Data (fake) | States built |
|--------|--------|-------------|--------------|
| Hero | | | default/empty/loading/error |
| | | | |

## Phase 6 — Verification log

| Check | Login | Dashboard | Pass |
|-------|-------|-----------|------|
| Tab-through, visible focus | | | |
| Contrast (text 4.5:1, numbers 3:1) | | | |
| 375px collapse | | | |
| 768px | | | |
| 1440px | | | |
| Console clean | | | |
| Reduced motion | | | |
| Fake data industry-plausible | | | |
| Four states on primary region | | | |

## Defects found and fixed

| # | Defect | Severity | Fix |
|---|--------|----------|-----|
| 1 | | | |

## Final checklist

- [ ] Brand extracted; tokens derived, not copied
- [ ] Login recognizably this client
- [ ] Roll recorded; differs from last 3 registry entries
- [ ] KPIs/modules/fake data from industry pack
- [ ] All four states designed on primary data region
- [ ] Keyboard + contrast verified
- [ ] Registry appended
