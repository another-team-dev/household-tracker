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
console.log('PASS push provider policy, payload localization and worker deep links');
