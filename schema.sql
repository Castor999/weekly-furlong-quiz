-- Run this in the Supabase SQL Editor to enable a shared online leaderboard.
create table if not exists public.quiz_scores (
  id bigint generated always as identity primary key,
  player_name text not null check (char_length(player_name) between 1 and 18),
  score integer not null check (score between 0 and 100),
  played_on date not null default current_date,
  created_at timestamptz not null default now()
);

alter table public.quiz_scores enable row level security;

-- Public can read leaderboard scores.
create policy "Scores are publicly readable"
on public.quiz_scores for select
to anon
using (true);

-- Public can submit a score. Add server-side rate limiting and moderation
-- before opening the site widely; this starter policy is for initial testing.
create policy "Visitors can submit scores"
on public.quiz_scores for insert
to anon
with check (
  char_length(player_name) between 1 and 18
  and score between 0 and 100
);
