// Public by design: the publishable key only works together with the
// row-level security rules in supabase/migrations. Never put a secret key here.
export const SUPABASE_URL = 'https://dafoowdybpgyuxzodgir.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_zplrSxfs8yHNX-lvtnKyGQ_nbgdcSbt';

// Public VAPID key only. The matching private key belongs in Edge Function secrets.
export const PUSH_PUBLIC_KEY = 'BPE5sSjsI9H53Gp_krSOcNzCYxQWh2iTP83N_-VjW-TUQ5DEwawHFMWBlmS_qQZ0vjDrDxlL2creQxUZeJdEvs4';

// Enable after the assistant function, migration, and Gemini secrets are in place.
export const LIVE_ASSISTANT = false;
