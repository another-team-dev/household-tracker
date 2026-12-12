-- Raise the assistant's daily budget before the class of 14 Dec, where many people try the app at once:
-- 30 requests per user and 600 for the whole project (was 12 and 100). Nothing else changes.
-- Applied to the live database on 2026-12-13 (KST) through the SQL editor; this file keeps the repository in step.
create or replace function public.reserve_assistant_request(target uuid)
returns boolean
language plpgsql set search_path = ''
as $$
declare d date := (now() at time zone 'UTC')::date;
begin
  insert into public.assistant_request_counts as c values (d, target::text, 1)
  on conflict on constraint assistant_request_counts_pkey do update set count = c.count + 1 where c.count < 30;
  if not found then return false; end if;
  insert into public.assistant_request_counts as c values (d, 'global', 1)
  on conflict on constraint assistant_request_counts_pkey do update set count = c.count + 1 where c.count < 600;
  if not found then return false; end if;
  delete from public.assistant_request_counts where day < d - 7;
  return true;
end;
$$;
revoke all on function public.reserve_assistant_request(uuid) from public, anon, authenticated;
grant execute on function public.reserve_assistant_request(uuid) to service_role;
