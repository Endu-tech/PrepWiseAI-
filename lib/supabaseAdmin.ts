import { createClient } from '@supabase/supabase-js';
import dns from 'node:dns';

// Node's fetch sometimes resolves hostnames to IPv6 first, which fails on
// networks (common on Windows) where IPv6 routing is broken or blocked.
// Forcing IPv4 first avoids the resulting "TypeError: fetch failed" when
// calling Supabase.
dns.setDefaultResultOrder('ipv4first');

/**
 * Server-only Supabase client. Uses the service_role key so it bypasses
 * Row Level Security — this file must never be imported from a Client
 * Component or shipped to the browser. Next.js API routes (app/api/**)
 * are the only place this should be called from.
 */
export function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !key) {
    throw new Error(
      'Supabase is not configured. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to .env.local.'
    );
  }

  if (url.includes('your-project') || !/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(url)) {
    throw new Error(
      `SUPABASE_URL doesn't look like a real Supabase project URL ("${url}"). Copy it again from Project Settings → API — it should look like https://xxxxxxxxxxxx.supabase.co with no trailing path or extra characters.`
    );
  }

  if (key.includes('your_supabase')) {
    throw new Error(
      'SUPABASE_SERVICE_ROLE_KEY is still the placeholder value. Paste your real service_role key from Project Settings → API.'
    );
  }

  return createClient(url, key, {
    auth: { persistSession: false },
  });
}
