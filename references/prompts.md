# Prompt Templates

Optimal invocation prompts. Copy, fill placeholders, run. One fresh agent session per
client — chained sessions converge on house style.

---

## Cursor (recommended)

```
Read and follow the fable-dashboard skill from start to finish.

Client: {Company Name}
Brand source: {marketing site URL}
Industry: {industry slug or "detect from site"}
Primary persona: {admin / staff / customer portal — or "recommend"}
Output folder: skill-tests/{slug}-dashboard/

Requirements:
1. Phase 0: extract brand (extract-palette.mjs), load references/industries/{industry}.md
2. Phase 1: define users, jobs, ONE primary daily task in BRIEF.md
3. Run: node scripts/roll.mjs "{Company Name}" — record roll + overrides
4. Build login.html then dashboard.html with realistic fake data per references/fake-data.md
5. Design all four states (empty/loading/error/success) on the primary data region
6. Phase 6: follow references/verification.md — keyboard test, contrast, 375/768/1440
7. Append to registry.json when done

Report: brief summary, derived tokens, dashboard roll, defects fixed.
```

---

## Paperclip issue

**Title:** Design {Company Name} admin dashboard + login

**Description:**
```
Design the admin login and dashboard for {Company Name} using the fable-dashboard
skill (attached).

Brand source: {URL}
Industry: {slug}

Deliverables:
- skill-tests/{slug}-dashboard/login.html
- skill-tests/{slug}-dashboard/dashboard.html
- skill-tests/{slug}-dashboard/BRIEF.md

Mandatory:
- Brand-derived tokens (not copied marketing palette)
- Dashboard roll from scripts/roll.mjs with registry collision check
- Industry-true KPIs, module names, and fake data
- Keyboard-accessible; contrast verified; four states designed
- Browser verification before closing the issue
```

**Agent skills:** `fable-dashboard`, `agent-browser`

---

## Generic agent (minimal)

```
You have the fable-dashboard skill. Design admin login + dashboard for {Company Name}
({brand URL}, {industry}). Output login.html + dashboard.html + BRIEF.md.
Derive tokens from their brand. Roll structure. Realistic fake data. Verify in browser.
```

---

## Production scope add-on

```
Scope: production (Next.js App Router + Tailwind v4 + Better Auth or Auth.js)
Follow references/production-nextjs.md after prototype approval.
Every API route gets a corresponding UI.
```

---

## Pairing with fable-redesign

When a client needs marketing site + portal, run both skills in SEPARATE sessions:

1. Session A: fable-redesign → marketing site (its own structure roll)
2. Session B: fable-dashboard → portal (this skill's roll)
3. Shared input: the same `Existing brand:` extraction line — paste it into
   session B's prompt so both derive from identical brand data

The two outputs must feel like one brand, two surfaces — not one template.

---

## Paperclip skill import

Company Skills → source field:

```
https://github.com/prabi82/fable-dashboard
```
