// Usage statistics: what is kept, what is cut out, and what happens when sending fails.
import test from 'node:test';
import assert from 'node:assert/strict';
const store = new Map();
globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
const { track, flush, startLog, setStats, statsOn, tidy, waiting } = await import('../app/js/log.js');

test('an event carries only short technical values', async () => {
  const sent = []; startLog(async (events) => sent.push(...events), () => ({ app_version: '9.9.9', lang: 'ru' }));
  track('assistant', { input: 'voice', seconds: 2.456, ok: true, nested: { name: 'milk' }, 'Bad Key': 1, long: 'x'.repeat(500) });
  assert.equal(await flush(), 1);
  assert.deepEqual(sent[0], { kind: 'assistant', detail: { input: 'voice', seconds: 2.46, ok: true, long: 'x'.repeat(120) }, app_version: '9.9.9', lang: 'ru' });
});
test('a kind that is not a plain word is not recorded', async () => {
  track('Milk 2L'); track('');
  assert.equal(waiting(), 0);
});
test('quoted values are cut out of error texts', () => {
  const text = tidy(new Error('duplicate key value violates unique constraint "items_name_key" (name)=(Молоко 3.2%)'));
  assert.ok(!/Молоко|items_name_key/.test(text), text);
  assert.ok(text.startsWith('duplicate key value'));
  assert.ok(tidy('x'.repeat(999)).length <= 120);
});
test('events wait for the next try when sending fails', async () => {
  let down = true; const sent = [];
  startLog(async (events) => { if (down) throw new Error('offline'); sent.push(...events); }, () => ({}));
  track('undo', { after: 'toArchive' });
  assert.equal(await flush(), 0); assert.equal(waiting(), 1);
  down = false;
  assert.equal(await flush(), 1); assert.equal(sent[0].detail.after, 'toArchive'); assert.equal(waiting(), 0);
});
test('at most 20 events go in one batch', async () => {
  const sizes = []; startLog(async (events) => sizes.push(events.length), () => ({}));
  for (let n = 0; n < 25; n++) track('tour', { step: n });
  await flush(); await flush();
  assert.deepEqual(sizes.slice(-2), [20, 5]);
});
test('turned off: nothing is recorded and what waited is dropped', async () => {
  const sent = []; startLog(async (events) => sent.push(...events), () => ({}));
  track('undo'); setStats(false);
  assert.equal(statsOn(), false); track('undo');
  assert.equal(await flush(), 0); assert.equal(sent.length, 0);
  setStats(true); assert.equal(statsOn(), true);
});
