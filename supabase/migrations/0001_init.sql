-- Guestbook table for the 3D website
create table if not exists public.guestbook (
  id bigint generated always as identity primary key,
  name text not null default 'Visitor' check (char_length(name) <= 50),
  message text not null check (char_length(message) between 1 and 200),
  created_at timestamptz not null default now()
);

alter table public.guestbook enable row level security;

create policy "Anyone can read guestbook"
  on public.guestbook for select
  using (true);

create policy "Anyone can post to guestbook"
  on public.guestbook for insert
  with check (true);
