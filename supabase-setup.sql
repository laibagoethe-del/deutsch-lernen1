-- Deutsch Lernen: database setup for Supabase
-- Run this whole file once in Supabase: SQL Editor -> New query -> paste -> Run.

-- 1. Admin list ---------------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

drop policy if exists "admins read own row" on public.admins;
create policy "admins read own row" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- 2. Lessons ------------------------------------------------------------------
create table if not exists public.chapters (
  id         text primary key,
  level      text not null check (level in ('A1', 'A2', 'B1', 'B2')),
  position   int  not null default 0,
  title      text not null,
  sub        text not null default '',
  intro      text not null default '',
  ex         jsonb not null default '[]'::jsonb,
  vocab      jsonb not null default '[]'::jsonb,
  hw         jsonb not null default '[]'::jsonb,
  mcq        jsonb not null default '[]'::jsonb,
  published  boolean not null default true,
  updated_at timestamptz not null default now()
);
alter table public.chapters enable row level security;

drop policy if exists "read published chapters" on public.chapters;
create policy "read published chapters" on public.chapters
  for select using (published or public.is_admin());

drop policy if exists "admin insert chapters" on public.chapters;
create policy "admin insert chapters" on public.chapters
  for insert to authenticated with check (public.is_admin());

drop policy if exists "admin update chapters" on public.chapters;
create policy "admin update chapters" on public.chapters
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin delete chapters" on public.chapters;
create policy "admin delete chapters" on public.chapters
  for delete to authenticated using (public.is_admin());

