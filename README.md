# PrepWise AI

PrepWise AI generates a personalized, day-by-day study schedule for any subject and exam date. A student enters their subject, the topics they need to cover, and their exam date; the app uses an LLM to build a structured study plan and saves it for later reference.

## How it works

1. The user fills out a form with a subject, a list of topics, and an exam date.
2. The form submits to a Next.js API route, which sends a prompt to Groq's LLM API to generate a day-by-day schedule.
3. The generated plan is saved to a Supabase table (`plans`).
4. The user is redirected to a page that lists their saved plans.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Groq SDK](https://console.groq.com/docs) for LLM-generated study schedules
- [Supabase](https://supabase.com/) for storing generated plans

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root:

```dotenv
# ---- LLM (Groq) ----
# Get a free key from https://console.groq.com/keys
GROQ_API_KEY=your_groq_api_key

# Optional override — see https://console.groq.com/docs/models for current model names
GROQ_MODEL=llama-3.3-70b-versatile

# ---- Supabase ----
# Project Settings -> API in your Supabase dashboard
SUPABASE_URL=https://your-project-ref.supabase.co

# Use the "service_role" key, NOT the anon/public key — this app never
# exposes a Supabase key to the browser, only to server-side API routes.
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

> **Important:** `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` must come from the *same* Supabase project. Copy both fresh from your project's Settings → API page — mixing keys/URLs from different projects causes an "Invalid API key" error.
>
> The service role key bypasses Row Level Security and must never be prefixed with `NEXT_PUBLIC_` or referenced from any client-side code.

### 3. Run the dev server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

### 4. Build for production

```bash
npm run build
npm start
```

## Deployment

This project is set up to deploy on [Netlify](https://www.netlify.com/), which auto-detects Next.js via `@netlify/plugin-nextjs`.

1. Push the repo to GitHub/GitLab/Bitbucket and import it in the Netlify dashboard, **or** deploy manually with the Netlify CLI:
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify link
   netlify deploy --build --prod
   ```
2. Add the same environment variables from `.env.local` to your Netlify site (Site settings → Environment variables, or `netlify env:set`). Local `.env.local` values are never deployed automatically.
3. Note: Next.js API routes run as serverless functions on Netlify with a 10-second timeout on the free tier (26 seconds on paid plans). Slow LLM responses can hit this limit.

## Troubleshooting

- **"Invalid API key" from Supabase** — your `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are from different projects, or the key was copied incorrectly. Re-copy both from the same project's API settings page.
- **Generic 500 errors with no detail in the browser console** — check your terminal (where `next dev` is running) for the actual server-side error; the browser console only shows that *a* failure happened, not why.
- **Changes to `.env.local` not taking effect** — restart `next dev`; environment variables are only read at server start.