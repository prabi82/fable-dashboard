# Production Conversion — Prototype to Next.js

When asked for production scope, migrate the approved `login.html` + `dashboard.html`
into Next.js App Router + Tailwind.

## Stack

- Next.js App Router (latest stable) — read `node_modules/next/dist/docs/` for
  current conventions before writing code. **Patch before production:** at least
  `next@16.5.2` (16.5 Active LTS) or `next@15.5.31` (15.5 Maintenance LTS).
  Next.js 14 has **no** December 2026 security patch — upgrade to a supported line.
  ([December 2026 security release](https://nextjs.org/blog/december-2026-security-release),
  [GitHub advisories](https://github.com/vercel/next.js/security/advisories)).
  Dashboard apps that use `next/image` on user uploads or remote chart assets, or
  streaming `GET` Route Handlers for live metrics, should treat these patches as
  required — they address Image Optimization DoS and unbounded `HEAD` allocation on
  streaming handlers without an explicit bodyless `HEAD` handler.
- **Next.js 16+:** Turbopack is the default bundler; `cookies()`, `headers()`, `params`,
  and `searchParams` are **async-only**
  ([upgrade guide](https://nextjs.org/docs/app/guides/upgrading/version-16)).
- Tailwind CSS v4 — `@import "tailwindcss"` in `globals.css`, design tokens in `@theme`
  (keep dashboard token names as CSS custom properties on the document element when they
  are not Tailwind utilities)
- Auth: **Better Auth** (preferred for greenfield) or **Auth.js** / the client's existing
  provider — never roll your own password auth. Auth.js remains maintained for security;
  new projects are steered toward Better Auth
  ([migration overview](https://authjs.dev/getting-started/migrate-to-better-auth)).
- Data: typed API routes or server actions; Prisma if a database is in scope
- i18n: next-intl if bilingual; RTL via `dir` on `<html>`

## Migration steps

### 1. Tokens

Prototype CSS custom-property block → `src/app/globals.css` `@theme`. Keep the exact same token
names so component CSS ports mechanically. Add dark-mode variants if colorMode rolled
switchable.

### 2. Route structure

```
src/app/
  (auth)/login/page.tsx        — public
  (app)/layout.tsx             — shell (sidebar/topbar from roll)
  (app)/dashboard/page.tsx     — dashboard home
  (app)/{module}/page.tsx      — one route per nav module
```

Shell layout is a server component; interactive nav state (collapse, active) in a
small client component.

### 3. Componentization

| Prototype block | Component |
|-----------------|-----------|
| KPI card | `components/kpi-card.tsx` |
| Data table | `components/data-table.tsx` (generic, typed columns) |
| Status badge | `components/status-badge.tsx` |
| Empty/loading/error states | `components/states/*.tsx` |
| Charts | `components/charts/*.tsx` — keep inline SVG or add a lib only if data warrants. **Recharts 3.x only** (not 2.x — old lines pulled vulnerable lodash). **3.0.2+:** keep default `accessibilityLayer`; re-run keyboard chart checks in Phase 6. **3.11+** (prefer **3.11.3+** for keyboard/a11y fixes): wrap the app (or chart subtree) in `RechartsThemeProvider` — map `--viz-*` / dashboard tokens onto `graphicalItems`, use `autoTheme` when the roll is switchable dark ([theming](https://recharts.github.io/en-US/guide/theming/)). Multi-series charts: add pattern fills or symbol dots so series meet WCAG 1.4.1 without color alone ([patterns](https://recharts.github.io/en-US/guide/patterns/)). If you render **Sankey** from user-supplied graphs, stay on **3.9.2+** ([release](https://github.com/recharts/recharts/releases/tag/v3.9.2)). Follow `references/dataviz.md` for visible summaries and table alternatives |

Every component keeps reading tokens — no hardcoded values introduced in migration.

### 4. Auth

- **Next.js 16+:** use `proxy.ts` (formerly `middleware.ts`) only for fast optimistic
  redirects (e.g. missing session cookie). **Authorize in `(app)` layouts or pages**
  with a validated session (`auth()` / `auth.api.getSession({ headers: await headers() })`)
  — proxy alone is not sufficient ([Better Auth resource protection](https://authjs.dev/getting-started/migrate-to-better-auth#5-protecting-resources),
  [Next.js proxy](https://nextjs.org/docs/app/getting-started/proxy)).
- Login page reuses the prototype's archetype and states; wire to the chosen provider
- Session-aware shell (user card, sign out)

### 5. Data layer

- Replace inline fake data with typed fetchers; keep the fake-data module as
  fixtures for development and tests
- Loading states: `loading.tsx` with the skeleton components (geometry preserved)
- Error states: `error.tsx` per route group

### 6. States in production

The four designed states map to framework primitives:

| State | Next.js primitive |
|-------|-------------------|
| Loading | `loading.tsx` / Suspense fallback (skeletons) |
| Error | `error.tsx` boundary |
| Empty | conditional in page component (designed empty state) |
| Success feedback | toast provider (aria-live) |

### 7. Every API route gets a UI

If you create `app/api/{x}/route.ts`, there must be a page or component consuming
it — no orphan endpoints.

### 8. Verify production build

- [ ] `next` at **16.5.2+** or **15.5.31+** (not 14.x)
- [ ] `npm run build` clean
- [ ] Auth flow works end-to-end (login → dashboard → sign out)
- [ ] Phase 6 verification re-run on built app
- [ ] Lighthouse: accessibility ≥ 95 on login and dashboard
- [ ] Bundle: no chart library unless charts demanded it (`next build --analyze`
      on Next.js 16.5+ to confirm —
      [Next.js 16.5](https://nextjs.org/blog/next-16-5))

## Do not migrate blindly

- Re-evaluate prototype JS for React (IntersectionObserver hooks, no document queries)
- Native `<dialog>` still fine in React — keep it
- Hydration safety: no `window` branches in first render; gate with `useEffect` flag
