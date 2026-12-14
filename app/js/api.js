// One small data interface with two back ends:
//   - Supabase (the real one);
//   - an in-memory mock, used with ?mock in the address for local tests.
import { SUPABASE_URL, SUPABASE_KEY, ASSISTANT_TARGET, LOCAL_ASSISTANT_URL } from './config.js';

const TABLES = ['items', 'categories', 'reminder_rules', 'shopping_entries', 'activity_log'];

// The AI assistant: one POST with a photo or a text and some context; the answer is
// { reply, question, corrected_text, add: [items], update: [{ id, set }] }, already checked on the server.
// Errors carry a code the chat explains: ai_unreachable, ai_missing (not deployed), ai_error, or assistantLimit.
// A request that never reached the assistant (the connection dropped) is sent once more after a second.
// The answer is only a proposal that the app saves afterwards, so asking twice changes nothing by itself.
const RETRY_AFTER_MS = 1000;
const pause = (ms) => new Promise((done) => setTimeout(done, ms));
async function callLocalAssistant(payload) {
  const send = () => fetch(LOCAL_ASSISTANT_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  let res, retried = false;
  try {
    res = await send();
  } catch {
    retried = true;
    await pause(RETRY_AFTER_MS);
    try { res = await send(); } catch (e) { throw Object.assign(new Error(e?.message || 'assistant unreachable'), { code: 'ai_unreachable', retried }); }
  }
  const data = await res.json().catch(() => ({}));
  if (retried && res.ok && data && typeof data === 'object') data.retried = true;
  if (!res.ok) throw Object.assign(new Error(data.error || `assistant answered ${res.status}`), { code: res.status === 404 ? 'ai_missing' : 'ai_error' });
  return data;
}

export async function createApi() {
  return new URLSearchParams(location.search).has('mock') ? mockApi() : supabaseApi();
}

// ?mock&assistant: a fixed, offline answer in the real format, for UI tests. No AI is contacted.
//   "add Pineapple" adds an item; "opened <name>" marks an existing item opened today; a photo adds Seoul Milk.
function sampleAnswer({ type, text = '', items = [], reminders = [], today }) {
  if (type === 'image') return { reply: 'Added Seoul Milk.', question: null, corrected_text: null, add: [{ name: 'Seoul Milk', quantity: 1, unit: 'carton', category: 'Food', date_type: 'expiration', printed_date: today, confidence: 'high' }], update: [] };
  if (/^snooze all$/i.test(text)) return { reply: 'Snoozed your reminders until 23:59.', question: null, corrected_text: null, add: [], update: [], shop: [], remind: reminders.filter((r) => !r.snoozed_until).map((r) => ({ id: r.id, kind: r.kind, until: `${today}T23:59` })) };
  const buy = /^buy (.+)$/i.exec(text);
  if (buy) return { reply: `Put ${buy[1]} on the shopping list.`, question: null, corrected_text: null, add: [], update: [], shop: [{ name: buy[1], quantity: 1, unit: '', item_id: null }] };
  const add = /^add (.+)$/i.exec(text), opened = /^opened (.+)$/i.exec(text);
  const found = opened && items.find((i) => i.name.toLowerCase() === opened[1].trim().toLowerCase());
  if (add) return { reply: `Added ${add[1]}.`, question: null, corrected_text: null, add: [{ name: add[1], quantity: 1, unit: '', date_type: 'none' }], update: [] };
  if (found) return { reply: `Marked ${found.name} as opened today.`, question: null, corrected_text: null, add: [], update: [{ id: found.id, set: { opened_on: today } }] };
  return { reply: text, question: null, corrected_text: null, add: [], update: [] };
}

async function supabaseApi() {
  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
  // PKCE: Google sends the visitor back with ?code=… in the query, so the app's #/routes stay untouched.
  const sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: true } });
  const returnTo = () => location.origin + location.pathname;
  const ok = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
  return {
    async user() { return ok(await sb.auth.getSession()).session?.user ?? null; },
    async signInGuest() { return ok(await sb.auth.signInAnonymously()).user; },
    async signOut() { ok(await sb.auth.signOut()); },
    // Both leave the page for Google and come back to the same address; they answer false ("not finished here").
    async signInWithGoogle() { ok(await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: returnTo() } })); return false; },
    // Keeps the same user id, so the guest's home, settings and items stay; needs "manual linking" enabled in Supabase Auth.
    async linkGoogle() { ok(await sb.auth.linkIdentity({ provider: 'google', options: { redirectTo: returnTo() } })); return false; },
    async households() {
      return ok(await sb.from('household_members').select('role, joined_at, households(*)').eq('user_id', (await this.user())?.id).order('joined_at', { ascending: false }))
        .filter((m) => m.households).map((m) => ({ ...m.households, role: m.role }));
    },
    async rpc(name, args) { return ok(await sb.rpc(name, args)); },
    async select(table, householdId) { return ok(await sb.from(table).select('*').eq('household_id', householdId)); },
    async insert(table, row) { return ok(await sb.from(table).insert(row).select().single()); },
    async update(table, id, patch) { return ok(await sb.from(table).update(patch).eq('id', id).select().single()); },
    async remove(table, id) { ok(await sb.from(table).delete().eq('id', id)); },
    async updatePendingShopping(id, patch, expectedQuantity) {
      let query = sb.from('shopping_entries').update(patch).eq('id', id).eq('checked', false);
      if (expectedQuantity !== undefined) query = query.eq('quantity', expectedQuantity);
      return ok(await query.select().maybeSingle());
    },
    async removePendingShopping(id) {
      return ok(await sb.from('shopping_entries').delete().eq('id', id).eq('checked', false).select('id').maybeSingle());
    },
    async insertItems(rows) { return ok(await sb.from('items').insert(rows).select()); },
    async askAssistant(payload) {
      if (ASSISTANT_TARGET === 'local') return callLocalAssistant(payload);
      if (ASSISTANT_TARGET !== 'supabase') throw Object.assign(new Error('assistant is off'), { code: 'ai_missing' });
      // The deployed function checks the session and household itself; invoke() sends the session token.
      let { data, error } = await sb.functions.invoke('assistant', { body: payload });
      let retried = false;
      if (error && !error.context?.status) {
        retried = true;
        await pause(RETRY_AFTER_MS);
        ({ data, error } = await sb.functions.invoke('assistant', { body: payload }));
      }
      if (!error) { if (retried && data && typeof data === 'object') data.retried = true; return data; }
      const status = error.context?.status;
      if (!status) throw Object.assign(new Error(error.message), { code: 'ai_unreachable', retried });
      const body = await error.context.json?.().catch(() => ({})) ?? {};
      throw Object.assign(new Error(body.error || `assistant answered ${status}`), { code: status === 404 ? 'ai_missing' : 'ai_error', assistantLimit: status === 429 });
    },
    async savePushSubscription(row) { ok(await sb.from('push_subscriptions').upsert(row, { onConflict: 'endpoint' })); },
    async removePushSubscription(userId, endpoint) { ok(await sb.from('push_subscriptions').delete().eq('user_id', userId).eq('endpoint', endpoint)); },
    async settings(userId) { return ok(await sb.from('user_settings').select('*').eq('user_id', userId).maybeSingle()); },
    async saveSettings(userId, patch) { return ok(await sb.from('user_settings').upsert({ user_id: userId, ...patch }).select().single()); },
  };
}

