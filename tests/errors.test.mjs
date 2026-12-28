import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { errorText, assistantErrorText } from '../app/js/errors.js';

const ASSISTANT = {
  provider_limit: 'aiBusy', provider_timeout: 'aiSlow', provider_key: 'aiDown', provider: 'aiDown', unavailable: 'aiDown',
  session: 'errSession', forbidden: 'errNoAccess', request: 'aiBadRequest',
  'AI service answered 429: Credit rate limit exceeded': 'aiBusy', 'AI service answered 403: RBAC: access denied': 'aiDown', 'assistant answered 504': 'aiSlow',
};
const ACTIONS = {
  'TypeError: Failed to fetch': 'errOffline', 'No household has this code': 'errCode', 'This household is full': 'errHomeFull',
  'You can belong to at most 5 households': 'errTooManyHomes', 'Only an owner can change the code': 'errOwnerOnly',
  'Sign in first': 'errSession', 'JWT expired': 'errSession', 'Invalid Refresh Token: Refresh Token Not Found': 'errSession',
  'Request rate limit reached': 'errTooOften', 'Item belongs to another household': 'errNoAccess', 'Category belongs to another household': 'errNoAccess',
  'new row violates row-level security policy for table "items"': 'errNoAccess', 'duplicate key value violates unique constraint "categories_name_idx"': 'errDuplicateCategory',
};
test('assistant codes have a sentence', () => { for (const [m, key] of Object.entries(ASSISTANT)) assert.equal(assistantErrorText(m), key, m); });
test('action errors have a sentence', () => { for (const [m, key] of Object.entries(ACTIONS)) assert.equal(errorText(m), key, m); });
test('an unknown error has none, so the general text is used', () => { assert.equal(errorText('boom'), null); assert.equal(assistantErrorText('inventory'), null); });
test('every message the database raises itself is explained', () => {
  const sql = readFileSync(new URL('../supabase/migrations/20261125000001_core_schema.sql', import.meta.url), 'utf8');
  const raised = [...sql.matchAll(/raise exception '([^']+)'/g)].map((m) => m[1]);
  assert.ok(raised.length); for (const m of raised) assert.ok(errorText(m), m);
});
test('every sentence exists in English, Korean and Russian', () => {
  const [en, ru] = ['i18n.js', 'i18n-ru.js'].map((f) => readFileSync(new URL('../app/js/' + f, import.meta.url), 'utf8'));
  for (const key of [...Object.values(ASSISTANT), ...Object.values(ACTIONS), 'errGeneric', 'assistantUnavailable']) { assert.match(en, new RegExp(`\\b${key}: \\[`), key); assert.match(ru, new RegExp(`\\b${key}: '`), key); }
});
