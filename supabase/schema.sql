create table if not exists public.shows (
  id text primary key,
  title text not null,
  genre text not null,
  year int not null,
  description text not null,
  cover text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.episodes (
  id text primary key,
  show_id text not null references public.shows(id) on delete cascade,
  title text not null,
  episode_number int not null,
  video_url text not null,
  duration text not null,
  is_embed boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists episodes_show_id_idx on public.episodes(show_id);
create unique index if not exists episodes_show_episode_unique on public.episodes(show_id, episode_number);

alter table public.shows enable row level security;
alter table public.episodes enable row level security;

-- Public read policies
create policy if not exists "public read shows"
on public.shows for select
to anon, authenticated
using (true);

create policy if not exists "public read episodes"
on public.episodes for select
to anon, authenticated
using (true);

-- Basic write policies for authenticated users (MVP).
-- Tighten later to your specific admin email/user id.
create policy if not exists "auth insert shows"
on public.shows for insert
to authenticated
with check (true);

create policy if not exists "auth update shows"
on public.shows for update
to authenticated
using (true)
with check (true);

create policy if not exists "auth delete shows"
on public.shows for delete
to authenticated
using (true);

create policy if not exists "auth insert episodes"
on public.episodes for insert
to authenticated
with check (true);

create policy if not exists "auth update episodes"
on public.episodes for update
to authenticated
using (true)
with check (true);

create policy if not exists "auth delete episodes"
on public.episodes for delete
to authenticated
using (true);
