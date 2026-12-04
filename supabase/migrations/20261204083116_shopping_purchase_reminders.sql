-- Optional one-off reminder belongs to the shopping entry, not to stock.
alter table public.shopping_entries add column purchase_remind_at timestamptz;
create index shopping_pending_purchase_reminder_idx
  on public.shopping_entries (household_id, purchase_remind_at)
  where not checked and purchase_remind_at is not null;
