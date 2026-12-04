-- A future installation is separate from the actual opening date.
alter table public.items add column planned_install_on date;
alter table public.items add constraint items_installation_requires_interval
  check (planned_install_on is null or (date_type = 'replaceBy' and interval_days is not null));
