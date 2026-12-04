import webpush from 'npm:web-push@3.6.7';
import { createClient } from 'npm:@supabase/supabase-js@2.95.3';
import { timingSafeEqual } from 'node:crypto';
import { notificationFor, validPushEndpoint } from '../_shared/push.mjs';

type Delivery = {
  subscription_id: string; source_key: string; occurrence: string; endpoint: string;
  p256dh: string; auth_key: string; title: string; target: string; event_kind: string; language: string;
};
const encode = (s: string) => new TextEncoder().encode(s);
function authorized(request: Request, secret: string | undefined) {
  const a = encode(request.headers.get('authorization') ?? '');
  const b = encode('Bearer ' + secret);
  return Boolean(secret && secret.length >= 32 && a.length === b.length && timingSafeEqual(a, b));
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return new Response(null, { status: 405 });
  if (!authorized(req, Deno.env.get('PUSH_SCHEDULER_TOKEN'))) return new Response(null, { status: 401 });
  const subject = Deno.env.get('VAPID_SUBJECT'), publicKey = Deno.env.get('VAPID_PUBLIC_KEY'), privateKey = Deno.env.get('VAPID_PRIVATE_KEY');
  if (!subject || !publicKey || !privateKey) return Response.json({ error: 'Push configuration missing' }, { status: 503 });
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await admin.rpc('claim_push_reminders', { batch_size: 50 });
  if (error) { console.error('Reminder claim failed', error.code); return new Response(null, { status: 500 }); }
  const stats = { sent: 0, disabled: 0, retry: 0 };
  const deliver = async (row: Delivery) => {
    if (!validPushEndpoint(row.endpoint)) {
      const result = await admin.from('push_subscriptions').delete().eq('id', row.subscription_id);
      if (result.error) { stats.retry++; return; }
      stats.disabled++; return;
    }
    try {
      const details = webpush.generateRequestDetails({ endpoint: row.endpoint, keys: { p256dh: row.p256dh, auth: row.auth_key } },
        JSON.stringify(notificationFor(row)), { TTL: 3600, vapidDetails: { subject, publicKey, privateKey } });
      const response = await fetch(details.endpoint, { method: 'POST', headers: details.headers as Record<string, string>,
        body: new Uint8Array(details.body), redirect: 'error', signal: AbortSignal.timeout(8000) });
      await response.body?.cancel();
      if ([404, 410].includes(response.status)) {
        const result = await admin.from('push_subscriptions').delete().eq('id', row.subscription_id);
        if (result.error) throw new Error('Subscription cleanup');
        stats.disabled++;
      } else if (response.ok) {
        const result = await admin.from('push_deliveries').update({ finished_at: new Date().toISOString() })
          .eq('subscription_id', row.subscription_id).eq('source_key', row.source_key).eq('occurrence', row.occurrence);
        if (result.error) throw new Error('Delivery receipt');
        stats.sent++;
      } else stats.retry++;
    } catch { stats.retry++; }
  };
  const jobs = (data ?? []) as Delivery[];
  for (let n = 0; n < jobs.length; n += 10) await Promise.all(jobs.slice(n, n + 10).map(deliver));
  const cleanup = await admin.from('push_deliveries').delete().lt('occurrence', new Date(Date.now() - 7 * 864e5).toISOString());
  if (cleanup.error) console.warn('Reminder ledger cleanup failed', cleanup.error.code);
  console.info('Reminder delivery', stats); // Do not log users, subscriptions, or payloads.
  return Response.json(stats);
});
