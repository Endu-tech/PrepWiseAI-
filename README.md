# PrepWise AI — Endex build

The same study-planner app as `waga`, rebuilt with a different visual
identity: a dark dashboard with a circular countdown ring instead of
waga's light "index card" look. Same robust backend pattern underneath —
structured day-by-day plans, server-only Supabase access, and clear error
messages instead of generic ones.

## What's different from `waga`

- **Visual design**: dark "mission control" dashboard, Space Grotesk +
  Inter + IBM Plex Mono fonts, a circular countdown ring as the signature
  element, schedule rendered as a connected vertical timeline instead of
  a stack of index cards.
- **Database table**: `endex_plans`, separate from waga's `study_plans`,
  even though both point at the same Supabase project.
- **Groq client**: plain `fetch` instead of the `groq-sdk` package (one
  fewer dependency, same result) — matches how `waga` calls Groq.

## Setup

### 1. Install

```bash
npm install
```

### 2. Create the table

Same Supabase project as `waga` — just run `supabase-schema.sql` once in
the **SQL Editor** to add the `endex_plans` table alongside it.

### 3. Fill in `.env.local`

`SUPABASE_URL` is already filled in (same project as waga). You still need:

```
GROQ_API_KEY=...                  # reuse your waga key, or get a new one
SUPABASE_SERVICE_ROLE_KEY=...     # reuse the same service_role key from waga
```

### 4. Run it

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

Same shape as `waga` — `app/`, `components/`, `lib/`, `types/` — with the
UI components swapped for the dark dashboard versions and `lib/groq.ts` /
`lib/supabaseAdmin.ts` / `lib/errors.ts` carried over unchanged (same
hardening: IPv4-first DNS to avoid the Windows "fetch failed" issue, and
upfront validation of `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` so
misconfigured env vars fail with a clear message instead of a cryptic
network error).
