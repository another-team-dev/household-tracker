// The assistant's HTTP entry point. The same file runs in two places:
//   - on your own computer:  deno run --allow-net --allow-env --allow-read --env-file=.env supabase/functions/assistant/index.ts
//   - later on Supabase, as the Edge Function "assistant" (keys go in Edge Functions → Secrets).
// The API key is read here, on the server side, and is never sent to the browser.
// @ts-ignore: a plain JavaScript module, shared with the Node unit tests
import { handle } from './logic.js';

const env = () => ({
  AI_API_KEY: Deno.env.get('AI_API_KEY') ?? '',
  AI_BASE_URL: Deno.env.get('AI_BASE_URL') ?? '',
  AI_MODEL: Deno.env.get('AI_MODEL') ?? '',
  AI_AUTH_HEADER: Deno.env.get('AI_AUTH_HEADER') ?? '',
});

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8' } });

async function serve(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'Use POST' }, 405);
  let body: unknown;
  try { body = await req.json(); } catch { return json({ error: 'Body must be JSON' }, 400); }
  try {
    return json(await handle(body, env()));
  } catch (e) {
    const err = e as Error & { status?: number };
    console.error(err.message); // shown in the terminal (or the Supabase logs); never contains the key
    return json({ error: err.message }, err.status ?? 500);
  }
}

// PORT is set in .env for local runs. Listening on 127.0.0.1 only means other devices on the
// same Wi-Fi cannot use your key through this server. On Supabase, PORT is not set.
const port = Number(Deno.env.get('PORT') || 0);
if (port) {
  const missing = Object.entries(env()).filter(([k, v]) => !v && k !== 'AI_AUTH_HEADER').map(([k]) => k);
  if (missing.length) console.warn('⚠ .env is missing: ' + missing.join(', '));
  Deno.serve({ port, hostname: '127.0.0.1', onListen: () => console.log(`Assistant is running on http://localhost:${port}  (model: ${env().AI_MODEL || '?'})`) }, serve);
} else {
  Deno.serve(serve);
}
