-- Counts of what works and what fails in the app (errors, assistant outcomes, undo, first use, reminders on the device).
-- No item names, texts or photos: the app sends a kind and a few short technical values.
-- Nobody but the service role can read the table. The app can only add rows, through the function below.
create table public.app_events (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  user_id uuid references auth.users (id) on delete cascade,
  kind text not null check (kind ~ '^[a-z_]{1,30}$'),
  detail jsonb not null default '{}'::jsonb check (jsonb_typeof(detail) = 'object' and pg_column_size(detail) <= 1200),
  app_version text check (char_length(app_version) <= 20),
  lang text check (char_length(lang) <= 5),
  shell text check (shell in ('app', 'tab')),
  browser text check (char_length(browser) <= 40)
);
create index app_events_kind_at_idx on public.app_events (kind, at);
create index app_events_user_at_idx on public.app_events (user_id, at);
alter table public.app_events enable row level security;
revoke all on public.app_events from anon, authenticated;
grant select, insert, delete on public.app_events to service_role;

-- At most 20 rows per call and 500 per user per day; rows that do not fit the rules are skipped. Rows older than 90 days are removed.
create function public.log_app_events(events jsonb)
returns integer
language plpgsql security definer set search_path = ''
as $$
declare
  me uuid := auth.uid();
  so_far integer;
  added integer := 0;
  e jsonb;
begin
  if me is null or events is null or jsonb_typeof(events) <> 'array' then return 0; end if;
  select count(*) into so_far from public.app_events where user_id = me and at > now() - interval '1 day';
  for e in select value from jsonb_array_elements(events) limit 20 loop
    exit when so_far + added >= 500;
    if (e->>'kind') ~ '^[a-z_]{1,30}$'
       and jsonb_typeof(coalesce(e->'detail', '{}'::jsonb)) = 'object'
       and pg_column_size(coalesce(e->'detail', '{}'::jsonb)) <= 1200 then
      insert into public.app_events (user_id, kind, detail, app_version, lang, shell, browser)
      values (me, e->>'kind', coalesce(e->'detail', '{}'::jsonb), left(e->>'app_version', 20), left(e->>'lang', 5),
              case when e->>'shell' in ('app', 'tab') then e->>'shell' end, left(e->>'browser', 40));
      added := added + 1;
    end if;
  end loop;
  delete from public.app_events where at < now() - interval '90 days';
  return added;
end;
$$;
revoke all on function public.log_app_events(jsonb) from public, anon;
grant execute on function public.log_app_events(jsonb) to authenticated;
