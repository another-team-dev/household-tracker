# Web Push setup

Release the schema and function before publishing the frontend. The repository does not
contain production secrets. Leave `PUSH_PUBLIC_KEY` blank until the scheduler is ready;
the Reminders tab still works.

1. Apply the new SQL migrations to a staging Supabase project. Verify guest/membership access with two test users.
2. Generate a VAPID key pair (for example, `npx web-push@3.6.7 generate-vapid-keys --json`). Store
   `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, and `VAPID_SUBJECT` (an operator contact as a `mailto:` or HTTPS URL) in Edge Function secrets.
3. Generate a separate random scheduler secret of at least 32 characters and store it in
   Edge Function secrets as `PUSH_SCHEDULER_TOKEN` and in Vault as `ht_push_scheduler_token`.
   Store the Supabase project URL (no trailing slash) as `ht_project_url`. Deploy `send-reminders`.
4. Enable Supabase Cron and pg_net, then schedule the worker from the SQL editor. Keep the job
   and Vault values restricted to the project administrators.

```sql
select cron.schedule('household-web-push', '* * * * *', $job$
  select net.http_post(
    url := (select decrypted_secret from vault.decrypted_secrets where name = 'ht_project_url') || '/functions/v1/send-reminders',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'ht_push_scheduler_token')
    ),
    body := '{}'::jsonb
  );
$job$);
```

5. Set the matching public key in `app/js/config.js`. On Chrome/Android and on an iPhone/iPad
   with the web app added to the Home Screen, open More → Phone notifications and enable them.
   Schedule a near-term fixed item reminder and close the app. Verify one notification
   per occurrence and tap it to open the item. Builds with a shopping reminder editor
   can also verify the shopping-list notification.
   Confirm that archive, snooze, purchase completion, and unsubscribing suppress future notices.

The worker uses household-local times for the first occurrence. Repeat offsets are elapsed
time (a daily repeat is 24 hours). It processes at most 50 deliveries per minute, does not
backfill before device registration, and retries temporary failures up to three times within
a day. A lost provider response can be retried; the browser uses a stable notification tag.
A best-effort push transport is not an exact-time alarm. The scheduled job sends to enabled
devices of current household members, never to someone outside that household.
