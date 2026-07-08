# Production Conversion — Prototype to Next.js

When asked for production scope, migrate the approved `login.html` + `dashboard.html`
into Next.js App Router + Tailwind.

## Stack

- Next.js App Router (latest stable) — read `node_modules/next/dist/docs/` for
  current conventions before writing code
- Tailwind CSS v4, tokens in `globals.css` via `@theme`
- Auth: NextAuth/Auth.js or the client's provider — never roll your own password auth
- Data: typed API routes or server actions; Prisma if a database is in scope
- i18n: next-intl if bilingual; RTL via `dir` on `<html>`

## Migration steps

### 1. Tokens

Prototype `:root` block → `src/app/globals.css` `@theme`. Keep the exact same token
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
| Charts | `components/charts/*.tsx` — keep inline SVG or add a lib only if data warrants |

Every component keeps reading tokens — no hardcoded values introduced in migration.

### 4. Auth

- Middleware protects `(app)` routes
- Login page reuses the prototype's archetype and states; wire to real provider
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

- [ ] `npm run build` clean
- [ ] Auth flow works end-to-end (login → dashboard → sign out)
- [ ] Phase 6 verification re-run on built app
- [ ] Lighthouse: accessibility ≥ 95 on login and dashboard
- [ ] Bundle: no chart library unless charts demanded it

## Do not migrate blindly

- Re-evaluate prototype JS for React (IntersectionObserver hooks, no document queries)
- Native `<dialog>` still fine in React — keep it
- Hydration safety: no `window` branches in first render; gate with `useEffect` flag
