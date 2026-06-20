-- Run this once in the Supabase SQL editor (Project -> SQL Editor -> New query)
-- Uses its own table (endex_plans) so it doesn't collide with the
-- study_plans table from the waga project in the same Supabase project.

create extension if not exists pgcrypto;

create table if not exists endex_plans (
  id uuid primary key default gen_random_uuid(),
  subject text not null,
  topics text not null,
  exam_date date not null,
  plan jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists endex_plans_created_at_idx
  on endex_plans (created_at desc);

-- Row Level Security is enabled but no public policies are added on purpose.
-- This app only talks to Supabase through the service_role key on the
-- server (see lib/supabaseAdmin.ts), which bypasses RLS entirely.
alter table endex_plans enable row level security;
