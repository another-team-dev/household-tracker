-- Private delivery ledger. Claiming an occurrence per subscription prevents overlapping
-- scheduler runs from sending the same reminder. Expired claims can be retried.
create table public.push_deliveries (
  subscription_id uuid not null references public.push_subscriptions (id) on delete cascade,
  source_key text not null,
  occurrence timestamptz not null,
  claimed_at timestamptz not null default now(),
  attempts integer not null default 1,
  finished_at timestamptz,
  primary key (subscription_id, source_key, occurrence)
);
alter table public.push_deliveries enable row level security;
revoke all on public.push_deliveries from anon, authenticated;
grant select, insert, update, delete on public.push_deliveries to service_role;
grant select on public.households, public.household_members, public.items, public.reminder_rules,
  public.shopping_entries to service_role;
grant select, delete on public.push_subscriptions to service_role;

-- Return at most the latest due occurrence for each rule. Do not backfill pre-subscription
-- reminders or fan out an old backlog. One-off purchase reminders have their own source key.
create function public.claim_push_reminders(batch_size integer default 50)
returns table (subscription_id uuid, source_key text, occurrence timestamptz, endpoint text,
  p256dh text, auth_key text, title text, target text, event_kind text, language text)
language sql set search_path = ''
as $$
with bases as (
  select i.household_id, i.id, i.name, i.created_at, i.snoozed_until, r.id as rule_id, r.created_at as rule_created_at,
    case r.anchor
      when 'fixed' then r.fixed_at
      when 'opened' then ((i.opened_on + r.at_time) at time zone h.timezone)
        + r.offset_amount * case r.offset_unit when 'minutes' then interval '1 minute' when 'hours' then interval '1 hour'
          when 'weeks' then interval '7 days' else interval '1 day' end
      else ((i.due_date + r.at_time) at time zone h.timezone)
        - r.offset_amount * case r.offset_unit when 'minutes' then interval '1 minute' when 'hours' then interval '1 hour'
          when 'weeks' then interval '7 days' else interval '1 day' end
    end as first_at,
    r.repeat_every_amount * case r.repeat_every_unit when 'minutes' then 60 when 'hours' then 3600
      when 'weeks' then 604800 else 86400 end as repeat_seconds,
    r.repeat_count
  from public.items i
  join public.households h on h.id = i.household_id
  join public.reminder_rules r on r.household_id = i.household_id and
    (r.item_id = i.id or (r.item_id is null and (r.applies_from is null or i.created_at >= r.applies_from)
      and not exists (select 1 from public.reminder_rules custom where custom.item_id = i.id)))
  where i.archived_at is null and i.quantity > 0 and r.enabled
), repeats as (
  select b.*, case when repeat_seconds > 0 then
    least(floor(extract(epoch from (now() - first_at)) / repeat_seconds), coalesce(repeat_count, 2147483647))
    else 0 end as whole_repeats
  from bases b where first_at <= now()
), events as (
  select household_id, name, 'rule:' || id::text || ':' || rule_id::text as source_key, 'item/' || id::text as target,
    greatest(first_at + coalesce(whole_repeats * repeat_seconds, 0)::double precision * interval '1 second', snoozed_until) as event_at,
    greatest(created_at, rule_created_at) as created_at, 'expiry'::text as kind
  from repeats
  where snoozed_until is null or snoozed_until <= now()
  union all
  select household_id, name, 'shop:' || id::text, 'shopping', purchase_remind_at, created_at, 'purchase'
  from public.shopping_entries where not checked and purchase_remind_at <= now()
), pending as (
  select s.id as sub_id, e.source_key, e.event_at, s.endpoint, s.p256dh, s.auth_key, e.name, e.target, e.kind,
    coalesce(k.language, 'en') as language
  from events e
  join public.household_members m using (household_id)
  join public.push_subscriptions s on s.user_id = m.user_id
  left join public.user_settings k on k.user_id = m.user_id
  left join public.push_deliveries d on d.subscription_id = s.id and d.source_key = e.source_key and d.occurrence = e.event_at
  where e.event_at >= greatest(now() - interval '1 day', e.created_at, s.created_at)
    and (d.subscription_id is null or (d.finished_at is null and d.attempts < 3 and d.claimed_at < now() - interval '5 minutes'))
  order by e.event_at, s.id, e.source_key
  limit greatest(1, least(coalesce(batch_size, 50), 100))
), claimed as (
  insert into public.push_deliveries as d (subscription_id, source_key, occurrence)
  select p.sub_id, p.source_key, p.event_at from pending p
  on conflict on constraint push_deliveries_pkey do update
    set claimed_at = now(), attempts = d.attempts + 1
    where d.finished_at is null and d.attempts < 3 and d.claimed_at < now() - interval '5 minutes'
  returning d.subscription_id, d.source_key, d.occurrence
)
select p.sub_id, p.source_key, p.event_at, p.endpoint, p.p256dh, p.auth_key, p.name, p.target, p.kind, p.language
from pending p join claimed c on c.subscription_id = p.sub_id and c.source_key = p.source_key and c.occurrence = p.event_at;
$$;
grant select on public.user_settings to service_role;
revoke all on function public.claim_push_reminders(integer) from public, anon, authenticated;
grant execute on function public.claim_push_reminders(integer) to service_role;

create index push_deliveries_occurrence_idx on public.push_deliveries (occurrence);
