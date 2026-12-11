// The assistant's HTTP entry point. The same file runs in two places:
//   - on your own computer (development):
//       deno run --allow-net --allow-env --allow-read --env-file=.env supabase/functions/assistant/index.ts
//     PORT is set in .env, so it listens on 127.0.0.1 only and skips the Supabase checks.
//   - on Supabase, as the Edge Function "assistant" (PORT is not set). There it checks the user's
//     session and household membership, loads the household's items from the database, and
//     counts the request against the daily budget before calling the AI.
// The AI key is read here, on the server side, and is never sent to the browser.
import { createClient } from 'npm:@supabase/supabase-js@2.95.3';
// @ts-ignore: a plain JavaScript module, shared with the Node unit tests
import { handle } from './logic.js';

const env = () => ({
  AI_API_KEY: Deno.env.get('AI_API_KEY') ?? '',
  AI_BASE_URL: Deno.env.get('AI_BASE_URL') ?? '',
  AI_MODEL: Deno.env.get('AI_MODEL') ?? '',
  AI_AUTH_HEADER: Deno.env.get('AI_AUTH_HEADER') ?? '',
});

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, x-client-info, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store',
};
const respond = (data: unknown, status = 200) => Response.json(data, { status, headers });
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
// A 1600px JPEG from the app is well under 1 MB of base64; logic.js still caps the image itself.
const MAX_BODY = 9_000_000;

async function readBody(req: Request) {
  const raw = await req.text();
  if (raw.length > MAX_BODY) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

// ---------- local development: no Supabase checks, items come from the app ----------

async function serveLocal(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response('ok', { headers });
  if (req.method !== 'POST') return respond({ error: 'Use POST' }, 405);
  const body = await readBody(req);
  if (!body) return respond({ error: 'Body must be JSON' }, 400);
  try {
    return respond(await handle(body, env()));
  } catch (e) {
    const err = e as Error & { status?: number };
    console.error(err.message); // shown in the terminal; never contains the key
    return respond({ error: err.message }, err.status ?? 500);
  }
}

// ---------- Supabase: session, household, budget, then the AI ----------

type Row = Record<string, unknown>;

async function serveSupabase(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response(null, { headers });
  if (req.method !== 'POST') return respond({ error: 'method' }, 405);
  const auth = req.headers.get('authorization') || '';
  if (!auth.startsWith('Bearer ')) return respond({ error: 'session' }, 401);
  const url = Deno.env.get('SUPABASE_URL')!;
  const options = { auth: { persistSession: false, autoRefreshToken: false } };
  // This client acts as the user, so row-level security limits every read to their own households.
  const sdk = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, { ...options, global: { headers: { Authorization: auth } } });
  const { data: { user } } = await sdk.auth.getUser(auth.slice(7));
  if (!user) return respond({ error: 'session' }, 401);

  const body = await readBody(req);
  if (!body || typeof body.householdId !== 'string' || !uuid.test(body.householdId)) return respond({ error: 'request' }, 400);
  const access = await sdk.from('household_members').select('household_id')
    .eq('household_id', body.householdId).eq('user_id', user.id).maybeSingle();
  if (!access.data || access.error) return respond({ error: 'forbidden' }, 403);
  if (!env().AI_API_KEY || !env().AI_BASE_URL || !env().AI_MODEL) return respond({ error: 'unavailable' }, 503);

  // The items the model may update are loaded here, not taken from the request.
  const [items, cats, shop] = await Promise.all([
    sdk.from('items').select('id,name,category_id,quantity,unit,printed_date,opened_on,after_opening_days')
      .eq('household_id', body.householdId).is('archived_at', null).order('updated_at', { ascending: false }).limit(80),
    sdk.from('categories').select('id,name').eq('household_id', body.householdId).limit(80),
    sdk.from('shopping_entries').select('id,name,quantity,purchase_remind_at').eq('household_id', body.householdId).eq('checked', false).limit(80),
  ]);
  if (items.error || cats.error || shop.error) return respond({ error: 'inventory' }, 502);
  // Reminders: the app says which items its Reminders screen shows (it works out the dates); the rows
  // themselves are read here, so only this household's items and shopping entries can be named.
  const asked = (Array.isArray(body.reminders) ? body.reminders : []).filter((r: Row) => r && typeof r.id === 'string' && uuid.test(r.id as string)).slice(0, 60) as Row[];
  const askedItems = asked.filter((r) => r.kind === 'item').map((r) => r.id as string);
  const due = askedItems.length
    ? await sdk.from('items').select('id,name').eq('household_id', body.householdId).is('archived_at', null).in('id', askedItems)
    : { data: [] as Row[], error: null };
  if (due.error) return respond({ error: 'inventory' }, 502);
  const hint = new Map(asked.map((r) => [r.id, r]));
  const reminders = [
    ...(due.data as Row[]).map((i) => ({ ...hint.get(i.id), id: i.id, kind: 'item', name: String(i.name) })),
    ...(shop.data as Row[]).filter((s) => s.purchase_remind_at).map((s) => ({ ...hint.get(s.id), id: s.id, kind: 'purchase', status: 'purchase', name: String(s.name) })),
  ];
  const catName = new Map((cats.data as Row[]).map((c) => [c.id, c.name]));
  const context = {
    categories: (cats.data as Row[]).map((c) => String(c.name)),
    shopping: (shop.data as Row[]).map((s) => ({ id: String(s.id), name: String(s.name), quantity: Number(s.quantity) })),
    reminders,
    items: (items.data as Row[]).map(({ category_id, ...i }) => ({ ...i, category: catName.get(category_id) ?? null })),
  };

  const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, options);
  const budget = await admin.rpc('reserve_assistant_request', { target: user.id });
  if (budget.error) return respond({ error: 'unavailable' }, 503);
  if (!budget.data) return respond({ error: 'limit' }, 429);

  try {
    return respond(await handle(body, env(), fetch, context));
  } catch (e) {
    const err = e as Error & { status?: number; providerStatus?: number | string };
    console.error(err.message); // Supabase function logs; never contains the key
    if (err.status === 400) return respond({ error: 'request' }, 400);
    // A short reason the app can explain; the details stay in the logs.
    const p = err.providerStatus;
    const reason = p === 429 ? 'provider_limit' : p === 'timeout' ? 'provider_timeout' : p === 401 || p === 403 ? 'provider_key' : 'provider';
    return respond({ error: reason }, 502);
  }
}

const port = Number(Deno.env.get('PORT') || 0);
if (port) {
  // Listening on 127.0.0.1 only means other devices on the same Wi-Fi cannot use your key through this server.
  const missing = Object.entries(env()).filter(([k, v]) => !v && k !== 'AI_AUTH_HEADER').map(([k]) => k);
  if (missing.length) console.warn('⚠ .env is missing: ' + missing.join(', '));
  Deno.serve({ port, hostname: '127.0.0.1', onListen: () => console.log(`Assistant is running on http://localhost:${port}  (model: ${env().AI_MODEL || '?'})`) }, serveLocal);
} else {
  Deno.serve(serveSupabase);
}
