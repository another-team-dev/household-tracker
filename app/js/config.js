// Public by design: the publishable key only works together with the
// row-level security rules in supabase/migrations. Never put a secret key here.
export const SUPABASE_URL = 'https://dafoowdybpgyuxzodgir.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_zplrSxfs8yHNX-lvtnKyGQ_nbgdcSbt';

// Where the AI assistant runs. Opened from your own computer (localhost), the app talks to the
// assistant server you started with Deno, which reads the AI key from your .env file. On the
// published site it talks to the Supabase Edge Function of the same name. The key is never here.
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
export const ASSISTANT_URL = LOCAL ? 'http://localhost:8787' : `${SUPABASE_URL}/functions/v1/assistant`;
export const ASSISTANT_IS_LOCAL = LOCAL;
