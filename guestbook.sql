-- chiefnventures.com graffiti guestbook (run once in the Supabase SQL editor, project urkvmbesasulngyugoas)
-- Stores: the drawn tag, an optional message, the time. No email, no IP address.
-- A new tag is hidden. It shows on the site only after chief sets approved to true in the Table Editor.

-- A tag is {"l":[[letter, x, y, tilt, size, color], ...], "s":style, "w":wall}
create or replace function public.guestbook_tag_ok(t jsonb) returns boolean
language plpgsql immutable set search_path = '' as $$
declare e jsonb; i int; n numeric;
  lo numeric[] := array[0, 0, -45, 0.2, 0]; hi numeric[] := array[208, 104, 45, 1.6, 7];
begin
  if jsonb_typeof(t) is distinct from 'object' or (t - 'l' - 's' - 'w') <> '{}'::jsonb then return false; end if;
  if jsonb_typeof(t->'l') is distinct from 'array' or jsonb_typeof(t->'s') is distinct from 'number' or jsonb_typeof(t->'w') is distinct from 'number' then return false; end if;
  if (t->>'s') !~ '^[0-3]$' or (t->>'w') !~ '^[0-2]$' or jsonb_array_length(t->'l') not between 1 and 10 then return false; end if;
  for e in select * from jsonb_array_elements(t->'l') loop
    if jsonb_typeof(e) <> 'array' then return false; end if;
    if jsonb_array_length(e) <> 6 or jsonb_typeof(e->0) <> 'string' then return false; end if;
    if char_length(e->>0) <> 1 or (e->>0) !~ '^[[:alnum:]!?&.''*$#+-]$' then return false; end if;
    for i in 1..5 loop
      if jsonb_typeof(e->i) <> 'number' then return false; end if;
      n := (e->>i)::numeric;
      if n < lo[i] or n > hi[i] then return false; end if;
    end loop;
    if (e->>5) !~ '^[0-7]$' then return false; end if;
  end loop;
  return true;
end $$;

-- The word as it reads on the wall, left to right, for chief to read before approving. Letters stacked in a column are also given top to bottom
create or replace function public.guestbook_tag_name(t jsonb) returns text
language sql immutable set search_path = '' as $$
  select string_agg(e->>0, '' order by (e->>1)::numeric)
    || case when max((e->>2)::numeric) - min((e->>2)::numeric) > max((e->>1)::numeric) - min((e->>1)::numeric)
       then ' / down: ' || string_agg(e->>0, '' order by (e->>2)::numeric) else '' end
  from jsonb_array_elements(t->'l') e
$$;

create table public.guestbook (
  id bigint generated always as identity primary key,
  approved boolean not null default false,
  tag jsonb not null check (public.guestbook_tag_ok(tag)),
  name text generated always as (public.guestbook_tag_name(tag)) stored,
  message text not null default '' check (char_length(message) <= 60 and message !~ '[[:cntrl:]\u200B\u200E\u200F\u202A-\u202E\u2066-\u2069]'),
  created_at timestamptz not null default now()
);
create index guestbook_wall on public.guestbook (id desc) where approved;

-- Stops a flood: no new tags while 200 are waiting for approval
create or replace function public.guestbook_limit() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.guestbook where not approved) >= 200 then raise exception 'guestbook is full for now'; end if;
  return new;
end $$;
revoke all on function public.guestbook_limit() from public, anon, authenticated;
create trigger guestbook_limit before insert on public.guestbook for each row execute function public.guestbook_limit();

alter table public.guestbook enable row level security;
revoke all on public.guestbook from anon, authenticated;
grant insert (tag, message) on public.guestbook to anon;
grant select (id, tag, message, approved) on public.guestbook to anon;
create policy guestbook_add on public.guestbook for insert to anon with check (not approved);
create policy guestbook_wall on public.guestbook for select to anon using (approved);
-- Down: drop table public.guestbook; drop function public.guestbook_limit(), public.guestbook_tag_name(jsonb), public.guestbook_tag_ok(jsonb);
