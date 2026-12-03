-- Reserve requests atomically, including a shared project limit for guest sessions.
create table public.assistant_request_counts (
  day date not null,
  bucket text not null,
  count integer not null,
  primary key (day, bucket)
);
alter table public.assistant_request_counts enable row level security;
revoke all on public.assistant_request_counts from anon, authenticated;
grant select, insert, update, delete on public.assistant_request_counts to service_role;

create function public.reserve_assistant_request(target uuid)
returns boolean
language plpgsql set search_path = ''
as $$
declare d date := (now() at time zone 'UTC')::date;
begin
  insert into public.assistant_request_counts as c values (d, target::text, 1)
  on conflict on constraint assistant_request_counts_pkey do update set count = c.count + 1 where c.count < 12;
  if not found then return false; end if;
  insert into public.assistant_request_counts as c values (d, 'global', 1)
  on conflict on constraint assistant_request_counts_pkey do update set count = c.count + 1 where c.count < 100;
  if not found then return false; end if;
  delete from public.assistant_request_counts where day < d - 7;
  return true;
end;
$$;
revoke all on function public.reserve_assistant_request(uuid) from public, anon, authenticated;
grant execute on function public.reserve_assistant_request(uuid) to service_role;
