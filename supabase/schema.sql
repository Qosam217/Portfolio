-- ============================================================================
-- Personal CV Portfolio — Supabase Storage & Optional Analytics Schema
-- Run this in Supabase SQL Editor after creating your project.
-- ============================================================================

-- 1. Create public bucket for portfolio media (videos, portraits, thumbnails, CV PDF)
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

-- Allow public read-only access to files in portfolio-media
drop policy if exists "Public read access for portfolio media" on storage.objects;
create policy "Public read access for portfolio media"
on storage.objects
for select
to public
using (bucket_id = 'portfolio-media');

-- 2. Optional lightweight event tracking table (no PII, insert-only for anon)
-- Enable in frontend by setting VITE_ENABLE_ANALYTICS=true
create table if not exists public.portfolio_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (event_type in ('cv_download', 'project_view')),
  target_id text,
  created_at timestamptz not null default now()
);

alter table public.portfolio_events enable row level security;

drop policy if exists "Allow anonymous insert of portfolio events" on public.portfolio_events;
create policy "Allow anonymous insert of portfolio events"
on public.portfolio_events
for insert
to anon
with check (event_type in ('cv_download', 'project_view'));
