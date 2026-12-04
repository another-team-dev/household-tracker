alter table public.user_settings
  drop constraint user_settings_language_check,
  add constraint user_settings_language_check check (language in ('en', 'ko', 'ru'));