-- 3. Announcements ------------------------------------------------------------
create table if not exists public.announcements (
  id         bigint generated always as identity primary key,
  message    text not null check (length(message) <= 500),
  link_text  text,
  link_url   text,
  active     boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.announcements enable row level security;

drop policy if exists "read active announcements" on public.announcements;
create policy "read active announcements" on public.announcements
  for select using (active or public.is_admin());

drop policy if exists "admin insert announcements" on public.announcements;
create policy "admin insert announcements" on public.announcements
  for insert to authenticated with check (public.is_admin());

drop policy if exists "admin update announcements" on public.announcements;
create policy "admin update announcements" on public.announcements
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin delete announcements" on public.announcements;
create policy "admin delete announcements" on public.announcements
  for delete to authenticated using (public.is_admin());

-- 4. Anonymous usage events ---------------------------------------------------
-- No names, emails or IP addresses are stored: only a random id per browser.
create table if not exists public.events (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  session_id text not null check (length(session_id) <= 64),
  type       text not null check (type in ('visit', 'chapter_view', 'homework', 'test', 'leveltest')),
  chapter_id text check (chapter_id is null or length(chapter_id) <= 40),
  level      text check (level is null or length(level) <= 4),
  score      int  check (score is null or (score >= 0 and score <= 100)),
  device     text check (device is null or length(device) <= 12)
);
alter table public.events enable row level security;
create index if not exists events_created_idx on public.events (created_at);
create index if not exists events_type_idx on public.events (type, created_at);

drop policy if exists "anyone can log events" on public.events;
create policy "anyone can log events" on public.events
  for insert to anon, authenticated with check (true);

drop policy if exists "admin read events" on public.events;
create policy "admin read events" on public.events
  for select to authenticated using (public.is_admin());

-- 5. Dashboard statistics (admins only) ---------------------------------------
create or replace function public.admin_stats(days int default 30)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  since timestamptz := now() - make_interval(days => greatest(days, 1));
  result jsonb;
begin
  if not public.is_admin() then
    raise exception 'not allowed';
  end if;

  select jsonb_build_object(
    'visits',        (select count(*) from events where type = 'visit' and created_at >= since),
    'visitors',      (select count(distinct session_id) from events where created_at >= since),
    'chapter_views', (select count(*) from events where type = 'chapter_view' and created_at >= since),
    'submissions',   (select count(*) from events where type in ('homework', 'test', 'leveltest') and created_at >= since),
    'by_day', coalesce((
      select jsonb_agg(t order by t.day) from (
        select to_char(date_trunc('day', created_at), 'YYYY-MM-DD') as day,
               count(*) filter (where type = 'visit') as visits,
               count(distinct session_id) as visitors
        from events where created_at >= since group by 1
      ) t), '[]'::jsonb),
    'top_chapters', coalesce((
      select jsonb_agg(t order by t.views desc) from (
        select chapter_id, count(*) as views
        from events where type = 'chapter_view' and created_at >= since
        group by 1 order by 2 desc limit 10
      ) t), '[]'::jsonb),
    'devices', coalesce((
      select jsonb_agg(t order by t.visitors desc) from (
        select coalesce(device, 'unknown') as device, count(distinct session_id) as visitors
        from events where created_at >= since group by 1
      ) t), '[]'::jsonb),
    'scores', coalesce((
      select jsonb_agg(t order by t.chapter_id, t.type) from (
        select chapter_id, type, count(*) as attempts, round(avg(score))::int as avg_score
        from events
        where type in ('homework', 'test', 'leveltest') and score is not null and created_at >= since
        group by 1, 2
      ) t), '[]'::jsonb)
  ) into result;

  return result;
end;
$$;

revoke all on function public.admin_stats(int) from public, anon;
grant execute on function public.admin_stats(int) to authenticated;

-- 6. Table permissions (row level security above still decides what is allowed) -
grant usage on schema public to anon, authenticated;
grant select on public.chapters, public.announcements to anon, authenticated;
grant insert, update, delete on public.chapters, public.announcements to authenticated;
grant insert on public.events to anon, authenticated;
grant select on public.events to authenticated;
grant select on public.admins to authenticated;

-- 7. Security hardening (safe to run again on an existing project) ----------

-- 7a. Input constraints (stop bad or oversized data)
alter table public.chapters drop constraint if exists chapters_id_format;
alter table public.chapters add constraint chapters_id_format check (id ~ '^[a-z0-9][a-z0-9-]{0,38}$');
alter table public.chapters drop constraint if exists chapters_sizes;
alter table public.chapters add constraint chapters_sizes check (
  length(title) <= 200 and length(sub) <= 300 and length(intro) <= 60000
  and jsonb_typeof(ex) = 'array' and jsonb_typeof(vocab) = 'array'
  and jsonb_typeof(hw) = 'array' and jsonb_typeof(mcq) = 'array'
  and length(ex::text) <= 60000 and length(vocab::text) <= 60000
  and length(hw::text) <= 60000 and length(mcq::text) <= 60000
);
alter table public.announcements drop constraint if exists announcements_link_safe;
alter table public.announcements add constraint announcements_link_safe check (
  (link_url is null or (link_url ~* '^https?://' and length(link_url) <= 500))
  and (link_text is null or length(link_text) <= 100)
);
alter table public.events drop constraint if exists events_session_format;
alter table public.events add constraint events_session_format check (session_id ~ '^s[a-z0-9]{6,40}$') not valid;

-- 7b. Flood protection for the public events table.
-- Per browser: at most 120 events per 10 minutes. Whole site: at most 600 events
-- per minute. Anything above is silently rejected (analytics only, never lessons).
create index if not exists events_session_idx on public.events (session_id, created_at);

create or replace function public.events_guard()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (select count(*) from events where session_id = new.session_id and created_at > now() - interval '10 minutes') >= 120 then
    raise exception 'rate limit';
  end if;
  if (select count(*) from events where created_at > now() - interval '1 minute') >= 600 then
    raise exception 'rate limit';
  end if;
  return new;
end;
$$;

drop trigger if exists events_guard_trg on public.events;
create trigger events_guard_trg before insert on public.events
  for each row execute function public.events_guard();

-- 7c. Managing several admins from the admin panel -----------------------------
create or replace function public.admin_list()
returns table (user_id uuid, email text, created_at timestamptz)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return query
    select a.user_id, u.email::text, u.created_at
    from public.admins a join auth.users u on u.id = a.user_id
    order by u.created_at;
end;
$$;

create or replace function public.admin_add(p_email text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare uid uuid;
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  select id into uid from auth.users where lower(email) = lower(trim(p_email)) limit 1;
  if uid is null then
    raise exception 'No user with this email. Create the user first in Supabase: Authentication > Users.';
  end if;
  insert into public.admins (user_id) values (uid) on conflict do nothing;
end;
$$;

create or replace function public.admin_remove(p_user uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  if p_user = auth.uid() then raise exception 'You cannot remove yourself.'; end if;
  delete from public.admins where user_id = p_user;
end;
$$;

-- 7d. Delete old analytics data (keeps the free database small)
create or replace function public.admin_purge_events(p_days int)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare n bigint;
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  if p_days < 1 then raise exception 'days must be at least 1'; end if;
  delete from public.events where created_at < now() - make_interval(days => p_days);
  get diagnostics n = row_count;
  return n;
end;
$$;

revoke all on function public.admin_list() from public, anon;
revoke all on function public.admin_add(text) from public, anon;
revoke all on function public.admin_remove(uuid) from public, anon;
revoke all on function public.admin_purge_events(int) from public, anon;
grant execute on function public.admin_list() to authenticated;
grant execute on function public.admin_add(text) to authenticated;
grant execute on function public.admin_remove(uuid) to authenticated;
grant execute on function public.admin_purge_events(int) to authenticated;

-- 8. Make yourself the admin --------------------------------------------------
-- First create your login: Supabase -> Authentication -> Users -> Add user
-- (enter email + password and tick "Auto Confirm User"). Then run this line
-- with YOUR email:
--
-- insert into public.admins (user_id)
-- select id from auth.users where email = 'YOUR_EMAIL_HERE';
