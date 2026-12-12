import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { notificationFor, validPushEndpoint } from '../supabase/functions/_shared/push.mjs';

assert.equal(validPushEndpoint('https://fcm.googleapis.com/fcm/send/test'), true);
assert.equal(validPushEndpoint('https://web.push.apple.com/test'), true);
assert.equal(validPushEndpoint('http://fcm.googleapis.com/test'), false);
assert.equal(validPushEndpoint('https://fcm.googleapis.com.test.example/test'), false);
assert.equal(validPushEndpoint('https://fcm.googleapis.com@127.0.0.1/test'), false);

const events = {};
const scope = 'https://example.test/household-tracker/app/';
const notices = [];
const opened = [];
const self = {
  registration: { scope, async showNotification(title, options) { notices.push({ title, ...options }); } },
  clients: { async matchAll() { return []; }, async openWindow(url) { opened.push(url); } },
  addEventListener(type, handler) { events[type] = handler; },
};
runInNewContext(readFileSync(new URL('../app/sw.js', import.meta.url), 'utf8'), { self, URL });

async function dispatch(type, event) {
  let work;
  events[type]({ ...event, waitUntil(promise) { work = promise; } });
  await work;
}

const row = {
  title: 'Milk', language: 'ko', event_kind: 'purchase', source_key: 'purchase:test', target: 'shopping',
};
await dispatch('push', { data: { json: () => notificationFor(row) } });
assert.equal(notices[0].body, '장보기 목록을 확인해 주세요');
assert.equal(notices[0].tag, row.source_key);
assert.equal(notices[0].data.url, scope + '#/shopping');
await dispatch('notificationclick', { notification: { close() {}, data: notices[0].data } });
assert.deepEqual(opened, [scope + '#/shopping']);
await dispatch('push', { data: { json: () => ({ title: 'Test', route: 'https://other.example/' }) } });
assert.equal(notices[1].data.url, scope + '#/alerts');
assert.equal(notices[0].actions.length, 0, 'a purchase reminder has no buttons');

// An item's notification carries two "remind me later" buttons; a tap on one opens the item with ?later=…
const itemId = '0f8fad5b-d9cb-469f-a165-70867728950e';
const expiry = { title: 'Milk', language: 'ru', event_kind: 'expiry', source_key: 'rule:test', target: 'item/' + itemId };
assert.deepEqual(notificationFor(expiry).actions, [{ action: 'later5', title: 'Через 5 минут' }, { action: 'tomorrow', title: 'Завтра в 09:00' }]);
assert.deepEqual(notificationFor({ ...expiry, language: 'xx' }).actions.map((a) => a.title), ['In 5 minutes', 'Tomorrow at 09:00']);
assert.equal('actions' in notificationFor(row), false);
await dispatch('push', { data: { json: () => notificationFor(expiry) } });
assert.deepEqual(notices[2].actions.map((a) => a.action), ['later5', 'tomorrow']);
const click = (action, data = notices[2].data) => dispatch('notificationclick', { action, notification: { close() {}, data } });
await click('later5'); await click('tomorrow'); await click(''); await click('delete-everything');
assert.deepEqual(opened.slice(1), [scope + '#/item/' + itemId + '?later=5', scope + '#/item/' + itemId + '?later=tomorrow', scope + '#/item/' + itemId, scope + '#/item/' + itemId]);
await click('later5', notices[0].data);
assert.equal(opened.at(-1), scope + '#/shopping', 'a button id on another kind of notification changes nothing');
// Buttons the worker does not know, or on a notification that is not about one item, are dropped.
await dispatch('push', { data: { json: () => ({ ...notificationFor(expiry), actions: [{ action: 'wipe', title: 'x' }, { action: 'later5', title: 'L'.repeat(90) }, { action: 'tomorrow' }, 'later5'] }) } });
assert.deepEqual(JSON.parse(JSON.stringify(notices[3].actions)), [{ action: "later5", title: "L".repeat(40) }]);
await dispatch('push', { data: { json: () => ({ ...notificationFor(expiry), route: 'shopping' }) } });
assert.equal(notices[4].actions.length, 0);
// Turning notifications on must not wait for ever when the permission request is never answered.
globalThis.location = { search: '', hostname: 'example.test' };
globalThis.window = { isSecureContext: true, PushManager: function () {}, Notification: function () {} };
Object.defineProperty(globalThis, 'navigator', { value: { serviceWorker: {} }, configurable: true });
globalThis.Notification = { permission: 'default', requestPermission: () => new Promise(() => {}) };
const { subscribeToPush } = await import('../app/js/push.js');
await assert.rejects(subscribeToPush({}, 'user', 50), (e) => e.code === 'push_timeout');
globalThis.Notification.requestPermission = async () => 'denied';
assert.equal(await subscribeToPush({}, 'user', 50), false);

// A shell that refuses notifications with buttons still shows the reminder, without them.
const plain = self.registration.showNotification;
self.registration.showNotification = async (title, options) => { if ('actions' in options) throw new TypeError('actions are not supported'); return plain(title, options); };
const before = notices.length;
await dispatch('push', { data: { json: () => notificationFor(expiry) } });
assert.equal(notices.length, before + 1);
assert.equal('actions' in notices[before], false);
self.registration.showNotification = plain;

console.log('PASS push provider policy, payload localization, worker deep links, remind-later buttons, the fallback without buttons and the permission time-out');