// ---- mock: mirrors what the database does (generated due_date, defaults) ----
function mockApi() {
  const db = Object.fromEntries(TABLES.map((t) => [t, []]));
  let user = null, household = null, settings = null;
  const uid = () => crypto.randomUUID();
  const now = () => new Date().toISOString();
  const plus = (date, days) => { const [y, m, d] = date.split('-').map(Number); const x = new Date(y, m - 1, d + days); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
  const derive = (table, r) => {
    if (table !== 'items') return r;
    const a = r.date_type === 'none' ? null : r.printed_date || null;
    const b = r.opened_on && r.after_opening_days ? plus(r.opened_on, r.after_opening_days) : null;
    r.due_date = a && b ? (a < b ? a : b) : a || b;
    return r;
  };
  const defaults = { items: { quantity: 1, unit: '', location: '', notes: '', date_type: 'expiration', estimated: false, running_out: false }, reminder_rules: { anchor: 'due', offset_amount: 0, offset_unit: 'days', at_time: '09:00:00', enabled: true } };
  return {
    async user() { return user; },
    async signInGuest() { user = { id: uid(), is_anonymous: true }; return user; },
    async signOut() { user = null; },
    // No redirect in the mock: the sign-in finishes at once and answers true.
    async signInWithGoogle() { user = { id: uid(), is_anonymous: false, email: 'google-user@example.test' }; return true; },
    async linkGoogle() { user = { ...user, is_anonymous: false, email: 'google-user@example.test' }; return true; },
    async households() { return household && user && household.members.includes(user.id) ? [{ ...household, role: household.owner === user.id ? 'owner' : 'member' }] : []; },
    async rpc(name, args) {
      if (name === 'create_household') {
        household = { id: uid(), name: args.household_name, join_code: 'a1b2c3d4e5f6a7b8c9', timezone: 'Asia/Seoul', members: [user.id], owner: user.id };
        db.reminder_rules.push({ ...defaults.reminder_rules, id: uid(), household_id: household.id, item_id: null, offset_amount: 7 });
        db.reminder_rules.push({ ...defaults.reminder_rules, id: uid(), household_id: household.id, item_id: null, repeat_every_amount: 1, repeat_every_unit: 'days' });
        return household.id;
      }
      if (name === 'join_household') { if (!household || args.code !== household.join_code) throw new Error('No household has this code'); household.members.push(user.id); return household.id; }
      throw new Error('Unknown function ' + name);
    },
    async select(table) { return db[table].map((r) => ({ ...r })); },
    async insert(table, row) { const r = derive(table, { ...(defaults[table] || {}), id: uid(), created_at: now(), updated_at: now(), ...row }); db[table].push(r); return { ...r }; },
    async update(table, id, patch) {
      if (table === 'households') {
        if (!household || household.id !== id || household.owner !== user?.id) throw new Error('Only the owner may update the household');
        Object.assign(household, patch);
        return { ...household };
      }
      const r = db[table].find((x) => x.id === id); if (!r) throw new Error('Not found'); Object.assign(r, patch, { updated_at: now() }); derive(table, r); return { ...r }; },
    async remove(table, id) {
      db[table] = db[table].filter((x) => x.id !== id);
      if (table === 'items') db.reminder_rules = db.reminder_rules.filter((x) => x.item_id !== id);
      if (table === 'categories') db.items.forEach((i) => { if (i.category_id === id) i.category_id = null; });
    },
    async updatePendingShopping(id, patch, expectedQuantity) {
      const row = db.shopping_entries.find((x) => x.id === id && !x.checked);
      if (!row || (expectedQuantity !== undefined && Number(row.quantity) !== Number(expectedQuantity))) return null;
      return this.update('shopping_entries', id, patch);
    },
    async removePendingShopping(id) {
      if (!db.shopping_entries.some((x) => x.id === id && !x.checked)) return null;
      await this.remove('shopping_entries', id);
      return { id };
    },
    async insertItems(rows) { return Promise.all(rows.map((row) => this.insert('items', row))); },
    async askAssistant(payload) {
      if (ASSISTANT_TARGET === 'local') return callLocalAssistant(payload); // only the data is pretend; the AI is real
      return sampleAnswer(payload);
    },
    async settings() { return settings; },
    async saveSettings(userId, patch) { settings = { user_id: userId, ...(settings || {}), ...patch }; return settings; },
  };
}
