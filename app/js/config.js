// Public by design: the publishable key only works together with the
// row-level security rules in supabase/migrations. Never put a secret key here.
export const SUPABASE_URL = 'https://dafoowdybpgyuxzodgir.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_zplrSxfs8yHNX-lvtnKyGQ_nbgdcSbt';

// Public VAPID key only. The matching private key belongs in Edge Function secrets.
export const PUSH_PUBLIC_KEY = 'BPE5sSjsI9H53Gp_krSOcNzCYxQWh2iTP83N_-VjW-TUQ5DEwawHFMWBlmS_qQZ0vjDrDxlL2creQxUZeJdEvs4';

// The real AI assistant stays off on the published site until the checks in
// docs/assistant-setup.md pass (dates from real phone photos, saving to Supabase,
// POSTECH reachable from the Supabase function). Until then the chat plays the examples.
export const LIVE_ASSISTANT = false;

// Where the assistant runs. The AI key is never in the browser; it lives on the server side.
//   published site:  the Supabase Edge Function, only when LIVE_ASSISTANT is true
//   localhost, for developers (fixed choices, no free-form URLs):
//     ?ai=local     the Deno server on this computer (http://localhost:8787, key in your .env);
//                   works with ?mock data or with the real Supabase data
//     ?ai=supabase  the deployed Edge Function, with the real Supabase data (not with ?mock)
//     ?mock&assistant  in-page sample answers, no AI at all (UI tests)
const params = new URLSearchParams(location.search);
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
const MOCK = params.has('mock');
export const LOCAL_ASSISTANT_URL = 'http://localhost:8787';
export const ASSISTANT_TARGET =
  LOCAL && params.get('ai') === 'local' ? 'local'
  : LOCAL && params.get('ai') === 'supabase' && !MOCK ? 'supabase'
  : LOCAL && MOCK && params.has('assistant') ? 'sample'
  : !LOCAL && LIVE_ASSISTANT && !MOCK ? 'supabase'
  : null;
