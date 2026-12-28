import { t, setLang, getLang, getLocale, SUPPORTED_LANGUAGES, fmtDate, fmtDateTime, dateState, maskDate, datePlaceholder, getDateFormat, setDateFormat, DATE_FORMATS } from './i18n.js';
import { createApi } from './api.js';
import { ASSISTANT_TARGET } from './config.js';
import { APP_VERSION } from './version.js';
import { existingSubscription, pushState, subscribeToPush, unsubscribeFromPush } from './push.js';
import { joinHeard, mentioned } from './textlogic.js';
import { track, flush, startLog, statsOn, setStats, tidy } from './log.js';
import { errorText, assistantErrorText } from './errors.js';
import { keepUnsent, dropUnsent, dropAllUnsent, readUnsent } from './unsent.js';
const PARAMS = new URLSearchParams(location.search);
// The name of the installed app follows the phone's language: 집기록 on a Korean system, My home on every other.
if ((navigator.language || '').toLowerCase().startsWith('ko')) document.querySelector('link[rel=manifest]')?.setAttribute('href', './manifest.ko.webmanifest');
const MOCK_MODE = PARAMS.has('mock');
// The real AI assistant (photo, voice, text). Off on the published site until LIVE_ASSISTANT is set
// in config.js; developers turn it on from localhost with ?ai=local or ?ai=supabase. When it is off,
// the chat plays the prepared examples.
const AI_ON = Boolean(ASSISTANT_TARGET);

const SOON_DAYS = 7; // "needs attention" window; deliberately independent of reminder settings
const SECTIONS = ['attention', 'shopping', 'categories', 'recent', 'low'];
const DEFAULT_LAYOUT = { order: SECTIONS, hidden: ['low'] };
const UNITS = ['minutes', 'hours', 'days', 'weeks'];
const SCOPES = ['new_and_empty', 'all', 'new'];

const S = { user: null, hh: null, items: [], cats: [], rules: [], shop: [], layout: DEFAULT_LAYOUT, q: '', filter: 'all', openRule: null, draft: null, more: false, archive: [], scope: null, pendingTpl: null, chat: [], typing: false, ready: false, assistantDraft: '', pendingPhotos: [], itemHandoff: null, onboardingStep: null, heldDates: [] };
let api;

// ---------- helpers ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => iso(new Date());
const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const diff = (a, b) => Math.round((parse(a) - parse(b)) / 864e5);
// The deadline an item gets when it is opened on `day`: opening + N days, but never later than the date printed on the package.
const useByIfOpened = (i, day) => { const after = addDays(day, i.after_opening_days); return i.date_type !== 'none' && i.printed_date && i.printed_date < after ? i.printed_date : after; };
const num = (v) => Number(v);
const normalizeName = (name) => name.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();
const shoppingLink = (entry, source) => source && normalizeName(entry.name) === normalizeName(source.name) && entry.unit === (source.unit || '') ? source.id : null;
const pendingShopChanges = new Set();
const nextShopQuantity = (quantity, step) => Math.round((num(quantity) + step) * 100) / 100;
const validShopStep = (quantity) => quantity > 0 && quantity <= 99999;
const qty = (i) => (i.unit ? `${num(i.quantity)} ${i.unit}` : `×${num(i.quantity)}`);
const cat = (id) => S.cats.find((c) => c.id === id);
const catName = (id) => cat(id)?.name ?? t('uncategorized');
const item = (id) => S.items.find((i) => i.id === id);
const defaultsFor = (i) => S.rules.filter((r) => !r.item_id && (!r.applies_from || !i || new Date(i.created_at) >= new Date(r.applies_from)));
const ownRules = (i) => S.rules.filter((r) => r.item_id === i.id);
// The reminders that actually apply to an item: its own, otherwise the home defaults meant for it.
const rulesFor = (i) => (ownRules(i).length ? ownRules(i) : defaultsFor(i));

function info(i) {
  const left = i.due_date ? diff(i.due_date, today()) : null;
  const status = num(i.quantity) === 0 ? 'empty' : left === null ? 'nodate' : left < 0 ? 'expired' : left <= SOON_DAYS ? 'soon' : 'ok';
  return { left, status };
}
const snoozed = (i) => !!i.snoozed_until && new Date(i.snoozed_until) > new Date();
const dueSoon = (i) => ['expired', 'soon'].includes(info(i).status);
const needsAttention = (i) => dueSoon(i) && !snoozed(i);
const purchaseReminders = () => S.shop.filter((x) => !x.checked && x.purchase_remind_at)
  .sort((a, b) => a.purchase_remind_at.localeCompare(b.purchase_remind_at));
const duePurchases = () => purchaseReminders().filter((x) => +new Date(x.purchase_remind_at) <= Date.now());
const tomorrowAtNine = () => { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(9, 0, 0, 0); return d; };
function pill(i) {
  const { left, status } = info(i);
  if (status === 'nodate') return `<span class="muted small">${t('noDate')}</span>`;
  const label = status === 'empty' ? t('usedUpLabel') : left < 0 ? t('daysPast', { n: -left }) : left === 0 ? t('today') : t('daysLeft', { n: left });
  return `<span class="pill ${status}">${esc(label)}</span>`;
}
const urgency = (a, b) => {
  const k = (i) => { const { left, status } = info(i); return status === 'empty' ? 1e6 : left === null ? 1e5 : left; };
  return k(a) - k(b) || a.name.localeCompare(b.name);
};
function meta(i, withCat = true) {
  const parts = [];
  if (withCat) parts.push(catName(i.category_id));
  parts.push(qty(i));
  if (i.opened_on) parts.push(diff(today(), i.opened_on) > 0 ? t('openedAgo', { n: diff(today(), i.opened_on) }) : t('openedTodayNote'));
  else if (i.after_opening_days) parts.push(t('notOpened'));
  if (i.running_out) parts.push(t('runningLow'));
  return parts.map(esc).join(' · ');
}

// ---------- routing ----------
function route() {
  const [path, query] = location.hash.slice(1).split('?');
  const parts = path.split('/').filter(Boolean);
  return { name: parts[0] || 'home', id: parts[1], q: new URLSearchParams(query || '') };
}
const go = (hash) => { location.hash = hash; };
const back = () => { if (history.length > 1) history.back(); else go('#/home'); };

// ---------- feedback ----------
let toastTimer;
function toast(message, undo) {
  clearTimeout(toastTimer);
  S.undo = undo || null; S.undoAct = undo ? lastAct : '';
  S.toastRoute = location.hash; S.toastMoves = 0;
  $('#toast').innerHTML = `<div class="toast" role="status"><span>${esc(message)}</span>${undo ? `<button data-act="undo">${t('undo')}</button>` : ''}<button class="toast-x" data-act="closeToast" aria-label="${t('close')}">${icon('close')}</button></div>`;
  toastTimer = setTimeout(closeToast, undo ? 9000 : 4000);
}
function closeToast() { clearTimeout(toastTimer); $('#toast').innerHTML = ''; S.undo = null; }
function busy(on) { $('#busy').hidden = !on; }
// The last button pressed, by its internal name: says where an error or an undo happened.
let lastAct = '';
async function run(fn) {
  busy(true);
  try { await fn(); } catch (e) { console.error(e); track(e?.user ? 'action_refused' : 'action_failed', { act: lastAct, ...(e?.user ? {} : { message: tidy(e) }) }); toast(friendly(e)); } finally { busy(false); }
}
const fail = (m) => { throw Object.assign(new Error(m), { user: true }); };
function friendly(e) {
  const m = String(e?.message || e);
  if (e?.user) return m;
  return t(errorText(m) || 'errGeneric');
}
// Small in-page dialog: resolves to true / the typed text, or null when cancelled.
function ask({ title, body = '', input = null, ok = t('ok'), cancel = t('cancel'), danger = false, v = '', max = '', placeholder = '' }) {
  const trigger = document.activeElement;
  return new Promise((resolve) => {
    const field = input === null ? '' : `<div class="field"><input id="ask-input" value="${esc(input)}" ${v ? `data-v="${v}"` : ''} ${max ? `data-max="${max}"` : ''} ${v === 'date' || v === 'days' ? 'inputmode="numeric"' : ''} placeholder="${esc(placeholder)}" maxlength="60" autocomplete="off" aria-label="${esc(title)}"><p class="msg" role="alert"></p></div>`;
    $('#modal').innerHTML = `<div class="backdrop"><form class="sheet" id="ask-form" role="dialog" aria-modal="true" aria-labelledby="ask-title" novalidate><h2 id="ask-title">${esc(title)}</h2>${body ? `<p class="muted">${esc(body)}</p>` : ''}${field}<div class="row-btns"><button type="button" class="btn soft" data-ask="cancel">${esc(cancel)}</button><button type="submit" class="btn ${danger ? 'danger' : 'pri'}">${esc(ok)}</button></div></form></div>`;
    const done = (val) => { closeDialog(trigger); resolve(val); };
    $('#ask-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (input === null) return done(true);
      const el = $('#ask-input'), val = el.value.trim();
      if (!val) { mark(el, t('errEmpty')); return el.focus(); }
      if (v && check(el, true)) return el.focus(); // stays open, the wrong value stays visible and red
      done(val);
    });
    $('#modal').querySelector('[data-ask]').addEventListener('click', () => done(null));
    dismissable(() => done(null));
    (input === null ? $('#ask-form button[type=submit]') : $('#ask-input')).focus();
  });
}
// A short list of choices; resolves to the chosen value or null.
function choose({ title, body = '', options, remember = '', cancel = t('cancel') }) {
  const trigger = document.activeElement;
  return new Promise((resolve) => {
    $('#modal').innerHTML = `<div class="backdrop"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><h2>${esc(title)}</h2>${body ? `<p class="muted">${esc(body)}</p>` : ''}${options.map((o, n) => `<button class="btn ${o.on ? 'pri' : o.danger ? 'line danger-t' : 'line'}" data-choice="${n}">${esc(o.label)}</button>`).join('')}${remember ? `<label class="check"><input type="checkbox" id="choose-remember">${esc(remember)}</label>` : ''}<button class="btn soft" data-choice="-1">${esc(cancel)}</button></div></div>`;
    const done = (value) => { closeDialog(trigger); resolve(value); };
    $('#modal').querySelectorAll('[data-choice]').forEach((b) => b.addEventListener('click', () => { choose.remembered = !!$('#choose-remember')?.checked; done(options[b.dataset.choice]?.value ?? null); }));
    dismissable(() => done(null));
    $('#modal').querySelector('[data-choice]').focus();
  });
}

// A notice with an optional list (what is new in a version). Resolves to true for the main button, false otherwise.
function notice({ title, body = '', head = '', lines = [], ok = t('ok'), cancel = '' }) {
  const trigger = document.activeElement;
  return new Promise((resolve) => {
    const list = lines.length ? `${head ? `<h3 class="notice-head">${esc(head)}</h3>` : ''}<ul class="notice-list">${lines.map((line) => `<li>${esc(line)}</li>`).join('')}</ul>` : '';
    $('#modal').innerHTML = `<div class="backdrop"><div class="sheet" id="notice" role="dialog" aria-modal="true" aria-labelledby="notice-title"><h2 id="notice-title">${esc(title)}</h2>${body ? `<p class="muted">${esc(body)}</p>` : ''}${list}<div class="row-btns">${cancel ? `<button type="button" class="btn soft" data-notice="no">${esc(cancel)}</button>` : ''}<button type="button" class="btn pri" data-notice="yes">${esc(ok)}</button></div></div></div>`;
    const done = (value) => { closeDialog(trigger); resolve(value); };
    $('#modal').querySelectorAll('[data-notice]').forEach((b) => b.addEventListener('click', () => done(b.dataset.notice === 'yes')));
    dismissable(() => done(false));
    $('#modal [data-notice=yes]').focus();
  });
}

function closeDialog(trigger) {
  $('#modal').replaceChildren();
  $('#app').inert = false;
  if (trigger?.isConnected) trigger.focus({ preventScroll: true });
}

// Keep focus inside the active sheet; Escape and the backdrop cancel.
function dismissable(cancel) {
  const bd = $('#modal .backdrop');
  $('#app').inert = true;
  bd.addEventListener('click', (e) => { if (e.target === bd) cancel(); });
  bd.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); cancel(); return; }
    if (e.key !== 'Tab') return;
    const controls = [...bd.querySelectorAll('button, input, select, textarea, a[href]')]
      .filter((el) => !el.disabled && el.tabIndex >= 0 && el.getClientRects().length);
    const first = controls[0], last = controls.at(-1);
    if (e.shiftKey && e.target === first) { e.preventDefault(); last?.focus(); }
    if (!e.shiftKey && e.target === last) { e.preventDefault(); first?.focus(); }
  });
}
// "Remind me later" with your own number of minutes, hours or days. Resolves to a Date or null.
function askLater(name) {
  const trigger = document.activeElement;
  return new Promise((resolve) => {
    const units = ['minutes', 'hours', 'days'];
    $('#modal').innerHTML = `<div class="backdrop"><form class="sheet" id="later-form" role="dialog" aria-modal="true" aria-labelledby="later-title" novalidate><h2 id="later-title">${esc(t('remindLaterQ', { name }))}</h2>
      <div class="field"><div class="inline"><input id="later-n" data-v="later" inputmode="numeric" value="30" maxlength="4" class="tiny" aria-label="${t('amount')}"><select id="later-u" aria-label="${t('unit')}">${units.map((u) => `<option value="${u}" ${u === 'minutes' ? 'selected' : ''}>${t('u_' + u, { n: 2 })}</option>`).join('')}</select></div><p class="msg" role="alert"></p></div>
      <p class="hint" id="later-preview"></p>
      <div class="row-btns"><button type="button" class="btn soft" data-ask="cancel">${t('cancel')}</button><button type="submit" class="btn pri">${t('remindLater')}</button></div></form></div>`;
    const n = $('#later-n'), u = $('#later-u'), ms = { minutes: 6e4, hours: 36e5, days: 864e5 };
    const when = () => new Date(Date.now() + Number(n.value) * ms[u.value]);
    const preview = () => { $('#later-preview').textContent = check(n, false) || !n.value ? '' : t('comesBackAt', { d: fmtDateTime(when()) }); };
    const done = (v) => { closeDialog(trigger); resolve(v); };
    n.addEventListener('input', preview); u.addEventListener('change', () => { check(n, false); preview(); });
    $('#later-form').addEventListener('submit', (e) => { e.preventDefault(); if (check(n, true)) return n.focus(); done(when()); });
    $('#modal').querySelector('[data-ask]').addEventListener('click', () => done(null));
    dismissable(() => done(null));
    preview(); n.focus(); n.select();
  });
}

// ---------- checking what is typed ----------
// Runs while typing (final = false: only what is already certainly wrong) and when leaving the field or saving (final = true).
// A wrong value is never cleared: the field turns red and says what is expected.
function check(el, final = false) {
  const val = el.value.trim(), kind = el.dataset.v;
  let m = '';
  if (kind === 'name') { if (final && !val) m = t('errName'); }
  else if (kind === 'qty') {
    const n = Number(val.replace(',', '.'));
    if (/[^\d.,]/.test(val)) m = t('errQuantity');
    else if (final && (val === '' || !Number.isFinite(n) || n <= 0 || n > 99999)) m = t('errQuantity');
  } else if (kind === 'days') {
    if (/\D/.test(val) || Number(val) > 3650) m = t('errDays');
    else if (final && val !== '' && Number(val) < 1) m = t('errDays');
  } else if (kind === 'span') {
    const unit = el.closest('.inline')?.querySelector('select')?.value || 'days', max = SPAN_MAX[unit];
    if (/\D/.test(val) || Number(val) > max) m = t('errSpan', { max });
    else if (final && val !== '' && Number(val) < 1) m = t('errSpan', { max });
  } else if (kind === 'later') {
    const unit = $('#later-u')?.value, max = { minutes: 9999, hours: 999, days: 365 }[unit] || 9999;
    if (/\D/.test(val) || Number(val) > max) m = t('errLater', { max, u: t('u_' + unit, { n: 2 }) });
    else if (final && !(Number(val) >= 1)) m = t('errLater', { max, u: t('u_' + unit, { n: 2 }) });
  } else if (kind === 'code') {
    if (/[^0-9a-f]/i.test(val) || val.length > 18) m = t('errCodeFormat');
    else if (final && val.length !== 18) m = t('errCodeFormat');
  } else if (kind === 'date' && val) {
    const st = dateState(val);
    if (st.state === 'bad') m = t('errDateLive', { f: datePlaceholder() });
    else if (st.state === 'partial') { if (final) m = t('errDateIncomplete', { f: datePlaceholder() }); }
    else if (el.dataset.max === 'today' && st.iso > today()) m = t('errFutureOpen');
    if (final && !m && st.monthOnly) el.value = st.text;
  }
  mark(el, m);
  if (kind === 'span' && !m && val) {
    const unit = el.closest('.inline')?.querySelector('select')?.value || 'days', note = el.closest('.field')?.querySelector('.msg');
    if (note && unit !== 'days') { note.textContent = t('spanRounded', { n: spanDays(val, unit) }); note.classList.add('info'); }
  }
  // A package date that has already passed can be right (an old medicine found in a drawer), but more often it is a typo,
  // so it is pointed out without blocking Save. Not shown for the date an existing item already has.
  if (kind === 'date' && el.name === 'printed_date') {
    const st = val ? dateState(val) : null, note = el.closest('.field, .fl-wrap')?.querySelector('.msg');
    const past = !m && st?.state === 'ok' && st.iso < today() && st.iso !== item(route().id)?.printed_date;
    if (note) { note.classList.toggle('warn', past); if (past) note.textContent = t('warnPastDate', { n: diff(today(), st.iso) }); }
    if (note && !m && !past && st?.monthOnly) { note.textContent = t('monthOnlyNote', { d: fmtDate(st.iso) }); note.classList.add('info'); }
  }
  return m;
}
function mark(el, m) {
  el.setAttribute('aria-invalid', m ? 'true' : 'false');
  const p = el.closest('.field, .fl-wrap')?.querySelector('.msg');
  if (p) { p.textContent = m; p.classList.remove('info'); }
}
const toIso = (text) => { const st = dateState(String(text || '').trim()); return st.state === 'ok' ? st.iso : null; };

// ---------- data ----------
async function load(...tables) {
  const map = { items: 'items', cats: 'categories', rules: 'reminder_rules', shop: 'shopping_entries' };
  const keys = tables.length ? tables : Object.keys(map);
  const rows = await Promise.all(keys.map((k) => api.select(map[k], S.hh.id)));
  keys.forEach((k, n) => { S[k] = rows[n]; });
  // Nothing with quantity 0 is kept or counted: an item that is used up leaves the inventory.
  // Archived items (used up, thrown away, removed) live in their own list and are not counted.
  const gone = (i) => !!i.archived_at || num(i.quantity) <= 0;
  if (keys.includes('items')) { S.archive = S.items.filter(gone).sort((a, b) => String(b.archived_at || '').localeCompare(String(a.archived_at || ''))); S.items = S.items.filter((i) => !gone(i)); }
  S.cats.sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name));
}
async function enter() {
  const list = await api.households();
  if (!list.length) { await api.rpc('create_household', { household_name: t('myHome') }); return enter(); }
  S.hh = list[0];
  const st = await api.settings(S.user.id);
  if (st?.home_layout?.order) S.layout = { order: [...st.home_layout.order.filter((x) => SECTIONS.includes(x)), ...SECTIONS.filter((x) => !st.home_layout.order.includes(x))], hidden: st.home_layout.hidden || [] };
  await load();
  restoreChat();
}

const onboardingKey = () => `ht-onboarding:${S.user.id}`;
function setOnboardingStep(step) {
  S.onboardingStep = step;
  try { localStorage.setItem(onboardingKey(), step === null ? 'done' : String(step)); } catch { /* storage unavailable */ }
}
function resumeOnboarding() {
  try {
    const step = Number(localStorage.getItem(onboardingKey()) ?? 'done');
    S.onboardingStep = ONBOARDING[step] ? step : null;
  } catch { /* storage unavailable */ }
}
// Google sign-in leaves the page and comes back, so what was asked for is remembered in this tab only.
const GOOGLE_PENDING = 'ht-google';
const googlePending = (value) => { try { if (value === undefined) return sessionStorage.getItem(GOOGLE_PENDING); if (value) sessionStorage.setItem(GOOGLE_PENDING, value); else sessionStorage.removeItem(GOOGLE_PENDING); } catch { /* storage unavailable */ } return null; };
// Reads what Google or Supabase said in the address after the return, then cleans the address so a reload does not repeat it.
function takeGoogleReturn() {
  const query = new URLSearchParams(location.search);
  const hash = location.hash.startsWith('#error') ? new URLSearchParams(location.hash.slice(1)) : new URLSearchParams();
  const error = query.get('error_code') || query.get('error') || hash.get('error_code') || hash.get('error');
  const came = query.has('code') || Boolean(error);
  if (came) {
    for (const key of ['code', 'error', 'error_code', 'error_description']) query.delete(key);
    const rest = query.toString();
    history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + (hash.size ? '#/home' : location.hash));
  }
  const asked = googlePending(); googlePending('');
  return { came, error, asked };
}
function googleProblem(error, asked) {
  if (/access_denied/.test(error)) return null; // the person closed Google's page: nothing to explain
  if (/identity_already_exists/.test(error)) return { title: t('googleTaken'), body: t('googleTakenBody') };
  return { title: t(asked === 'link' ? 'googleLinkFailed' : 'googleFailed'), body: t('googleFailedBody') };
}
async function signInNewGuest() {
  S.user = await api.signInGuest();
  setOnboardingStep(0);
}
const log = (i, kind, quantity) => api.insert('activity_log', { household_id: S.hh.id, item_id: i.id, item_name: i.name, kind, quantity, unit: i.unit || '' }).catch(() => {});

// Change an item and offer Undo that restores the exact previous values.
async function patchItem(i, patch, message, kind, amount) {
  const before = Object.fromEntries(Object.keys(patch).map((k) => [k, i[k]]));
  await api.update('items', i.id, patch);
  if (kind) log(i, kind, amount);
  await load('items');
  render();
  toast(message, async () => { await api.update('items', i.id, before); await load('items'); render(); toast(t('undone')); });
}

// Move an item to the archive (used up, thrown away, removed). Nothing is deleted; Undo puts it straight back.
async function archiveItem(i, message, reason, kind, amount) {
  await api.update('items', i.id, { archived_at: new Date().toISOString(), archive_reason: reason });
  if (kind) log(i, kind, amount);
  await load('items');
  if (route().name === 'item' && route().id === i.id) back(); else render();
  const undoArchive = async () => { await api.update('items', i.id, { archived_at: null, archive_reason: null }); await load('items'); render(); toast(t('undone')); };
  if (reason === 'used') {
    const existing = S.shop.find((x) => x.item_id === i.id && !x.checked);
    const decision = await choose({ title: t('rebuyTitle', { name: i.name }), body: message,
      cancel: t('skip'), options: [
        { value: 'shopping', label: t(existing ? 'openShopping' : 'addToShopping'), on: true },
        { value: 'remind', label: t('buyTomorrow') },
        // the Undo bar comes only after this question, so the way back is offered here too
        { value: 'undo', label: t('undoPutBack') },
      ] });
    if (decision === 'undo') { track('undo', { after: 'rebuy_question' }); return undoArchive(); }
    if (decision && existing) {
      if (decision === 'remind') {
        const old = existing.purchase_remind_at || null;
        const updated = await api.updatePendingShopping(existing.id, { purchase_remind_at: tomorrowAtNine().toISOString() });
        await load('shop'); render();
        if (updated) return toast(t('purchaseScheduled'), async () => {
          await api.updatePendingShopping(existing.id, { purchase_remind_at: old }); await load('shop'); await undoArchive();
        });
      } else go('#/shopping');
    } else if (decision) {
      const entry = await shopDialog({ ...i, rebuy: true, purchase_remind_at: decision === 'remind' ? tomorrowAtNine().toISOString() : null });
      if (entry) {
        const row = await addShopping(entry, shoppingLink(entry, i));
        return toast(t('addedToShopping', { name: entry.name }), async () => {
          await api.removePendingShopping(row.id); await load('shop'); await undoArchive();
        });
      }
    }
  }
  toast(message, undoArchive);
}

// ---------- views ----------
const icon = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;
const ICONS = {
  back: 'm14 5-7 7 7 7', alert: 'M12 4 3 20h18L12 4ZM12 10v4.5M12 17.5v.01', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', close: 'M6 6l12 12M6 18 18 6', search: 'M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  settings: 'M9.6 3h4.8l.5 2.3 1.4.8 2.3-.7 2.4 4.2-1.8 1.6v1.6l1.8 1.6-2.4 4.2-2.3-.7-1.4.8-.5 2.3H9.6l-.5-2.3-1.4-.8-2.3.7L3 14.4l1.8-1.6v-1.6L3 9.6l2.4-4.2 2.3.7 1.4-.8L9.6 3ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z', bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4', spark: 'm12 3 3 6 6 3-6 3-3 6-3-6-6-3 6-3Z', camera: 'M4 6h4l2-3h4l2 3h4v14H4ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z', mic: 'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 10v2a7 7 0 0 0 14 0v-2M12 19v3', stop: 'M7.5 7.5h9v9h-9Z', send: 'm5 12 7-7 7 7M12 5v15',
  boxes: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  box: 'M4 7l8-4 8 4-8 4-8-4Zm0 0v10l8 4 8-4V7M12 11v10M8 5l8 4',
  check: 'm5 12 4 4L19 6', pencil: 'm4 16-1 5 5-1L20 8l-4-4ZM14 6l4 4', basket: 'M3 9h18l-2 11H5ZM8 9l4-6 4 6M9 13v3m6-3v3',
  home: 'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z', cal: 'M4 6h16v15H4ZM4 10h16M8 3v5M16 3v5', down: 'm6 9 6 6 6-6', up: 'm6 15 6-6 6 6', chev: 'm9 6 6 6-6 6', bin: 'M4 7h16M10 11v6M14 11v6M9 7V4h6v3M6 7l1 13h10l1-13',
};
// The back button always says "Back" and goes to the screen you came from.
const top = (_label, right = '') => `<div class="top"><button class="link backlink" data-act="back">${icon('back')}${t('back')}</button>${right}</div>`;
const h1 = (title, sub = '') => `<div class="page-heading"><h1>${esc(title)}</h1>${sub ? `<p class="sub">${esc(sub)}</p>` : ''}</div>`;
function setRow({ href = '', act = '', title, sub = '', value = '', control = '', code = '', className = '' }) {
  const tag = href ? 'a' : act ? 'button' : 'div';
  const attrs = href ? `href="${esc(href)}"` : act ? `type="button" data-act="${esc(act)}"` : '';
  const description = sub ? `<span class="row-m">${esc(sub)}</span>` : '';
  return `<${tag} class="row ${className}" ${attrs}>
    <span class="grow"><span class="row-t">${esc(title)}</span>
      ${code ? `<code class="home-id" data-testid="home-id">${esc(code)}</code>` : ''}
      ${code ? '' : description}</span>
    ${value !== '' ? `<span class="val">${esc(value)}</span>` : ''}
    ${href || act ? icon('chev', 'chev') : control}
    ${code ? description : ''}
  </${tag}>`;
}
// A switch between a few options, all visible; the active one is highlighted.
const seg = (label, act, options, current) => `<div class="seg" role="radiogroup" aria-label="${esc(label)}">${options.map(([v, text, lang]) => `<button role="radio" aria-checked="${v === current}" class="${v === current ? 'on' : ''}" data-act="${act}" data-v="${v}" ${lang ? `lang="${lang}"` : ''}>${esc(text)}</button>`).join('')}</div>`;
const langSwitch = () => seg(t('language'), 'setLang', [['en', 'English', 'en'], ['ko', '한국어', 'ko'], ['ru', 'Русский', 'ru']], getLang());
const binBtn = (act, id, label, disabled = false) => `<button type="button" class="round flat" data-act="${act}" data-id="${id}" aria-label="${esc(label)}" ${disabled ? 'disabled' : ''}>${icon('bin')}</button>`;
const itemRow = (i, withCat = true) => `<a class="row item-row" href="#/item/${i.id}"><span class="row-icon">${icon('box')}</span><span class="grow"><span class="row-t">${esc(i.name)}</span><span class="row-m">${meta(i, withCat)}</span></span>${pill(i)}</a>`;
const card = (inner) => `<div class="card">${inner}</div>`;
const empty = (text, symbol = '') => `<p class="empty">${symbol ? `<span class="empty-icon">${icon(symbol)}</span>` : ''}<span>${esc(text)}</span></p>`;

function nav(active) {
  const n = S.items.filter(needsAttention).length + duePurchases().length;
  const tab = (name, href, ic, label, dot = '') => `<a class="tab ${active === name ? 'on' : ''}" href="${href}" ${active === name ? 'aria-current="page"' : ''}>${icon(ic)}<span>${esc(label)}</span>${dot}</a>`;
  return `<nav class="nav" aria-label="${t('mainNav')}">${tab('home', '#/home', 'home', t('home'))}${tab('assistant', '#/assistant', 'spark', t('assistant'))}${tab('alerts', '#/alerts', 'bell', t('reminders'), n ? `<span class="dot">${n}</span>` : '')}</nav>`;
}

function vWelcome() {
  return `<main class="page welcome"><div class="lang-top">${langSwitch()}</div>
    <header class="welcome-head"><span class="brand-mark">${icon('home')}</span><div class="page-heading"><h1 class="brand">${t('appName')}</h1><p class="sub">${t('tagline')}</p></div></header>
    <div class="welcome-actions">
      <div class="welcome-option">
        <button type="button" class="btn pri big" data-act="guest" aria-describedby="guest-note">${t('startGuest')}</button>
        <p id="guest-note" class="small muted">${t(MOCK_MODE ? 'guestMockNote' : 'guestNote')}</p>
      </div>
      <div class="welcome-option">
        <button type="button" class="btn big google-signin" data-act="google" aria-describedby="google-status"><img src="./icons/google-g.png" width="20" height="20" alt="">${t('withGoogle')}</button>
        <p id="google-status" class="small muted">${t('googleNote')}</p>
      </div>
    </div>
    <section class="join" aria-labelledby="join-title">
      <h2 id="join-title">${t('haveCode')}</h2>
      <form id="join-form" class="field" novalidate>
        <div class="inline start"><div class="fl-wrap grow">${floating('code', t('codePlaceholder'), 'data-v="code" maxlength="24" autocapitalize="off" spellcheck="false"')}<p class="msg" role="alert"></p></div><button class="btn soft">${t('join')}</button></div>
      </form>
      <details class="join-help">
        <summary>${t('homeIdHelp')}${icon('down', 'chev')}</summary>
        <div class="join-copy"><p>${t('tip_code', { settings: t('settings') })}</p><p>${t('homeIdPrivacy')}</p></div>
      </details>
    </section>
    </main>`;
}

const ONBOARDING = [
  ['tourHomeTitle', 'tourHomeBody', 'myHome', 'home'],
  ['tourAddTitle', 'tourAddBody', 'assistant', 'spark'],
  ['tourShopTitle', 'tourShopBody', 'shoppingList', 'basket'],
  ['tourAlertsTitle', 'tourAlertsBody', 'reminders', 'bell'],
];

// The pictures in the first-use tour are small copies of the real screens: the same blocks, the same labels (the same
// translation keys) and the same bottom bar, so that what a new user is shown is what they then find in the app.
function onboardingPreview(step) {
  const milk = esc(t('demoSeoulMilk'));
  const due = `<span class="pill soon">${esc(t('daysLeft', { n: 2 }))}</span>`;
  const bar = (active) => `<div class="tour-nav">${[['home', 'home', 'home'], ['assistant', 'spark', 'assistant'], ['alerts', 'bell', 'reminders']]
    .map(([id, symbol, label]) => `<span class="${id === active ? 'on' : ''}">${icon(symbol)}${t(label)}</span>`).join('')}</div>`;
  switch (step) {
    case 0:
      return `<div class="tour-stock"><div class="tour-stock-top"><span class="tour-stock-icon">${icon('boxes')}</span><span><strong>${t('viewAllInventory')}</strong><small>${esc(t('totalItems', { n: 4 }))}</small></span>${icon('chev')}</div>
          <span class="tour-stock-add">${icon('plus')}${t('addManuallyBtn')}</span></div>
        <p class="tour-section">${t('needsAttention')}</p>
        <div class="tour-row"><span class="grow">${milk}</span>${due}</div>${bar('home')}`;
    case 1:
      return `<div class="tour-preview-chat">
          <p class="tour-chat-user">${t('tourAddExample')}</p>
          <p class="tour-chat-reply">${icon('check')}<span>${t('tourAddReply')}</span></p>
        </div>
        <div class="tour-composer"><span class="tour-round">${icon('camera')}</span><span class="tour-round">${icon('mic')}</span><span class="tour-input">${t('tourInput')}</span><span class="tour-round send">${icon('send')}</span></div>${bar('assistant')}`;
    case 2:
      return `<div class="tour-shop-form"><span class="tour-input">${t('addToBuy')}</span><span class="tour-btn">${t('add')}</span></div>
        <div class="tour-row"><span class="tour-check">${icon('check')}</span><span class="grow">${milk}</span><small>×2</small></div>
        <div class="tour-row"><span class="tour-check off"></span><span class="grow">${esc(t('demoEyeDrops'))}</span><small>×1</small></div>`;
    case 3:
      return `<div class="tour-push"><span>${t('pushIsOff')}</span><span class="tour-btn">${t('pushTurnOn')}</span></div>
        <div class="tour-row"><span class="grow">${milk}</span>${due}</div>${bar('alerts')}`;
  }
}

function vOnboarding(step) {
  const [title, body, screen, symbol] = ONBOARDING[step];
  const last = step === ONBOARDING.length - 1;
  return `<main class="page onboarding" aria-labelledby="tour-heading">
    <header class="tour-header"><span class="tour-brand">${icon('home')}${t('appName')}</span>
      <button type="button" class="link" data-act="endOnboarding">${t('skip')}</button></header>
    <div class="tour-content">
      <div class="tour-progress" role="img" aria-label="${esc(t('tourProgress', { step: step + 1, total: ONBOARDING.length }))}">
        ${ONBOARDING.map((_, n) => `<span class="${n === step ? 'current' : ''}"></span>`).join('')}
      </div>
      <div class="tour-copy"><h1 id="tour-heading" tabindex="-1">${t(title)}</h1><p>${t(body)}</p></div>
      <div class="tour-preview" aria-hidden="true"><div class="tour-screen">
        <div class="tour-screen-title">${icon(symbol)}<strong>${t(screen)}</strong></div>
        ${onboardingPreview(step)}
      </div></div>
    </div>
    <footer class="tour-actions">${step > 0 ? `<button type="button" class="btn soft" data-act="onboardingStep" data-step="${step - 1}">${t('tourPrevious')}</button>` : ''}
      ${last ? `<button type="button" class="btn pri big" data-act="endOnboarding">${t('tourStart')}</button>`
        : `<button type="button" class="btn pri big" data-act="onboardingStep" data-step="${step + 1}">${t('tourNext')}</button>`}</footer>
  </main>`;
}
// Input whose label starts inside the box and moves up onto its top edge once you type, so it never disappears.
const floating = (name, label, attrs = '') => `<label class="fl"><input name="${name}" placeholder=" " autocomplete="off" ${attrs}><span>${esc(label)}</span></label>`;
const infoBtn = () => `<button type="button" class="info" data-act="tip" aria-expanded="false" aria-label="${t('tipWhat')}">i</button>`;

const SECTION_VIEW = {
  attention() {
    const list = S.items.filter(needsAttention).sort(urgency);
    // Items whose reminder was put off are still due: the empty state says so instead of "nothing is due".
    const later = S.items.filter((i) => dueSoon(i) && snoozed(i)).length;
    return `<section><div class="h2"><h2>${t('needsAttention')}</h2>${list.length > 3 ? `<a class="link" href="#/alerts">${t('seeAll', { n: list.length })}</a>` : !list.length && later ? `<a class="link" href="#/alerts">${t('reminders')}</a>` : ''}</div>${list.length ? card(list.slice(0, 3).map((i) => itemRow(i)).join('')) : empty(later ? t('nothingNowLater', { n: later }) : t('nothingDue'), 'check')}</section>`;
  },
  categories() {
    const tile = (href, name, list, dark = '') => {
      // Already expired and only due soon are counted apart: "due soon" on an expired item hides that it is too late.
      const attention = list.filter(needsAttention), over = attention.filter((i) => info(i).status === 'expired').length, soon = attention.length - over;
      return `<a class="tile ${dark}" href="${href}"><span class="tile-icon">${icon(dark ? 'boxes' : 'box')}</span><span class="tile-n">${esc(name)}</span><span class="tile-m">${t('nItems', { n: list.length })}${over ? `<br><b class="over">${t('nOverdue', { n: over })}</b>` : ''}${soon ? `<br><b class="warn">${t('nDue', { n: soon })}</b>` : ''}</span></a>`;
    };
    const uncategorized = S.items.filter((i) => !i.category_id);
    return `<section><div class="h2"><h2>${t('categories')}</h2><a class="link" href="#/categories">${t('edit')}</a></div><div class="tiles">${tile('#/items/all', t('allItems'), S.items, 'all')}${S.cats.map((c) => tile(`#/items/${c.id}`, c.name, S.items.filter((i) => i.category_id === c.id))).join('')}${uncategorized.length ? tile('#/items/none', t('uncategorized'), uncategorized) : ''}<button class="tile add" data-act="newCat"><span class="tile-n">${t('newCategory')}</span></button></div></section>`;
  },
  recent() {
    const list = [...S.items].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 3);
    return `<section><div class="h2"><h2>${t('recentlyAdded')}</h2></div>${list.length ? card(list.map((i) => itemRow(i)).join('')) : empty(t('noItemsYet'))}</section>`;
  },
  shopping() {
    const list = S.shop.filter((x) => !x.checked);
    return `<section><div class="h2"><h2>${t('shoppingList')}</h2><a class="link" href="#/shopping">${t('viewShopping')}${icon('chev', 'chev')}</a></div>
      ${list.length ? `<div class="card">${list.slice(0, 3).map((x) => `<a class="row shop-preview-row" href="#/shopping"><span class="row-t grow">${esc(x.name)}</span><span class="muted small">${esc(qty(x))}</span></a>`).join('')}${list.length > 3 ? `<p class="small muted shop-extra">${esc(t('andMoreItems', { n: list.length - 3 }))}</p>` : ''}</div>` : empty(t('nothingToBuy'), 'basket')}</section>`;
  },
  low() {
    const list = S.items.filter((i) => i.running_out);
    return `<section><div class="h2"><h2>${t('runningLow')}</h2></div>${list.length ? card(list.slice(0, 3).map((i) => itemRow(i)).join('')) : empty(t('nothingLow'))}</section>`;
  },
};

function vHome() {
  const date = new Date().toLocaleDateString(getLocale(), { weekday: 'long', day: 'numeric', month: 'long' });
  const sections = S.layout.order.filter((x) => !S.layout.hidden.includes(x)).map((x) => SECTION_VIEW[x]()).join('');
  return `<main class="page home-page with-nav"><header class="home-head"><div class="page-heading"><p class="home-date">${esc(date)}</p><h1>${esc(S.hh.name)}</h1></div><div class="inline"><a class="round" href="#/items/all?focus=1" aria-label="${t('search')}">${icon('search')}</a><a class="round" href="#/more" aria-label="${t('settings')}">${icon('settings')}</a></div></header>
    <section class="home-stock" aria-label="${t('allItems')}">
      <a class="stock-summary" href="#/items/all"><span class="stock-icon">${icon('boxes')}</span><span class="stock-label">${t('viewAllInventory')}</span><span class="stock-count">${esc(t('totalItems', { n: S.items.length }))}</span>${icon('chev', 'stock-chevron')}</a>
      <a class="btn stock-add" href="#/edit/new">${icon('plus')}${t('addManuallyBtn')}</a>
    </section>
    <a class="assist-card" href="#/assistant"><span class="assist-icon">${icon('spark')}</span><span class="grow"><span class="assist-h">${t('assistant')}</span><span class="assist-in">${t('assistCard')}</span></span>${icon('chev', 'chev')}</a>
    ${sections}<a class="link center" href="#/customize">${t('customizeHome')}</a></main>${nav('home')}`;
}

function listFor(id) {
  const q = S.q.trim().toLowerCase();
  let list = S.items;
  // A search always covers every category, and the screen says so.
  if (q) list = list.filter((i) => [i.name, catName(i.category_id), i.location, i.notes].join(' ').toLowerCase().includes(q));
  else if (id === 'none') list = list.filter((i) => !i.category_id);
  else if (id !== 'all') list = list.filter((i) => i.category_id === id);
  const f = { all: () => true, soon: needsAttention, opened: (i) => !!i.opened_on, low: (i) => i.running_out, nodate: (i) => !i.due_date }[S.filter];
  return { base: list, shown: list.filter(f).sort(urgency) };
}
function resultsHtml(id) {
  const { shown } = listFor(id);
  if (!shown.length) return empty(S.q ? t('noMatch', { q: S.q }) : S.filter !== 'all' ? t('noneInFilter') : t('noItemsHere'));
  return card(shown.map((i) => (S.filter === 'soon' ? expandedRow(i) : itemRow(i, id === 'all' || !!S.q))).join(''));
}
function expandedRow(i) {
  return `<div class="row col"><a class="row bare" href="#/item/${i.id}"><span class="grow"><span class="row-t">${esc(i.name)}</span><span class="row-m">${meta(i)}</span></span>${pill(i)}</a>${quickBtns(i)}</div>`;
}
// The shopping quantity is a purchase target. Stock changes only when the entry is checked.
async function addShopping(entry, itemId = null) {
  const row = await api.insert('shopping_entries', { ...entry, household_id: S.hh.id, item_id: itemId });
  await load('shop'); render();
  toast(t('addedToShopping', { name: entry.name }), async () => {
    const removed = await api.removePendingShopping(row.id);
    await load('shop'); render(); toast(t(removed ? 'undone' : 'uncheckToEdit'));
  });
  return row;
}

function shopDialog(source, edit = false) {
  const trigger = document.activeElement;
  return new Promise((resolve) => {
    const title = edit ? t('editShoppingEntry') : t('addToShopping');
    $('#modal').innerHTML = `<div class="backdrop"><form class="sheet" id="shop-edit" role="dialog" aria-modal="true" aria-labelledby="shop-title" novalidate>
      <h2 id="shop-title">${title}</h2>
      ${field('shop-name', t('name'), textCtl('shop-name', source.name, 'maxlength="120" data-v="name"'), { req: true })}
      <div class="grid2">${field('shop-qty', t('howMany'), textCtl('shop-qty', source.quantity, 'inputmode="decimal" data-v="qty"'), { req: true })}
      ${field('shop-unit', t('unit'), textCtl('shop-unit', source.unit, 'maxlength="20"'))}</div>
      ${source.rebuy || edit ? `<label class="check"><input type="checkbox" name="remind" ${source.purchase_remind_at ? 'checked' : ''}>${t('purchaseRemind')}</label>
      <div id="shop-when" ${source.purchase_remind_at ? '' : 'hidden'}>${field('shop-when', t('exactMoment'), `<input id="f-shop-when" name="shop-when" type="datetime-local" value="${localInput(source.purchase_remind_at || tomorrowAtNine().toISOString())}">`)}</div>` : ''}
      <div class="row-btns"><button type="button" class="btn soft" data-ask="cancel">${t('cancel')}</button><button type="submit" class="btn pri">${t(edit ? 'save' : 'add')}</button></div></form></div>`;
    const form = $('#shop-edit');
    const done = (value) => { closeDialog(trigger); resolve(value); };
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const invalid = [...form.querySelectorAll('[data-v]')].filter((el) => check(el, true));
      if (invalid.length) return invalid[0].focus();
      const quantity = Number(form.elements['shop-qty'].value.replace(',', '.'));
      if (Number(quantity.toFixed(2)) !== quantity) {
        const el = form.elements['shop-qty']; mark(el, t('shopDecimalLimit')); return el.focus();
      }
      // The reminder to buy has its own date and time; tomorrow 09:00 is only the starting value.
      const remind = form.elements.remind, whenBox = form.elements['shop-when'];
      const when = remind?.checked ? new Date(whenBox.value) : null;
      if (when && (Number.isNaN(+when) || +when <= Date.now())) { mark(whenBox, t('errFutureTime')); return whenBox.focus(); }
      const reminder = remind ? { purchase_remind_at: when ? when.toISOString() : null } : {};
      done({ name: form.elements['shop-name'].value.trim(), quantity, unit: form.elements['shop-unit'].value.trim(), ...reminder });
    });
    form.elements.remind?.addEventListener('change', (e) => { $('#shop-when').hidden = !e.target.checked; });
    form.querySelector('[data-ask]').addEventListener('click', () => done(null));
    dismissable(() => done(null));
    form.elements[edit ? 'shop-name' : 'shop-qty'].focus();
  });
}

const quickBtns = (i) => `<div class="row-btns"><button class="btn line" data-act="usedOne" data-id="${i.id}">${t('usedOne')}</button><button class="btn line" data-act="usedUp" data-id="${i.id}">${t('usedUp')}</button><button class="btn line" data-act="threw" data-id="${i.id}">${t('threwAway')}</button></div>`;

function vItems(r) {
  const id = r.id || 'all';
  const { base } = listFor(id);
  const count = (key, fn) => base.filter(fn).length;
  const chips = [['all', t('fAll'), base.length], ['soon', t('needsAttention'), count('soon', needsAttention)], ['opened', t('fOpened'), count('o', (i) => !!i.opened_on)], ['low', t('fLow'), count('l', (i) => i.running_out)], ['nodate', t('fNoDate'), count('n', (i) => !i.due_date)]];
  const title = S.q ? t('searchResults') : id === 'all' ? t('allItems') : id === 'none' ? t('uncategorized') : catName(id);
  return `<main class="page with-nav with-fab">${top(t('home'), `<a class="link" href="#/shopping">${icon('basket')}${t('shoppingList')}</a>`)}${h1(title, S.q ? t('searchingAll') : t('sortedByDue', { n: base.length }))}
    <label class="search">${icon('search')}<input id="search" type="search" value="${esc(S.q)}" placeholder="${t('searchPlaceholder')}" aria-label="${t('search')}"></label>
    <div class="chips" role="group" aria-label="${t('filter')}">${chips.map(([k, label, n]) => `<button class="chip ${S.filter === k ? 'on' : ''}" aria-pressed="${S.filter === k}" data-act="filter" data-f="${k}">${esc(label)} ${n}</button>`).join('')}</div>
    <div id="results">${resultsHtml(id)}</div></main>
    <a class="fab" href="#/edit/new${cat(id) ? `?cat=${id}` : ''}">${icon('plus')}${cat(id) ? t('addTo', { c: catName(id) }) : t('addItem')}</a>${nav('home')}`;
}

function vItem(r) {
  const i = item(r.id);
  // Opened straight at an item that is not in this home: that is a notification for another home or another browser's sign-in.
  if (!i) return `<main class="page">${top(t('back'))}${empty(t(S.arrivedAt === r.id ? 'itemNotHere' : 'itemGone'))}${S.arrivedAt === r.id ? '' : `<a class="btn line" href="#/archive">${t('archive')}</a>`}</main>`;
  const kv = (k, v) => `<div class="kv"><span>${esc(k)}</span><b>${esc(v)}</b></div>`;
  const openBlock = i.after_opening_days
    ? (i.opened_on
      ? `${kv(t('opened'), fmtDate(i.opened_on))}<p class="small muted">${t('useBy', { d: fmtDate(i.due_date) })}</p><button class="btn line" data-act="unopen" data-id="${i.id}">${t('clearOpened')}</button>`
      : `${kv(t('opened'), t('notYet'))}<p class="q">${t('haveYouOpened')}</p><div class="row-btns"><button class="btn pri" data-act="openToday" data-id="${i.id}">${t('openedToday')}</button><button class="btn line" data-act="openOther" data-id="${i.id}">${t('anotherDate')}</button></div><p class="small muted">${t('ifOpenedToday', { d: fmtDate(useByIfOpened(i, today())) })}</p>`)
    : `<button class="link" data-act="setPao" data-id="${i.id}">${t('addAfterOpening')}</button>`;
  const own = ownRules(i), effective = rulesFor(i);
  return `<main class="page">${top(catName(i.category_id), `<a class="link" href="#/edit/${i.id}">${t('edit')}</a>`)}
    <div class="top">${h1(i.name, `${catName(i.category_id)} · ${qty(i)}${i.location ? ' · ' + i.location : ''}`)}${pill(i)}</div>
    <div class="card pad">${i.date_type !== 'none' ? kv(t('dt_' + i.date_type), i.printed_date ? fmtDate(i.printed_date) + (i.estimated ? ` (${t('estimated')})` : '') : t('notSet')) : kv(t('date'), t('noDate'))}${i.planned_install_on ? kv(t('plannedInstall'), fmtDate(i.planned_install_on)) : ''}${i.after_opening_days ? kv(t('afterOpening'), t('withinDays', { n: i.after_opening_days })) : ''}${openBlock}</div>
    ${quickBtns(i)}
    ${i.interval_days ? `<button class="btn line" data-act="replaced" data-id="${i.id}">${t('replacedToday', { n: i.interval_days })}</button>` : ''}
    <div class="card pad"><div class="kv"><span>${t('remindersN', { n: effective.length })}</span><b>${own.length ? t('ownReminders') : t('usingDefaults')}</b></div><p class="small muted">${esc(effective.map(ruleSummary).join(' · ') || t('noReminders'))}</p><a class="btn line" href="#/reminders/${i.id}">${icon('bell')}${t('changeReminders')}</a>
      ${snoozed(i) ? `<p class="small muted">${esc(t('snoozedUntil', { d: fmtDateTime(i.snoozed_until) }))}</p><button class="btn line" data-act="wake" data-id="${i.id}">${t('remindNow')}</button>`
        : dueSoon(i) ? `<button class="btn line" data-act="snooze" data-id="${i.id}">${t('remindLater')}</button>` : ''}</div>
    <button class="btn line" data-act="toShop" data-id="${i.id}">${t('addToShopping')}</button>
    ${i.notes ? `<p class="notes">${esc(i.notes)}</p>` : ''}
    <button class="btn line" data-act="toArchive" data-id="${i.id}">${t('moveToArchive')}</button>
    <button class="btn line danger-t" data-act="delForever" data-id="${i.id}">${icon('bin')}${t('deleteForever')}</button></main>`;
}

function blankDraft(r) {
  return { id: null, name: S.q || '', category_id: cat(r.q.get('cat')) ? r.q.get('cat') : '', quantity: '1', unit: '', printed_date: '', after_opening_days: '', date_type: 'expiration', estimated: false, location: '', notes: '', manufactured_on: '', planned_install_on: '', interval_days: '', opened_on: '', running_out: false };
}
const DATE_FIELDS = ['printed_date', 'opened_on', 'manufactured_on', 'planned_install_on'];
// One labelled field: label (with * when required), an (i) button that shows what the field is for, the control, and a line for the red message.
function field(name, label, control, { tipKey = '', req = false } = {}) {
  return `<div class="field"><div class="lab-row"><label for="f-${name}">${label}${req ? ` <span class="req" title="${t('required')}">*</span>` : ''}</label>${tipKey ? infoBtn() : ''}</div>${tipKey ? `<p class="tip" hidden>${t(tipKey)}</p>` : ''}${control}<p class="msg" role="alert"></p></div>`;
}
// "Use within N … after opening" and "Replace every N …": typed in hours, days, weeks or months, saved in whole days.
const SPAN_UNITS = { after_opening_days: ['hours', 'days', 'weeks', 'months'], interval_days: ['days', 'weeks', 'months'] };
const SPAN_MAX = { hours: 999, days: 3650, weeks: 520, months: 119 };
const spanDays = (n, unit) => { const v = Number(n); if (!v) return null; return Math.max(1, unit === 'hours' ? Math.ceil(v / 24) : unit === 'weeks' ? v * 7 : unit === 'months' ? Math.round(v * 30.44) : v); };
const spanCtl = (name, d) => `<div class="inline">${textCtl(name, d[name], 'data-v="span" inputmode="numeric" class="tiny"')}<select name="${name}_unit" aria-label="${t('unit')}">${SPAN_UNITS[name].map((u) => `<option value="${u}" ${(d[name + '_unit'] || 'days') === u ? 'selected' : ''}>${t('u_' + u, { n: 2 })}</option>`).join('')}</select></div>`;
const textCtl = (name, value, attrs = '') => `<input id="f-${name}" name="${name}" value="${esc(value ?? '')}" autocomplete="off" ${attrs}>`;
// Dates are typed in the format chosen under Settings → Date format; the calendar button opens the phone's own picker.
const dateCtl = (name, value, max = '') => `<div class="datebox"><input id="f-${name}" name="${name}" value="${esc(value ?? '')}" data-v="date" ${max ? `data-max="${max}"` : ''} inputmode="numeric" autocomplete="off" placeholder="${datePlaceholder()}" maxlength="10"><button type="button" class="round flat" data-act="pick" data-for="${name}" aria-label="${t('calendar')}">${icon('cal')}</button><input type="date" class="native-date" tabindex="-1" aria-hidden="true" data-native="${name}" min="1990-01-01" max="${max === 'today' ? today() : '2099-12-31'}"></div>`;

function vEdit(r) {
  if (!S.draft || S.draft._for !== r.id) {
    const src = r.id === 'new' ? blankDraft(r) : item(r.id);
    if (!src) return `<main class="page">${top(t('back'))}${empty(t('itemGone'))}</main>`;
    S.draft = { ...src, _for: r.id, quantity: String(num(src.quantity)) };
    DATE_FIELDS.forEach((k) => { S.draft[k] = src[k] ? fmtDate(src[k]) : ''; });
    S.more = !!(src.after_opening_days || src.opened_on || src.planned_install_on);
    S.draftStart = JSON.stringify(S.draft);
  }
  const d = S.draft;
  return `<main class="page with-save"><div class="top"><button class="link" data-act="back">${t('cancel')}</button><h1 class="h-small">${r.id === 'new' ? t('newItem') : t('editItem')}</h1><span class="spacer"></span></div>
    <form id="item-form" novalidate>
    ${!AI_ON ? '' : d.id ? `<button type="button" class="btn soft" data-act="itemToAssistant">${icon('spark')}${t('editWithAssistant')}</button>`
      : `<button type="button" class="assist-entry" data-act="itemToAssistant"><span class="assist-icon">${icon('camera')}</span><span class="grow"><span class="row-t">${t('addWithAssistant')}</span><span class="row-m">${t('addWithAssistantSub')}</span></span>${icon('chev', 'chev')}</button>`}
    <p class="small muted"><span class="req">*</span> ${t('required')}</p>
    ${field('name', t('name'), textCtl('name', d.name, 'data-v="name" maxlength="120"'), { req: true })}
    <div class="field"><div class="lab-row"><span class="lab">${t('category')}</span>${infoBtn()}</div><p class="tip" hidden>${t('tip_category')}</p><div class="chips wrap">${S.cats.map((c) => `<button type="button" class="chip big ${d.category_id === c.id ? 'on' : ''}" aria-pressed="${d.category_id === c.id}" data-act="pickCat" data-id="${c.id}">${esc(c.name)}</button>`).join('')}<button type="button" class="chip big dashed" data-act="newCatInForm">${t('newCategory')}</button></div></div>
    <div class="grid2">${field('quantity', t('howMany'), `<div class="stepper"><button type="button" data-act="step" data-d="-1" aria-label="${t('fewer')}">−</button><input id="f-quantity" name="quantity" inputmode="decimal" data-v="qty" value="${esc(d.quantity)}" autocomplete="off"><button type="button" data-act="step" data-d="1" aria-label="${t('moreQty')}">+</button></div>`, { tipKey: 'tip_qty' })}
    ${field('unit', t('unit'), textCtl('unit', d.unit, `maxlength="20" placeholder="${t('unitPlaceholder')}"`), { tipKey: 'tip_unit' })}</div>
    ${field('printed_date', t('dateOnPackage'), dateCtl('printed_date', d.printed_date), { tipKey: 'tip_date' })}
    <button type="button" class="row cardlike" data-act="toggleMore" aria-expanded="${S.more}"><span class="grow"><span class="row-t">${t('moreDetails')}</span><span class="row-m">${t('moreDetailsSub')}</span></span>${icon(S.more ? 'up' : 'down')}</button>
    ${S.more ? `${field('after_opening_days', t('afterOpeningUse'), spanCtl('after_opening_days', d), { tipKey: 'tip_pao' })}
      ${field('opened_on', t('openedOn'), dateCtl('opened_on', d.opened_on, 'today'), { tipKey: 'tip_openedOn' })}
      ${field('date_type', t('dateType'), `<select id="f-date_type" name="date_type">${['expiration', 'bestBefore', 'sellBy', 'replaceBy', 'none'].map((k) => `<option value="${k}" ${d.date_type === k ? 'selected' : ''}>${t('dt_' + k)}</option>`).join('')}</select>`, { tipKey: 'tip_dateType' })}
      <div class="field"><div class="lab-row"><label class="check"><input type="checkbox" name="estimated" ${d.estimated ? 'checked' : ''}>${t('dateEstimated')}</label>${infoBtn()}</div><p class="tip" hidden>${t('tip_estimated')}</p></div>
      ${field('manufactured_on', t('madeOn'), dateCtl('manufactured_on', d.manufactured_on, 'today'), { tipKey: 'tip_madeOn' })}
      ${field('interval_days', t('replaceEvery'), spanCtl('interval_days', d), { tipKey: 'tip_replace' })}
      ${field('planned_install_on', t('plannedInstall'), dateCtl('planned_install_on', d.planned_install_on), { tipKey: 'tipInstall' })}
      ${field('location', t('location'), textCtl('location', d.location, `maxlength="80" placeholder="${t('locationPlaceholder')}"`), { tipKey: 'tip_location' })}
      <div class="field"><div class="lab-row"><label class="check"><input type="checkbox" name="running_out" ${d.running_out ? 'checked' : ''}>${t('markLow')}</label>${infoBtn()}</div><p class="tip" hidden>${t('tip_low')}</p></div>
      ${field('notes', t('notes'), `<textarea id="f-notes" name="notes" maxlength="1000" rows="3">${esc(d.notes ?? '')}</textarea>`)}` : ''}
    ${r.id === 'new' ? `<p class="small muted">${t('remindersDefaultNote')}</p>` : `<a class="btn line" href="#/reminders/${r.id}">${icon('bell')}${t('changeReminders')}</a>`}
    <p id="form-error" class="error" role="alert"></p>
    <div class="savebar"><button class="btn pri big" type="submit">${t('save')}</button></div></form></main>`;
}
const draftChanged = () => !!S.draft && JSON.stringify(S.draft) !== S.draftStart;
function readForm() {
  const f = $('#item-form');
  if (!f || !S.draft) return;
  for (const el of f.elements) {
    if (!el.name) continue;
    S.draft[el.name] = el.type === 'checkbox' ? el.checked : el.value;
  }
}

// What tells an item apart from another one with the same name: category, how many, date.
function itemNow(i) {
  const parts = [i.category_id ? cat(i.category_id)?.name : '', `${String(i.quantity ?? '').trim() || 1}${i.unit ? ' ' + i.unit : ''}`,
    i.printed_date && i.date_type !== 'none' ? `${t('dt_' + i.date_type)} ${toIso(i.printed_date) || i.printed_date}` : '',
    i.opened_on ? `${t('openedOn')} ${toIso(i.opened_on) || i.opened_on}` : ''];
  return parts.filter(Boolean).join(', ');
}
function itemAssistantDraft(draft, original) {
  const editing = Boolean(draft.id);
  const fields = [
    ['name', 'name'], ['quantity', 'handoffQuantity'], ['unit', 'unit'], ['category_id', 'category'],
    ['printed_date', 'dateOnPackage'], ['date_type', 'dateType'], ['manufactured_on', 'madeOn'],
    ['opened_on', 'openedOn'], ['after_opening_days', 'afterOpeningUse'], ['interval_days', 'replaceEvery'],
    ['planned_install_on', 'plannedInstall'], ['location', 'location'], ['running_out', 'markLow'],
    ['estimated', 'dateEstimated'], ['notes', 'notes'],
  ];
  const details = [];
  for (const [key, label] of fields) {
    const value = key in SPAN_UNITS ? (spanDays(draft[key], draft[key + '_unit']) ?? '') : draft[key];
    if (editing && String(value ?? '').trim() === String(original[key] ?? '').trim()) continue;
    if (!editing && (value === false || !String(value ?? '').trim() || (key === 'quantity' && value === '1') ||
        key === 'name' || (key === 'date_type' && !draft.printed_date && value === 'expiration'))) continue;
    let labelValue = typeof value === 'boolean' ? t(value ? 'handoffYes' : 'handoffNo') : String(value ?? '').trim();
    if (key === 'category_id') labelValue = cat(value)?.name || t('uncategorized');
    if (key === 'date_type') labelValue = t('dt_' + value);
    if (DATE_FIELDS.includes(key)) labelValue = toIso(value) || labelValue;
    details.push(`${t(label)} ${labelValue.replace(/\s+/g, ' ') || t('notSet')}`);
  }
  const name = draft.name.trim();
  if (!editing && !name && !details.length) return '';
  // An edit always names the item with what it has now: two items can share a name, and with nothing changed yet
  // the person only has to say what to change. The text ends with a space, ready to go on typing.
  const now = editing ? itemNow(original) : '';
  const request = editing ? t('handoffEdit', { name: original.name }) + (now ? ` (${t('handoffNow', { v: now })})` : '') + '.'
    : name ? t('handoffAddNamed', { name }) : t('handoffAdd');
  if (editing && !details.length) return `${request} `;
  return [request, ...details].join(' · ').slice(0, 2000);
}

function ruleSummary(r) {
  const when = r.anchor === 'fixed' ? fmtDateTime(r.fixed_at)
    : r.anchor === 'opened' ? (r.offset_amount ? t('nAfterOpening', { n: r.offset_amount, u: t('u_' + r.offset_unit, { n: r.offset_amount }) }) : t('onOpeningDay'))
      : (r.offset_amount ? t('nBefore', { n: r.offset_amount, u: t('u_' + r.offset_unit, { n: r.offset_amount }) }) : t('onTheDay'));
  const at = r.anchor === 'fixed' ? '' : ', ' + r.at_time.slice(0, 5);
  const rep = r.repeat_every_amount ? ' · ' + t('everyN', { n: r.repeat_every_amount, u: t('u_' + r.repeat_every_unit, { n: r.repeat_every_amount }) }) + (r.repeat_count ? ' ×' + r.repeat_count : ' ' + t('untilDone')) : '';
  return when + at + rep;
}
function firstFire(r, i) {
  if (r.anchor === 'fixed') return r.fixed_at ? new Date(r.fixed_at) : null;
  const base = r.anchor === 'opened' ? i?.opened_on : i?.due_date;
  if (!base) return null;
  const [hh, mm] = r.at_time.split(':').map(Number);
  const d = parse(base); d.setHours(hh, mm, 0, 0);
  const ms = { minutes: 6e4, hours: 36e5, days: 864e5, weeks: 6048e5 }[r.offset_unit] * r.offset_amount;
  return new Date(d.getTime() + (r.anchor === 'opened' ? ms : -ms));
}
function vReminders(r) {
  const isDefault = r.id === 'default';
  const i = isDefault ? null : item(r.id);
  if (!isDefault && !i) return `<main class="page">${top(t('back'))}${empty(t('itemGone'))}</main>`;
  const own = S.rules.filter((x) => (isDefault ? !x.item_id : x.item_id === r.id));
  const defaults = defaultsFor(i);
  const unitSel = (name, cur) => `<select name="${name}" aria-label="${t('unit')}">${UNITS.map((u) => `<option value="${u}" ${cur === u ? 'selected' : ''}>${t('u_' + u, { n: 2 })}</option>`).join('')}</select>`;
  const box = (x, n) => {
    if (S.openRule !== x.id) return `<div class="card"><button class="row" data-act="openRule" data-id="${x.id}" aria-expanded="false"><span class="grow"><span class="row-t">${esc(ruleSummary(x))}</span><span class="row-m">${esc(x.applies_from ? t('onlyNewSince', { d: fmtDate(iso(new Date(x.applies_from))) }) : fireText(x, i))}</span></span>${icon('down')}</button></div>`;
    return `<form class="card pad rule" data-rule="${x.id}"><div class="inline between"><b>${t('reminderN', { n })}</b><span class="inline">${binBtn('delRule', x.id, t('deleteReminder'))}<button type="button" class="round flat" data-act="openRule" data-id="" aria-label="${t('closeReminder')}" aria-expanded="true">${icon('up')}</button></span></div>
      <div class="field"><span>${t('when')}</span><div class="inline"><input name="offset_amount" type="number" inputmode="numeric" min="0" max="10000" class="tiny" value="${x.offset_amount}" aria-label="${t('amount')}" ${x.anchor === 'fixed' ? 'disabled' : ''}>${unitSel('offset_unit', x.offset_unit)}<select name="anchor" aria-label="${t('relativeTo')}">${['due', 'opened', 'fixed'].map((a) => `<option value="${a}" ${x.anchor === a ? 'selected' : ''}>${t('a_' + a)}</option>`).join('')}</select></div></div>
      ${x.anchor === 'fixed' ? `<label class="field"><span>${t('exactMoment')}</span><input name="fixed_at" type="datetime-local" value="${x.fixed_at ? localInput(x.fixed_at) : ''}"></label>` : `<label class="inline between"><span class="lab">${t('atTime')}</span><input name="at_time" type="time" value="${x.at_time.slice(0, 5)}"></label>`}
      <label class="inline between"><span class="lab">${t('repeat')}</span><input type="checkbox" name="rep" class="sw" ${x.repeat_every_amount ? 'checked' : ''}></label>
      ${x.repeat_every_amount ? `<div class="inline"><span>${t('every')}</span><input name="repeat_every_amount" type="number" inputmode="numeric" min="1" max="10000" class="tiny" value="${x.repeat_every_amount}" aria-label="${t('amount')}">${unitSel('repeat_every_unit', x.repeat_every_unit)}</div>
        <label class="inline"><input type="radio" name="stop" value="count" ${x.repeat_count ? 'checked' : ''}>${t('stopAfter')}<input name="repeat_count" type="number" inputmode="numeric" min="1" max="100" class="tiny" value="${x.repeat_count || 3}" aria-label="${t('times')}">${t('moreTimes')}</label>
        <label class="inline"><input type="radio" name="stop" value="done" ${x.repeat_count ? '' : 'checked'}>${t('keepUntilDone')}</label>` : ''}
      <p class="hint">${esc(fireText(x, i))}</p><p class="error" role="alert"></p>${!x.item_id ? '' : S.rules.some((y) => y.id === x.template_id) ? `<p class="small muted">${t('isLinked')}</p>` : `<button type="button" class="btn line" data-act="makeDefault" data-id="${x.id}">${t('makeDefault')}</button>`}</form>`;
  };
  const inherited = !isDefault && !own.length;
  const shownRules = inherited ? defaults : own;
  const body = `${inherited ? `<p class="hint">${t('usingDefaultsLong')}</p>` : ''}${shownRules.map((x, n) => box(x, n + 1)).join('') || empty(t('noReminders'))}<button class="btn dashed" data-act="addRule" data-id="${r.id}">${t('addReminder')}</button>${!isDefault && own.length ? `<button class="link center" data-act="useDefaults" data-id="${r.id}">${t('backToDefaults')}</button>` : ''}`;
  return `<main class="page">${top(t('back'))}${h1(isDefault ? t('defaultReminders') : t('reminderSettings'), isDefault ? t('defaultRemindersSub') : `${i.name}${i.due_date ? ' · ' + t('dueOn', { d: fmtDate(i.due_date) }) : ''}`)}
    <p class="small muted">${t('autoSaved')}</p>${pushNotice()}${body}</main>`;
}
const localInput = (isoStr) => { const d = new Date(isoStr); return `${iso(d)}T${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
// A reminder time already past is not shown as the next one: the next repeat is, or it says why nothing will come.
// Reminders whose time was before the item was added are not sent later (the server does not backfill).
const UNIT_MS = { minutes: 6e4, hours: 36e5, days: 864e5, weeks: 6048e5 };
function nextFire(x, f) {
  if (f.getTime() >= Date.now()) return f;
  if (!x.repeat_every_amount) return null;
  const step = UNIT_MS[x.repeat_every_unit] * x.repeat_every_amount;
  const k = Math.ceil((Date.now() - f.getTime()) / step);
  if (!step || (x.repeat_count && k > x.repeat_count)) return null;
  return new Date(f.getTime() + k * step);
}
function fireText(x, i) {
  const f = firstFire(x, i);
  if (!f) return x.anchor === 'opened' ? t('firesAfterOpen') : i ? t('firesNeedsDate') : t('firesPerItem');
  const next = nextFire(x, f);
  if (!next) return t(i?.created_at && f < new Date(i.created_at) ? 'fireSkipped' : 'firePassed', { d: fmtDateTime(f) });
  if (next !== f) return t('firesNext', { d: fmtDateTime(next) });
  return t('firesAt', { d: fmtDateTime(f) }) + (x.repeat_every_amount ? ', ' + t('thenEvery', { n: x.repeat_every_amount, u: t('u_' + x.repeat_every_unit, { n: x.repeat_every_amount }) }) + (x.repeat_count ? ', ' + t('nMoreTimes', { n: x.repeat_count }) : ', ' + t('untilDone')) : '') + '.';
}

function purchaseRow(x) {
  return setRow({ href: '#/shopping', title: x.name, sub: t('purchaseReminderAt', { d: fmtDateTime(x.purchase_remind_at) }), value: qty(x) });
}

function vAlerts() {
  const purchases = duePurchases(), upcoming = purchaseReminders().filter((x) => +new Date(x.purchase_remind_at) > Date.now());
  // Put off: the one that comes back first is on top.
  const list = S.items.filter(needsAttention).sort(urgency), later = S.items.filter((i) => dueSoon(i) && snoozed(i)).sort((a, b) => String(a.snoozed_until).localeCompare(String(b.snoozed_until)) || urgency(a, b));
  return `<main class="page with-nav">${h1(t('reminders'), list.length + purchases.length ? t('toDealWith', { n: list.length + purchases.length }) : t('allClear'))}${pushNotice()}
    ${list.map((i) => `<div class="card pad"><a class="row bare" href="#/item/${i.id}"><span class="grow"><span class="row-t">${esc(i.name)}</span><span class="row-m">${meta(i)}</span></span>${pill(i)}</a>${quickBtns(i)}<button class="btn line" data-act="snooze" data-id="${i.id}">${t('remindLater')}</button></div>`).join('') || (!purchases.length ? empty(t('nothingDue'), 'check') : '')}
    ${purchases.length ? `<section><div class="h2"><h2>${t('purchaseReminders')}</h2></div>${card(purchases.map(purchaseRow).join(''))}</section>` : ''}
    ${upcoming.length ? `<section><div class="h2"><h2>${t('plannedPurchases')}</h2></div>${card(upcoming.map(purchaseRow).join(''))}</section>` : ''}
    ${later.length ? `<p class="sec">${t('snoozedSection')}</p>${later.map((i) => `<div class="card pad"><a class="row bare" href="#/item/${i.id}"><span class="grow"><span class="row-t">${esc(i.name)}</span><span class="row-m">${esc(t('snoozedUntil', { d: fmtDateTime(i.snoozed_until) }))}</span></span>${pill(i)}</a><button class="btn line" data-act="wake" data-id="${i.id}">${t('remindNow')}</button></div>`).join('')}` : ''}</main>${nav('alerts')}`;
}

// ---------- assistant: scripted demo ----------
// Camera and microphone play scripted examples. Saving them changes real inventory only after confirmation.
const chatOps = {};
// Requests the assistant did not answer, by the id of the error message: "Send again" repeats them as they were (text, photos, voice).
// A copy with the photos stays on this device for a week (js/unsent.js), so the button is still there after the app is reopened.
const chatRetries = {};
let chatSeq = 0;
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
function say(role, text, extra = {}) { const m = { id: ++chatSeq, role, text, ...extra }; S.chat.push(m); saveChat(); drawChat(); return m; }
// The real assistant's chat is kept in this browser (per user and home), so it is still there after
// reopening the app. Photos are left out to keep it small; Undo works only in the session that saved.
const chatKey = () => S.user && S.hh ? `ht-chat:${S.user.id}:${S.hh.id}` : null;
function saveChat() {
  const key = chatKey();
  if (!key) return;
  const keep = S.chat.filter((m) => m.live).slice(-40).map(({ role, text, heard, voice, items, shop, alerts, archived, error, retry, photo, photoGone }) => ({ role, text, heard, voice, items, shop, alerts, archived, error, retry, photoGone: photoGone || !!photo, live: true }));
  try { if (keep.length) localStorage.setItem(key, JSON.stringify(keep)); else localStorage.removeItem(key); } catch { /* storage full or private mode */ }
}
function restoreChat() {
  const key = chatKey();
  if (!key || S.chat.length) return;
  try { S.chat = (JSON.parse(localStorage.getItem(key) || '[]') || []).filter((m) => m && typeof m.text === 'string').map((m) => ({ ...m, id: ++chatSeq })); } catch { S.chat = []; }
  if (S.chat.some((m) => m.retry)) restoreUnsent(S.chat);
}
// Gives "Send again" and the photos back to the messages that were not answered before the app was closed.
async function restoreUnsent(chat) {
  const kept = await readUnsent();
  if (S.chat !== chat) return;
  for (const failed of chat.filter((m) => m.role === 'bot' && kept[m.retry])) {
    const mine = chat.find((m) => m.role === 'user' && m.retry === failed.retry), { payload, shown } = kept[failed.retry];
    if (!mine) continue;
    if (shown.extra?.photo) Object.assign(mine, { photo: shown.extra.photo, photos: shown.extra.photos, photoGone: false });
    chatRetries[failed.id] = { payload, shown, mine: mine.id, key: failed.retry };
  }
  drawChat();
}
const forgetChats = () => { dropAllUnsent(); try { Object.keys(localStorage).filter((k) => k.startsWith('ht-chat:')).forEach((k) => localStorage.removeItem(k)); } catch { /* nothing stored */ } };
async function botSay(text, extra) { S.typing = true; drawChat(); await pause(700); S.typing = false; return say('bot', text, extra); }
function drawChat() { if (route().name !== 'assistant') return; render(); $('#chat-end')?.scrollIntoView({ block: 'end' }); }
async function ensureCat(key) {
  const names = SUPPORTED_LANGUAGES.map((l) => t(key, {}, l)).map((x) => x.toLowerCase());
  const found = S.cats.find((c) => names.includes(c.name.toLowerCase()));
  if (found) return found;
  const made = await api.insert('categories', { household_id: S.hh.id, name: t(key), sort_order: S.cats.length });
  await load('cats');
  return made;
}

// ---------- assistant: real AI ----------
// A photo, a spoken sentence or a typed one goes to the assistant function (supabase/functions/assistant),
// which answers with items to add or change. They are saved at once; every answer carries Undo, so a
// wrong guess costs one tap.
let recognizer = null;
async function catNamed(name, household_id, categories) {
  if (!name) return null;
  const found = categories.find((c) => normalizeName(c.name) === normalizeName(name));
  if (found) return found;
  const made = await api.insert('categories', { household_id, name, sort_order: categories.length });
  categories.push(made);
  return made;
}
// What the assistant may know: category names, recent items (so "I opened the eye drops" finds them) and the last turns.
// On Supabase the function loads the items itself; these are used by the local development server.
const aiItems = () => [...S.items].sort((a, b) => String(b.updated_at || b.created_at).localeCompare(String(a.updated_at || a.created_at))).slice(0, 60)
  .map((i) => ({ id: i.id, name: i.name, category: cat(i.category_id)?.name, quantity: num(i.quantity), unit: i.unit, printed_date: i.printed_date, opened_on: i.opened_on, after_opening_days: i.after_opening_days }));
// The user's clock time without time zone (YYYY-MM-DDTHH:MM): the assistant answers snooze times in it.
const localTime = (d) => { const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };
// What the Reminders screen shows now, so "snooze my reminders" can be done from the chat.
const aiReminders = () => [
  ...S.items.filter(dueSoon).map((i) => ({ id: i.id, kind: 'item', name: i.name, status: info(i).status, ...(snoozed(i) ? { snoozed_until: localTime(new Date(i.snoozed_until)) } : {}) })),
  ...purchaseReminders().map((x) => ({ id: x.id, kind: 'purchase', name: x.name, status: 'purchase', ...(+new Date(x.purchase_remind_at) > Date.now() ? { snoozed_until: localTime(new Date(x.purchase_remind_at)) } : {}) })),
];
const aiHistory = () => S.chat.filter((m) => m.live && m.text && !m.error).slice(-8).map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', text: (m.photo || m.photoGone ? `[${t('photoTag')}] ` : '') + m.text }));
const AI_DATE_FIELDS = ['printed_date', 'manufactured_on', 'opened_on', 'after_opening_days', 'interval_days', 'date_type'];
const ITEM_FIELDS = [...AI_DATE_FIELDS, 'location', 'notes'];

const dateFields = (fields) => Object.fromEntries(AI_DATE_FIELDS.filter((key) => fields[key] !== null && fields[key] !== undefined && fields[key] !== '').map((key) => [key, fields[key]]));
// Dates read from a photo but held back while the assistant asks something. They go with the next messages (at most
// HELD_TURNS of them) as a note, so once the question is answered the assistant can save them without asking again.
const HELD_TURNS = 3;
function heldNote() {
  const held = S.heldDates.filter((h) => h.id && h.left > 0);
  if (!held.length) return null;
  const list = held.map((h) => `${h.name} (id ${h.id}): ${Object.entries(h.fields).map(([k, v]) => `${k}=${v}`).join(', ')}`).join('; ');
  return `App note, not typed by the user: these dates were read from the earlier photos but not saved yet, because a question was open. If the user's answer settles that question, save them now with "update" for the given id: ${list}.`;
}
function keepHeldDates(res) {
  // Dates now saved for an item, or a held item asked about too many times: it leaves the list.
  const dated = new Set((res.update || []).filter(({ set }) => AI_DATE_FIELDS.some((key) => key in (set || {}))).map(({ id }) => id));
  S.heldDates = S.heldDates.filter((h) => !dated.has(h.id)).map((h) => ({ ...h, left: h.left - 1 })).filter((h) => h.left > 0);
  for (const h of res.held || []) {
    const id = h.id || S.items.filter((i) => i.name === h.name).sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')))[0]?.id;
    if (!id || !Object.keys(h.fields).length) continue;
    S.heldDates = [...S.heldDates.filter((x) => x.id !== id), { id, name: item(id)?.name || h.name, fields: h.fields, left: HELD_TURNS }];
  }
}
function holdAssistantDates(result) {
  const add = result.add || [], update = result.update || [];
  const hasDate = (fields) => AI_DATE_FIELDS.some((key) => fields[key] && fields[key] !== 'none');
  const uncertain = add.find((row) => row.confidence === 'low' && hasDate(row));
  const asked = typeof result.question === 'string' && result.question.trim();
  if (!asked && !uncertain) return result;

  // A follow-up question has no field marker, so the item it is about is found by its name in the question.
  // Dates of that item wait for the answer; the other items of the same message are saved with their dates.
  // If the question names none of them, all dates wait, as nothing says which one is in doubt.
  const names = [...add.map((row) => row.name), ...update.map(({ id }) => item(id)?.name)].filter(Boolean);
  const named = asked ? names.filter((name) => mentioned(name, asked, names)) : [];
  const inDoubt = (name) => Boolean(asked) && (named.length ? named.includes(name) : true);
  const held = new Set();
  const withoutDates = (fields, name) => {
    if (hasDate(fields) && name) held.add(name);
    return Object.fromEntries(Object.entries(fields).filter(([key]) => !AI_DATE_FIELDS.includes(key)));
  };
  const safeAdd = add.map((row) => inDoubt(row.name) || row.confidence === 'low' ? withoutDates(row, row.name) : row);
  const safeUpdate = update.map(({ id, set }) => (inDoubt(item(id)?.name) ? { id, set: withoutDates(set, item(id)?.name) } : { id, set }))
    .filter(({ set }) => Object.keys(set).length);
  const saved = names.filter((name) => !held.has(name));
  // What was held back is kept (see keepHeldDates): the next message goes without the photos, so the assistant could not read it again.
  const heldRows = [...add.filter((row) => held.has(row.name)).map((row) => ({ name: row.name, fields: dateFields(row) })),
    ...update.filter(({ id }) => held.has(item(id)?.name)).map(({ id, set }) => ({ id, name: item(id)?.name, fields: dateFields(set) }))];
  return { ...result, held: heldRows, question: asked || t('aiAskDate', { name: uncertain.name }), add: safeAdd, update: safeUpdate,
    reply: held.size ? [saved.length ? t('aiDatesSaved', { names: saved.join(', ') }) : '', t('aiDatesHeld', { names: [...held].join(', ') })].filter(Boolean).join(' ') : result.reply };
}

function aiOp(res, household_id, sameSession) {
  const op = { applied: [], shown: [], partial: false, sameSession,
    do: async () => {
      op.shown = [];
      op.partial = true;
      const categories = [...S.cats];
      const current = new Map(S.items.map((row) => [row.id, row]));
      try {
        for (const x of res.add || []) {
          if (!sameSession()) return;
          const c = await catNamed(x.category, household_id, categories);
          if (!sameSession()) return;
          const row = { household_id, category_id: c?.id ?? null, name: x.name, quantity: x.quantity ?? 1, unit: x.unit || '', date_type: 'none' };
          ITEM_FIELDS.forEach((k) => { if (x[k] !== null && x[k] !== undefined && x[k] !== '') row[k] = x[k]; });
          const made = await api.insert('items', row);
          op.applied.push(() => api.remove('items', made.id));
          op.shown.push(made.id);
        }
        for (const { id, set } of res.update || []) {
          if (!sameSession()) return;
          const cur = current.get(id);
          if (!cur || !Object.keys(set).length) continue;
          const patch = { ...set };
          // "category" from the assistant is a name; the item itself stores the category's id.
          if ('category' in patch) { const c = await catNamed(patch.category, household_id, categories); delete patch.category; if (c) patch.category_id = c.id; if (!sameSession()) return; }
          if (!Object.keys(patch).length) continue;
          if (patch.printed_date && cur.date_type === 'none' && !patch.date_type) patch.date_type = 'expiration';
          const before = Object.fromEntries(Object.keys(patch).map((key) => [key, cur[key] ?? null]));
          const saved = await api.update('items', id, patch);
          op.applied.push(() => api.update('items', id, before));
          current.set(id, saved);
          if (!op.shown.includes(id)) op.shown.push(id);
        }
        for (const x of res.shop || []) {
          if (!sameSession()) return;
          const linked = item(x.item_id) || S.items.find((i) => normalizeName(i.name) === normalizeName(x.name));
          const row = await api.insert('shopping_entries', { household_id, name: x.name, quantity: x.quantity ?? 1, unit: x.unit || linked?.unit || '', item_id: linked?.id || null });
          op.applied.push(() => api.removePendingShopping(row.id));
          op.shopped = true;
        }
        // "I finished the milk", "throw the old cream away", "delete the batteries": always the archive, never a real deletion.
        for (const a of res.archive || []) {
          if (!sameSession()) return;
          const cur = current.get(a.id);
          if (!cur || !['used', 'wasted', 'removed'].includes(a.reason)) continue;
          await api.update('items', a.id, { archived_at: new Date().toISOString(), archive_reason: a.reason });
          op.applied.push(() => api.update('items', a.id, { archived_at: null, archive_reason: null }));
          if (a.reason !== 'removed') log(cur, a.reason === 'used' ? 'consumed' : 'wasted', num(cur.quantity));
          current.delete(a.id);
          op.archived = true;
        }
        // "I bought the eggs": the entry is ticked exactly as if the user had ticked it, which also puts the eggs into stock.
        for (const id of res.bought || []) {
          if (!sameSession()) return;
          if (!S.shop.some((x) => x.id === id && !x.checked)) continue;
          await toggleShop(id, true);
          op.applied.push(() => toggleShop(id, false));
          op.shopped = true;
        }
        // "take the lemons off the list": the entry is ticked off, but nothing goes into stock (and it is never deleted).
        for (const id of res.crossed || []) {
          if (!sameSession()) return;
          const x = S.shop.find((e) => e.id === id && !e.checked);
          if (!x) continue;
          // The link to an item is dropped, so that unticking later does not take a quantity back that was never added.
          await api.update('shopping_entries', id, { checked: true, item_id: null });
          op.applied.push(() => api.update('shopping_entries', id, { checked: false, item_id: x.item_id ?? null }));
          op.shopped = true;
        }
        for (const r of res.remind || []) {
          if (!sameSession()) return;
          const when = r.until ? new Date(r.until) : null; // a time without zone is read as the user's local time
          if (when && Number.isNaN(+when)) continue;
          if (r.kind === 'item') {
            const cur = current.get(r.id);
            if (!cur) continue;
            const before = cur.snoozed_until ?? null;
            current.set(r.id, await api.update('items', r.id, { snoozed_until: when ? when.toISOString() : null }));
            op.applied.push(() => api.update('items', r.id, { snoozed_until: before }));
          } else {
            const entry = S.shop.find((x) => x.id === r.id && !x.checked);
            if (!entry) continue;
            const before = entry.purchase_remind_at ?? null;
            if (!(await api.updatePendingShopping(r.id, { purchase_remind_at: (when || new Date()).toISOString() }))) continue;
            op.applied.push(() => api.updatePendingShopping(r.id, { purchase_remind_at: before }));
          }
          op.reminded = true;
        }
        op.partial = false;
      } finally {
        if (sameSession() && (op.applied.length || categories.length !== S.cats.length)) await load('items', 'cats', 'shop');
      }
    },
    undo: async () => {
      try {
        while (sameSession() && op.applied.length) {
          await op.applied.at(-1)();
          op.applied.pop();
        }
      } finally {
        if (sameSession()) await load('items', 'shop');
      }
    },
  };
  return op;
}
async function applyAssistantChanges(op, successText) {
  let message = successText, error = false;
  try { await op.do(); }
  catch (e) {
    console.error(e);
    error = true;
    message = t(op.applied.length ? 'aiSavePartial' : 'aiSaveFailed');
  }
  if (!op.sameSession()) return;
  S.typing = false;
  const m = say('bot', message, { live: true, error, items: op.shown, shop: !!op.shopped, alerts: !!op.reminded, archived: !!op.archived });
  if (op.applied.length) { chatOps[m.id] = op; drawChat(); }
}
function aiError(e) {
  if (e.assistantLimit) return t('assistantLimit');
  if (e.code === 'ai_unreachable') return ASSISTANT_TARGET === 'local' ? t('aiLocalDown') : t('errOffline');
  if (e.code === 'ai_missing') return t('aiNotDeployed');
  const m = String(e.message);
  const known = assistantErrorText(m);
  if (known) return t(known);
  // Only a developer's own server explains itself; everyone else gets a sentence without the code.
  return ASSISTANT_TARGET === 'local' ? `${t('aiFailed')} (${m.slice(0, 160)})` : t('assistantUnavailable');
}
async function askAI(payload, shown) {
  if (S.typing) return;
  const home = S.hh.id, userId = S.user.id;
  const sameSession = () => S.user?.id === userId && S.hh?.id === home;
  const history = aiHistory();
  const editId = S.itemHandoff?.draft.id;
  if (editId) history.push({ role: 'user', text: `This item form is for editing the existing inventory item with id ${editId}. Only update that item for this request.` });
  const note = heldNote();
  if (note) history.push({ role: 'user', text: note });
  const mine = say('user', shown.text, { live: true, ...(shown.extra || {}) });
  S.typing = true; drawChat();
  const input = payload.type === 'image' ? (payload.text ? 'photo_and_text' : 'photo') : payload.source === 'voice' ? 'voice' : 'text', asked = Date.now(), emptyHome = !S.items.length;
  let res;
  try {
    res = await api.askAssistant({ ...payload, householdId: home, today: today(), lang: getLang(), categories: S.cats.map((c) => c.name), items: aiItems(), shopping: S.shop.filter((x) => !x.checked).map((x) => ({ id: x.id, name: x.name, quantity: num(x.quantity) })), reminders: aiReminders(), now: localTime(new Date()), history });
  } catch (e) {
    // A dropped connection is not a fault of the app: it is noted, not reported as an error.
    if (e?.code === 'ai_unreachable') console.warn(e); else console.error(e);
    const m = String(e?.message || '');
    track('assistant', { input, outcome: e.assistantLimit ? 'daily_limit' : e.code && e.code !== 'ai_error' ? e.code : ({ aiBusy: 'service_busy', aiSlow: 'service_slow', aiDown: 'service_down' }[assistantErrorText(m)] || 'failed'), seconds: Math.round((Date.now() - asked) / 1000), ...(e.retried ? { retried: true } : {}), ...(e.assistantLimit || e.code === 'ai_missing' ? {} : { message: tidy(e) }) });
    if (sameSession()) {
      S.typing = false;
      // Everything but the daily limit and a missing assistant may work on a second try.
      const key = !e.assistantLimit && e.code !== 'ai_missing' ? `${Date.now()}-${Math.random().toString(36).slice(2, 10)}` : undefined;
      if (key) mine.retry = key;
      const failed = say('bot', aiError(e), { live: true, error: true, retry: key });
      if (key) { chatRetries[failed.id] = { payload, shown, mine: mine.id, key }; keepUnsent(key, { payload, shown }); drawChat(); }
    }
    return;
  }
  if (!sameSession()) return;
  const n = (list) => (Array.isArray(list) ? list.length : 0);
  track('assistant', { input, outcome: n(res.add) + n(res.update) + n(res.archive) + n(res.shop) + n(res.remind) + n(res.bought) + n(res.crossed) ? 'changed' : res.question ? 'asked_back' : 'answered', added: n(res.add), updated: n(res.update), archived: n(res.archive), asked_back: Boolean(res.question), corrected: Boolean(res.corrected_text), photos: n(payload.images), seconds: Math.round((Date.now() - asked) / 1000), ...(res.retried ? { retried: true } : {}) });
  if (emptyHome && n(res.add)) firstItem('assistant_' + input);
  // Spoken words the assistant corrected by context: show the corrected sentence, keep what was heard underneath.
  if (res.corrected_text && res.corrected_text.trim() !== mine.text.trim()) { mine.heard = mine.text; mine.text = res.corrected_text.trim(); }
  if (editId) {
    const update = (res.update || []).filter(({ id }) => id === editId);
    const otherChanges = res.add?.length || res.shop?.length || res.remind?.length || update.length !== (res.update?.length || 0);
    res = { ...res, add: [], shop: [], remind: [], update,
      reply: otherChanges ? t(update.length ? 'handoffUpdated' : 'handoffUseForm') : res.reply };
  }
  res = holdAssistantDates(res);
  await applyAssistantChanges(aiOp(res, home, sameSession), [res.reply, res.question].filter(Boolean).join(' ') || t('aiNothing'));
  if (sameSession()) keepHeldDates(res);
}
// Photos are made smaller in the browser first: the date stays readable and the upload is small.
function shrinkImage(file, max = 1600) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); resolve(c.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(Object.assign(new Error(t('aiBadPhoto')), { user: true })); };
    img.src = url;
  });
}
const chatBox = () => $('#assistant-form [name=message]');
const touchScreen = () => window.matchMedia?.('(pointer: coarse)').matches;
// The cursor goes after what is already typed, not before it.
function focusEnd(box) {
  if (!box) return;
  box.focus({ preventScroll: true });
  const n = box.value.length;
  try { box.setSelectionRange(n, n); } catch { /* not a text box */ }
}
// The text box starts one line high and grows with the text, up to about five lines; the messages above keep clear of it.
function fitComposer() {
  const box = chatBox(), form = $('#assistant-form'), page = document.querySelector('main.chat');
  if (!box || !form || !page) return;
  if (box.tagName === 'TEXTAREA') { box.style.height = 'auto'; box.style.height = Math.min(box.scrollHeight + 2, 132) + 'px'; }
  page.style.paddingBottom = `calc(var(--nav-height) + ${form.offsetHeight}px + 22px)`;
}
// Choosing photos only attaches them above the text box; they are sent together with what you type.
// Several photos can wait there: different products, or the front of one package and the date on its back.
const MAX_PHOTOS = 4; // the assistant function accepts the same number
async function attachPhoto(...files) {
  const room = Math.max(MAX_PHOTOS - S.pendingPhotos.length, 0);
  for (const file of files.slice(0, room)) {
    const [image, thumb] = await Promise.all([shrinkImage(file), shrinkImage(file, 480)]);
    S.pendingPhotos.push({ image, thumb });
  }
  // On a phone the keyboard would cover the photos just attached, so the text box waits for a tap.
  render(); if (!touchScreen()) focusEnd(chatBox());
  if (files.length > room) toast(t('photoLimit', { n: MAX_PHOTOS }));
}
async function sendChat(text, voice = {}) {
  if (S.typing) return;
  const photos = S.pendingPhotos;
  if (!text && !photos.length) return;
  S.assistantDraft = ''; S.pendingPhotos = [];
  // "image" (the first photo) stays in the request so an assistant function that does not know "images" yet still answers.
  if (photos.length) await askAI({ type: 'image', image: photos[0].image, images: photos.map((p) => p.image), text, ...voice }, { text: text || t(photos.length > 1 ? 'photosUser' : 'photoUser'), extra: { photo: photos[0].thumb, photos: photos.map((p) => p.thumb), voice: !!voice.source } });
  else await askAI({ type: 'text', text, ...voice }, { text, extra: { voice: !!voice.source } });
  // With a keyboard and mouse the cursor goes back to the text box. On a phone that would open the on-screen keyboard
  // right over the answer, so there the box is left alone until the user taps it.
  if (route().name === 'assistant' && !touchScreen()) focusEnd(chatBox());
}
// Voice: the browser turns speech into text (Web Speech API); that text goes the same way as typed text.
const chatHint = () => t(recognizer ? 'listening' : S.pendingPhotos.length ? 'photoPlaceholder' : 'chatPlaceholder');
function showListening() {
  const on = !!recognizer, form = $('#assistant-form');
  document.querySelectorAll('[data-act=aiVoice]').forEach((b) => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
  // While recording, the composer's microphone becomes a red Stop button, and a bar with a pulsing dot and a running clock sits above the text box.
  // Both are put into the drawn screen here (and again after every redraw, see render), so the composer markup stays as it is.
  const mic = form?.querySelector('[data-act=aiVoice]');
  if (mic) { mic.innerHTML = icon(on ? 'stop' : 'mic'); mic.setAttribute('aria-label', t(on ? 'voiceStop' : 'addByVoice')); }
  const bar = form?.querySelector('.rec-bar');
  if (on && form && !bar) form.insertAdjacentHTML('afterbegin', `<div class="rec-bar" role="status"><span class="rec-dot" aria-hidden="true"></span><span class="rec-label">${t('voiceRec')}</span><span class="rec-time">${recClock()}</span><button type="button" class="rec-cancel" data-act="voiceCancel">${t('cancel')}</button></div>`);
  if (!on) bar?.remove();
  fitComposer();
  document.querySelector('main.chat')?.classList.toggle('with-rec', on);
  const box = chatBox(); if (box) box.placeholder = chatHint();
}
// Speech language: the screen language, or Korean when the browser is Korean, so Korean speech is understood on an English screen too.
const VOICE_LANGS = { ko: ['ko-KR', '한국어'], ru: ['ru-RU', 'Русский'], en: ['en-US', 'English'] };
const voiceLang = () => VOICE_LANGS[getLang() === 'en' && /^ko/i.test(navigator.language || '') ? 'ko' : getLang()] || VOICE_LANGS.en;
// Voice input listens through pauses. Browsers end recognition at the first pause (always on Android, where
// "continuous" is not kept), so listening is started again until VOICE_PAUSE_MS pass with no new words,
// the user taps the button, or VOICE_MAX_MS are over. Only then is the whole sentence sent.
const VOICE_PAUSE_MS = 6000, VOICE_MAX_MS = 180000;
let recStarted = 0;
const recClock = () => { const seconds = Math.floor((Date.now() - recStarted) / 1000); return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`; };
function toggleVoice() {
  if (recognizer) { recognizer.finish(); return; }
  const draftBefore = S.assistantDraft || '';
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { track('voice', { step: 'unsupported' }); toast(t('voiceUnsupported')); return; }
  const rec = new SR(), [code, label] = voiceLang(), started = recStarted = Date.now();
  let kept = '', finals = [], interim = '', complained = false, finishing = false, fatal = false, cancelled = false, quiet = null;
  const alts = [];
  const complain = (key, vars) => { complained = true; toast(t(key, vars)); };
  // Some Android browsers repeat everything said so far in each new result, with corrections: js/textlogic.js keeps each piece once.
  const said = () => joinHeard([kept, ...finals, interim]);
  const finish = () => { if (finishing) return; finishing = true; clearTimeout(quiet); try { rec.stop(); } catch { rec.onend(); } };
  // Changed your mind: nothing is sent, and what was typed before the recording comes back.
  const cancel = () => { cancelled = true; finish(); };
  // A photo is being attached: listening stops, the words stay in the text box and go together with the photo.
  let holding = false;
  const hold = () => { holding = true; finish(); };
  const tick = setInterval(() => {
    const clock = document.querySelector('.composer .rec-time');
    if (clock) clock.textContent = recClock();
    if (Date.now() - started >= VOICE_MAX_MS) finish();
  }, 1000);
  rec.lang = code; rec.interimResults = true; rec.continuous = true; rec.maxAlternatives = 3;
  rec.onstart = () => { if (!kept) toast(t('voiceStart', { l: label })); };
  rec.onresult = (e) => {
    interim = '';
    for (let n = e.resultIndex; n < e.results.length; n++) {
      const r = e.results[n];
      if (r.isFinal) { finals[n] = r[0].transcript; for (let k = 1; k < r.length; k++) if (r[k]?.transcript) alts.push(r[k].transcript.trim()); } else interim += r[0].transcript;
    }
    if (cancelled) return;
    const box = chatBox(); if (box) { box.value = said(); fitComposer(); } // what was heard so far shows in the text box
    clearTimeout(quiet); quiet = setTimeout(finish, VOICE_PAUSE_MS); // the pause is counted from the last word heard
  };
  rec.onerror = (e) => {
    console.info('[voice] error:', e.error);
    if (e.error !== 'aborted' && !(e.error === 'no-speech' && said())) track('voice', { step: 'error', why: String(e.error) });
    if (e.error === 'no-speech' && said()) return; // silence after some words: the pause timer decides when to send
    fatal = true;
    if (/not-allowed|service-not-allowed/.test(e.error)) complain('voiceDenied');
    else if (e.error === 'no-speech') complain('voiceNothing');
    else if (e.error === 'audio-capture') complain('voiceNoMic');
    else if (e.error === 'network') complain('voiceNetwork');
    else if (e.error !== 'aborted') complain('voiceFailedWhy', { e: e.error });
  };
  rec.onend = () => {
    // The browser stopped at a pause, but the user may only be thinking: keep the words and go on listening.
    if (!finishing && !fatal && said() && Date.now() - started < VOICE_MAX_MS) {
      kept = said(); finals = []; interim = ''; // words that were never marked final are kept too
      try { rec.start(); return; } catch (err) { console.info('[voice] restart failed:', err); }
    }
    clearTimeout(quiet); clearInterval(tick);
    recognizer = null; showListening();
    if (cancelled) { const box = chatBox(); if (box) { box.value = draftBefore; fitComposer(); } S.assistantDraft = draftBefore; closeToast(); return; }
    const text = said();
    console.info('[voice] heard:', JSON.stringify(text));
    track('voice', { step: text ? 'heard' : 'nothing', seconds: Math.round((Date.now() - started) / 1000) });
    if (holding) {
      S.assistantDraft = [draftBefore, text].filter(Boolean).join(' ');
      const box = chatBox(); if (box) { box.value = S.assistantDraft; fitComposer(); }
      closeToast(); return;
    }
    if (!text) { if (!complained) complain('voiceNothing'); return; }
    closeToast();
    const box = chatBox(); if (box) { box.value = ''; fitComposer(); }
    run(() => sendChat(text, { source: 'voice', alternatives: alts }));
  };
  recognizer = { finish, cancel, hold };
  try { rec.start(); track('voice', { step: 'started' }); } catch (err) { recognizer = null; clearInterval(tick); console.info('[voice] start failed:', err); track('voice', { step: 'start_failed' }); toast(t('voiceFailed')); }
  showListening();
}
function aiComposer() {
  const count = S.pendingPhotos.length, note = count > 1 ? t('photosAttached', { n: count }) : t('photoAttached');
  const photo = count ? `<div class="pending-photo many">${S.pendingPhotos.map((p, n) => `<span class="thumb"><img src="${esc(p.thumb)}" alt="${esc(t('photoN', { n: n + 1 }))}"><button type="button" class="thumb-x" data-act="dropPhoto" data-n="${n}" aria-label="${esc(t('removePhotoN', { n: n + 1 }))}">${icon('close')}</button></span>`).join('')}<span class="muted">${esc(note)}</span></div>` : '';
  return `<input type="file" id="photo-in" accept="image/*" hidden><form id="assistant-form" class="composer">${photo}<button type="button" class="round" data-act="aiPhoto" ${S.typing ? 'disabled' : ''} aria-label="${t('addByPhoto')}">${icon('camera')}</button><button type="button" class="round${recognizer ? ' on' : ''}" data-act="aiVoice" aria-pressed="${!!recognizer}" ${S.typing ? 'disabled' : ''} aria-label="${t('addByVoice')}">${icon('mic')}</button><textarea name="message" id="chat-in" rows="1" autocomplete="off" maxlength="2000" enterkeyhint="send" placeholder="${chatHint()}" aria-label="${t('chatPlaceholder')}">${esc(S.assistantDraft || '')}</textarea><button class="round send" type="submit" ${S.typing ? 'disabled' : ''} aria-label="${t('send')}">${icon('send')}</button></form>`;
}
function vAssistant() {
  const bubble = (m) => {
    if (m.role === 'user') {
      const photo = m.photoGone ? `<span class="attach">${icon('camera')}${t('photoTag')}</span>` : !m.photo ? '' : m.live ? `<span class="chat-photos">${(m.photos || [m.photo]).map((src) => `<img class="chat-photo" src="${esc(src)}" alt="${esc(t('photoTag'))}">`).join('')}</span>`
        : `<img class="chat-photo" src="${esc(m.photo)}" width="427" height="760" alt="${esc(t('demoPhotoTag'))}">`;
      const voice = m.voice ? `<span class="attach">${icon('mic')}${t(m.live ? 'voiceTag' : 'demoVoiceTag')}</span>` : '';
      const heard = m.heard ? `<span class="heard">${esc(t('heardAs', { h: m.heard }))}</span>` : '';
      return `<div class="bub me">${photo}${voice}<span>${esc(m.text)}</span>${heard}</div>`;
    }
    const op = chatOps[m.id];
    const replies = m.replies && !m.answered ? `<div class="chips wrap">${m.replies.map((k) => `<button class="chip big" data-act="demoReply" data-id="${m.id}" data-key="${k}">${t(k)}</button>`).join('')}</div>` : '';
    const acts = (m.items || []).filter(item).map((id) => `<a class="link" href="#/item/${id}">${esc(t('viewItem', { name: item(id).name }))}</a>`).join('')
      + (m.shop ? `<a class="link" href="#/shopping">${esc(t('shoppingList'))}</a>` : '')
      + (m.alerts ? `<a class="link" href="#/alerts">${esc(t('reminders'))}</a>` : '')
      + (m.archived ? `<a class="link" href="#/archive">${esc(t('archive'))}</a>` : '')
      + (chatRetries[m.id] ? `<button class="link" data-act="chatRetry" data-id="${m.id}" ${S.typing ? 'disabled' : ''}>${t('sendAgain')}</button>` : '')
      + (op && !m.undone ? `<button class="link" data-act="chatUndo" data-id="${m.id}" ${S.typing ? 'disabled' : ''}>${t('undo')}</button>` : '')
      + (m.redoOf && !m.redone ? `<button class="link" data-act="chatRedo" data-id="${m.id}" ${S.typing ? 'disabled' : ''}>${t('addBack')}</button>` : '');
    const voiceReview = m.voiceDay && !m.answered ? `<div class="row-btns">
      <button type="button" class="btn line" data-act="decideDemoVoice" data-id="${m.id}" ${m.saving ? 'disabled' : ''}>${t('skip')}</button>
      <button type="button" class="btn pri" data-act="decideDemoVoice" data-id="${m.id}" data-save="yes" ${m.saving ? 'disabled' : ''}>${t('demoConfirmSave')}</button></div>` : '';
    return `<div class="bub bot">${esc(m.text)}${voiceReview}${acts ? `<div class="bub-acts">${acts}</div>` : ''}</div>${replies}`;
  };
  return `<main class="page chat${AI_ON && S.pendingPhotos.length ? ' with-photo' : ''}">${top(t('home'), S.chat.length && !S.typing && !S.chat.some((m) => m.saving) ? `<button class="link" data-act="clearChat">${t('clearChat')}</button>` : '')}${h1(t('assistant'), t('assistantSub'))}
    ${AI_ON ? `<p class="small muted">${t({ sample: 'assistantMockNote', local: 'assistantLocalNote' }[ASSISTANT_TARGET] || 'assistantLiveNote')}</p>` : ''}
    ${AI_ON ? `<p class="notice test-mode" role="note">${icon('alert')}<span>${t('aiTestMode')}</span></p>` : ''}
    <p class="notice">${t(AI_ON ? 'aiNote' : 'demoNote')}</p>
    ${S.chat.length ? '' : AI_ON ? `<section class="chat-intro"><p class="sub">${t('aiIntro')}</p><button class="row" data-act="aiPhoto"><span class="row-icon">${icon('camera')}</span><span class="row-t">${t('addByPhoto')}</span>${icon('chev', 'chev')}</button><button class="row" data-act="aiVoice"><span class="row-icon">${icon('mic')}</span><span class="row-t">${t('addByVoice')}</span>${icon('chev', 'chev')}</button><a class="row" href="#/edit/new"><span class="row-icon">${icon('plus')}</span><span class="row-t">${t('addManuallyBtn')}</span>${icon('chev', 'chev')}</a></section>` : `<section class="chat-intro"><p class="sub">${t('demoIntro')}</p><button class="row" data-act="demoPhoto"><span class="row-icon">${icon('camera')}</span><span class="row-t">${t('demoPlayPhoto')}</span>${icon('chev', 'chev')}</button><button class="row" data-act="demoVoice"><span class="row-icon">${icon('mic')}</span><span class="row-t">${t('demoPlayVoice')}</span>${icon('chev', 'chev')}</button><a class="row" href="#/edit/new"><span class="row-icon">${icon('plus')}</span><span class="row-t">${t('addManuallyBtn')}</span>${icon('chev', 'chev')}</a></section>`}
    ${S.chat.map(bubble).join('')}${S.typing ? `<div class="bub bot typing" aria-label="${t('typing')}">…</div>` : ''}<div id="chat-end"></div></main>
    ${AI_ON ? aiComposer() : `<form id="assistant-form" class="composer"><button type="button" class="round" data-act="demoPhoto" aria-label="${t('demoPlayPhoto')}">${icon('camera')}</button><button type="button" class="round" data-act="demoVoice" aria-label="${t('demoPlayVoice')}">${icon('mic')}</button><input name="message" autocomplete="off" disabled placeholder="${t('typingLater')}" aria-label="${t('typingLater')}"><button class="round send" type="submit" disabled aria-label="${t('send')}">${icon('send')}</button></form>`}${nav('assistant')}`;
}
const DEMO = {
  photo: async (key) => {
    const opened = key === 'demoAns2' ? addDays(today(), -2) : null, exp = addDays(today(), 1), mfg = addDays(today(), -12);
    const op = { ids: [], do: async () => { const c = await ensureCat('demoFood'); const made = await api.insert('items', { household_id: S.hh.id, category_id: c.id, name: t('demoSeoulMilk'), quantity: 1, unit: t('demoCarton'), date_type: 'expiration', printed_date: exp, manufactured_on: mfg, opened_on: opened }); op.ids = [made.id]; await load('items'); }, undo: async () => { for (const id of op.ids) await api.remove('items', id); await load('items'); } };
    await op.do();
    const m = await botSay(t(opened ? 'demoPhotoDone' : 'demoPhotoDoneClosed', { o: opened && fmtDate(opened), m: fmtDate(mfg), e: fmtDate(exp) }), { items: op.ids });
    chatOps[m.id] = op; drawChat();
  },
  voice: async (voiceDay) => {
    const exp = addDays(voiceDay, 7), yesterday = addDays(voiceDay, -1), household_id = S.hh.id;
    const op = { ids: [], prev: null, do: async () => {
      const food = await ensureCat('demoFood');
      const rows = [{ household_id, category_id: food.id, name: t('demoMilk'), quantity: 1, unit: t('demoCarton'), date_type: 'expiration', printed_date: exp, opened_on: voiceDay }];
      const dropsName = normalizeName(t('demoEyeDrops', {}, 'ru'));
      const drops = S.items.find((i) =>
        /^(eye\s*drops?|안약)$/i.test(i.name.trim()) || normalizeName(i.name) === dropsName);
      if (!drops) {
        const aid = await ensureCat('demoFirstAid');
        rows.push({ household_id, category_id: aid.id, name: t('demoEyeDrops'), quantity: 1, unit: t('demoBottle'), date_type: 'none', opened_on: yesterday });
      }
      const made = await api.insertItems(rows);
      op.ids = made.map((i) => i.id);
      op.prev = null;
      if (drops) {
        try { await api.update('items', drops.id, { opened_on: yesterday }); }
        catch (error) { await api.remove('items', made[0].id); throw error; }
        op.prev = { id: drops.id, opened_on: drops.opened_on };
      }
      op.shown = drops ? [...op.ids, drops.id] : op.ids;
      await load('items');
    }, undo: async () => { for (const id of op.ids) await api.remove('items', id); if (op.prev) await api.update('items', op.prev.id, { opened_on: op.prev.opened_on }); await load('items'); } };
    await op.do();
    const m = await botSay(t(op.prev ? 'demoVoiceDoneUpdated' : 'demoVoiceDoneAdded', { e: fmtDate(exp), t: fmtDate(voiceDay), y: fmtDate(yesterday) }), { items: op.shown });
    chatOps[m.id] = op; drawChat();
  },
};

function pushSettings() {
  const state = MOCK_MODE ? 'mock' : pushState();
  const control = state === 'available'
    ? `<button type="button" class="settings-switch" role="switch" aria-label="${t('pushTitle')}" aria-checked="${Boolean(S.pushOn)}" data-act="togglePush"><span></span></button>` : '';
  return setRow({ title: t('pushTitle'), sub: t('push_' + state), control });
}

// The first thing a new home gets: how it was added and how long after the app was first opened on this device.
function firstItem(via) {
  const opened = Number(localStorage.getItem('ht-first')) || 0;
  track('first_item', { via, ...(opened ? { minutes: (Date.now() - opened) / 60000 } : {}) });
}
function deviceInfo() {
  // Most browsers also call themselves Chrome, so the more specific names are looked for first.
  const ua = navigator.userAgent, m = ['SamsungBrowser', 'OPR', 'EdgA?', 'YaBrowser', 'Whale', 'Firefox', 'FxiOS', 'CriOS', 'Chrome', 'Version'].map((n) => ua.match(new RegExp(`(${n})/(\\d+)`))).find(Boolean);
  const browser = m ? `${{ SamsungBrowser: 'Samsung Internet', Version: 'Safari', CriOS: 'Chrome', FxiOS: 'Firefox', OPR: 'Opera', YaBrowser: 'Yandex', Whale: 'Whale', Edg: 'Edge', EdgA: 'Edge' }[m[1]] || m[1]} ${m[2]}` : '?';
  return { browser, installed: matchMedia('(display-mode: standalone)').matches || document.referrer.startsWith('android-app://') };
}
// Usage statistics (js/log.js): where the counts go, and what is the same for every one of them.
startLog(async (events) => {
  if (MOCK_MODE) { (window.__htEvents ||= []).push(...events); return; }
  if (!S.user) throw new Error('not signed in yet');
  await api.rpc('log_app_events', { events });
}, () => { const d = deviceInfo(); return { app_version: APP_VERSION, lang: getLang(), shell: d.installed ? 'app' : 'tab', browser: d.browser }; });
if (MOCK_MODE) window.__htFlush = flush; // the tests read what would have been sent
window.addEventListener('error', (e) => track('error', { message: tidy(e.error || e.message), screen: route().name }));
window.addEventListener('unhandledrejection', (e) => track('error', { message: tidy(e.reason), screen: route().name, promise: true }));
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
// The reminder log that the service worker keeps on this device: steps not sent before are added to the statistics.
async function sendPushLog() {
  try {
    const cache = await caches.open('ht-push-log'), key = (await cache.keys())[0];
    const rows = key ? await (await cache.match(key)).json() : [], last = Number(localStorage.getItem('ht-push-sent')) || 0;
    const fresh = (Array.isArray(rows) ? rows : []).filter((r) => r && r.at > last).reverse();
    for (const r of fresh) track('push', { step: String(r.step), about: String(r.kind || ''), ...(Number.isInteger(r.listed) ? { listed: r.listed } : {}), ...(r.error ? { message: tidy(r.error) } : {}), device_time: new Date(r.at).toISOString() });
    if (fresh.length) localStorage.setItem('ht-push-sent', String(fresh[fresh.length - 1].at));
  } catch { /* no cache storage: nothing to send */ }
}
// Buttons whose press is itself a fact worth counting. Everything else is counted where its result is known.
function countPress(act, d) {
  if (act === 'undo') track('undo', { after: S.undoAct || '?' });
  else if (act === 'chatUndo') track('undo', { after: 'assistant' });
  else if (act === 'chatRetry') track('assistant_send_again', {});
  else if (act === 'chatRedo') track('redo', { after: 'assistant' });
  else if (act === 'onboardingStep') track('tour', { step: Number(d.step) + 1, of: ONBOARDING.length });
  else if (act === 'endOnboarding') track('tour', { step: Number(S.onboardingStep) + 1, of: ONBOARDING.length, ended: Number(S.onboardingStep) + 1 >= ONBOARDING.length ? 'finished' : 'skipped' });
  else if (act === 'voiceCancel') track('voice', { step: 'cancelled' });
  else if (act === 'aiPhoto') track('photo', { step: 'opened' });
  else if (act === 'dropPhoto') track('photo', { step: 'removed' });
  else if (act === 'guest') track('start', { how: 'guest' });
}

// The reminder log of this device, written by the service worker (sw.js). Shown as text so it can be copied and sent to the team.
// The page writes to the same device log as the service worker: what the browser answered when the switch was turned on,
// and whether a notification made right here (no server involved) could be shown.
async function notePush(step, extra = {}) {
  try {
    const cache = await caches.open('ht-push-log'), key = new URL('./push-log.json', location.href.split('#')[0]).href;
    const old = await cache.match(key).then((r) => (r ? r.json() : [])).catch(() => []);
    await cache.put(key, new Response(JSON.stringify([{ at: Date.now(), step, ...extra }, ...(Array.isArray(old) ? old : [])].slice(0, 30)), { headers: { 'content-type': 'application/json' } }));
  } catch { /* the log must never stop the switch */ }
}
async function pushFacts() {
  const reg = await navigator.serviceWorker?.getRegistration().catch(() => null);
  const state = await reg?.pushManager?.permissionState({ userVisibleOnly: true }).catch(() => 'error');
  return { permission: 'Notification' in window ? Notification.permission : 'unsupported', state: state || 'no_worker' };
}
async function pushLogText() {
  let rows = [];
  try {
    const cache = await caches.open('ht-push-log'), key = (await cache.keys())[0];
    rows = key ? await (await cache.match(key)).json() : [];
  } catch { rows = []; }
  const { browser, installed } = deviceInfo();
  const permission = 'Notification' in window ? Notification.permission : 'unsupported';
  const head = t('pushLogDevice', { b: browser, a: t(installed ? 'pushLogApp' : 'pushLogTab'), p: `${t('perm_' + permission)} (${permission})`, on: t(S.pushOn ? 'pushLogSubOn' : 'pushLogSubOff'), v: APP_VERSION });
  const line = (r) => `${fmtDateTime(r.at)}  ${t('pushStep_' + r.step)}${r.error ? ' ' + r.error : ''}${r.permission ? ` [${r.permission}${r.state ? ' / ' + r.state : ''}]` : ''}${Number.isInteger(r.listed) ? ' ' + t('pushLogListed', { n: r.listed }) : ''}`;
  const known = (Array.isArray(rows) ? rows : []).filter((r) => r && ['received', 'shown', 'shown_plain', 'failed', 'opened', 'unreadable', 'switch_on', 'switch_refused', 'switch_failed', 'switch_not_kept', 'test_shown', 'test_failed'].includes(r.step));
  return `${head}\n\n${known.length ? known.map(line).join('\n') : t('pushLogEmpty')}`;
}

// On the reminder screens: says whether this device gets phone notifications and lets the user turn them on right there,
// so nobody has to guess that the switch is in Settings.
function pushNotice() {
  const state = MOCK_MODE ? 'mock' : pushState();
  if (state === 'available' && !S.pushOn) return `<div class="notice push-note"><span>${t('pushIsOff')}</span><button type="button" class="btn pri" data-act="togglePush">${t('pushTurnOn')}</button></div>`;
  return `<p class="notice push-note"><span>${t(state === 'available' ? 'pushIsOn' : 'push_' + state)}</span><a class="link" href="#/more">${t('settings')}</a></p>`;
}
function vMore() {
  const group = (title, rows) => `<section class="settings-group"><h2>${esc(title)}</h2><div>${rows.join('')}</div></section>`;
  const status = t(S.user?.is_anonymous ? 'guestMode' : 'signedIn');
  const pending = S.shop.filter((x) => !x.checked).length;
  const canRename = S.hh.role === 'owner';
  return `<main class="page settings-page">${top(t('back'))}${h1(t('settings'), `${S.hh.name} · ${status}`)}
    ${group(t('secReminders'), [
      pushSettings(),
      setRow({ href: '#/reminders/default', title: t('defaultReminders'), sub: t('defaultRemindersSub') }),
      setRow({ act: 'scopeSetting', title: t('scopeSetting'), sub: t('scope_' + (S.scope || 'ask')) }),
    ])}
    ${group(t('secAccount'), [S.user?.is_anonymous
      ? setRow({ act: 'linkGoogle', title: t('googleKeep'), sub: t('googleKeepSub'), className: 'account-row' })
      : setRow({ title: t('googleAccount'), sub: S.user?.email || t('signedIn'), className: 'account-row' }),
    ])}
    ${group(t('secHome'), [
      setRow({ act: canRename ? 'rename' : '', title: t('homeName'), sub: canRename ? S.hh.name : t('ownerOnlyRename') }),
      setRow({ title: t('familyCode'), code: S.hh.join_code, sub: t('familyCodeSub'), className: 'home-id-row',
        control: `<button type="button" class="btn line small-btn" data-act="copyCode" aria-label="${t('copyId')}">${t('copy')}</button>` }),
      setRow({ href: '#/customize', title: t('homeScreen') }),
      setRow({ href: '#/categories', title: t('categories'), value: String(S.cats.length) }),
    ])}
    ${group(t('secLists'), [
      setRow({ href: '#/shopping', title: t('shoppingList'), sub: t('nToBuy', { n: pending }) }),
      setRow({ href: '#/archive', title: t('archive'), sub: t('archiveSub'), value: String(S.archive.length) }),
    ])}
    ${group(t('secApp'), [
      setRow({ title: t('language'), control: langSwitch(), className: 'language-row' }),
      setRow({ act: 'dateFmt', title: t('dateFormat'), sub: fmtDate(today()) }),
    ])}
    ${group(t('secHelp'), [
      setRow({ act: 'pushTest', title: t('pushTest'), sub: t('pushTestSub') }),
      setRow({ act: 'pushLog', title: t('pushLog'), sub: t('pushLogSub') }),
      setRow({ title: t('statsTitle'), sub: t('statsSub'), control: `<button type="button" class="settings-switch" role="switch" aria-label="${t('statsTitle')}" aria-checked="${statsOn()}" data-act="toggleStats"><span></span></button>` }),
    ])}
    <footer class="settings-footer">
      <button type="button" class="row" data-act="signOut"><span class="row-t danger">${t('signOut')}</span></button>
      <p class="small muted">${t('versionLine', { v: APP_VERSION })}</p>
    </footer></main>`;
}

function lockShoppingRow(id, element) {
  pendingShopChanges.add(id);
  element.setAttribute('aria-busy', 'true');
  element.querySelectorAll('button, input').forEach((control) => { control.disabled = true; });
}

function shoppingRow(x) {
  const pending = pendingShopChanges.has(x.id);
  const quantityId = `shop-quantity-${x.id}`;
  const stepButton = (step, label, symbol) => `<button class="round flat" type="button" data-act="stepShop" data-id="${x.id}" data-d="${step}"
    aria-label="${esc(t(label, { name: x.name }))}" aria-describedby="${quantityId}" ${pending || !validShopStep(nextShopQuantity(x.quantity, step)) ? 'disabled' : ''}>${icon(symbol)}</button>`;
  const edit = x.checked ? '' : `<span class="shop-stepper">${stepButton(-1, 'shopQuantityMinus', 'minus')}${stepButton(1, 'shopQuantityPlus', 'plus')}</span>
    <button class="round flat" type="button" data-act="editShop" data-id="${x.id}" aria-label="${esc(t('edit') + ' ' + x.name)}" ${pending ? 'disabled' : ''}>${icon('pencil')}</button>`;
  return `<div class="row shop-row" data-shop-row="${x.id}" aria-busy="${pending}">
    <label class="shop-check grow"><input type="checkbox" class="sw" data-shop="${x.id}" ${x.checked ? 'checked' : ''} ${pending ? 'disabled' : ''}>
      <span class="grow ${x.checked ? 'done' : ''}"><span class="row-t">${esc(x.name)}</span>
        <span class="row-m" id="${quantityId}">${esc(qty(x))}</span>
        ${!x.checked && x.purchase_remind_at ? `<span class="row-m">${esc(t('purchaseReminderAt', { d: fmtDateTime(x.purchase_remind_at) }))}</span>` : ''}</span>
    </label>
    <span class="shop-actions">${edit}${binBtn('delShop', x.id, t('delete') + ' ' + x.name, pending)}</span>
  </div>`;
}

function vShopping() {
  const open = S.shop.filter((x) => !x.checked), done = S.shop.filter((x) => x.checked);
  return `<main class="page">${top(t('back'), `<a class="link" href="#/items/all">${icon('boxes')}${t('allItems')}</a>`)}${h1(t('shoppingList'), t('shoppingSub'))}
    <form id="shop-form" class="inline" novalidate><div class="fl-wrap grow">${floating('name', t('addToBuy'), 'maxlength="120"')}</div><button class="btn pri">${t('add')}</button></form>
    ${open.length ? card(open.map(shoppingRow).join('')) : empty(t('nothingToBuy'))}${done.length ? `<div class="page-heading"><h2>${t('bought')}</h2><p class="small muted">${t('uncheckToEdit')}</p></div>${card(done.map(shoppingRow).join(''))}` : ''}</main>`;
}

function vArchive() {
  const why = (i) => t('arch_' + (i.archive_reason || 'used')) + (i.archived_at ? ' · ' + fmtDate(iso(new Date(i.archived_at))) : '');
  return `<main class="page">${top(t('back'))}${h1(t('archive'), t('archiveSub'))}
    ${S.archive.length ? S.archive.map((i) => `<div class="card pad"><div class="row bare"><span class="grow"><span class="row-t">${esc(i.name)}</span><span class="row-m">${esc(catName(i.category_id))} · ${esc(why(i))}</span></span></div><div class="row-btns"><button class="btn line" data-act="restore" data-id="${i.id}">${t('restore')}</button><button class="btn line danger-t" data-act="delForever" data-id="${i.id}">${icon('bin')}${t('deleteForever')}</button></div></div>`).join('') + `<button class="link danger center" data-act="emptyArchive">${t('emptyArchive')}</button>` : empty(t('archiveEmpty'))}</main>`;
}

function vCustomize() {
  const shown = S.layout.order.filter((x) => !S.layout.hidden.includes(x)), hidden = S.layout.order.filter((x) => S.layout.hidden.includes(x));
  const row = (x, n, list) => `<div class="row"><span class="grow"><span class="row-t">${t('sec_' + x)}</span><span class="row-m">${t('secd_' + x)}</span></span><button class="round flat" data-act="move" data-id="${x}" data-d="-1" aria-label="${t('moveUp')}" ${n === 0 ? 'disabled' : ''}>${icon('up')}</button><button class="round flat" data-act="move" data-id="${x}" data-d="1" aria-label="${t('moveDown')}" ${n === list.length - 1 ? 'disabled' : ''}>${icon('down')}</button><button class="btn line small-btn" data-act="toggleSec" data-id="${x}">${S.layout.hidden.includes(x) ? t('show') : t('hide')}</button></div>`;
  return `<main class="page">${top(t('back'))}${h1(t('customizeTitle'), t('customizeSub'))}<p class="small muted">${t('autoSaved')}</p>
    <p class="sec">${t('shown')}</p>${card(`<div class="row"><span class="grow"><span class="row-t">${t('assistant')}</span><span class="row-m">${t('secd_assistant')}</span></span><span class="muted small">${t('alwaysShown')}</span></div>` + shown.map(row).join(''))}
    ${hidden.length ? `<p class="sec">${t('hidden')}</p>${card(hidden.map(row).join(''))}` : ''}
    <button class="link center" data-act="resetLayout">${t('resetDefault')}</button></main>`;
}

function vCategories() {
  return `<main class="page">${top(t('back'))}${h1(t('categories'), t('categoriesSub'))}
    ${S.cats.length ? card(S.cats.map((c) => `<div class="row"><span class="grow"><span class="row-t">${esc(c.name)}</span><span class="row-m">${t('nItems', { n: S.items.filter((i) => i.category_id === c.id).length })}</span></span><button class="btn line small-btn" data-act="renameCat" data-id="${c.id}">${t('rename')}</button>${binBtn('delCat', c.id, t('delete') + ' ' + c.name)}</div>`).join('')) : empty(t('noCategories'))}
    <button class="btn dashed" data-act="newCat">${t('newCategory')}</button></main>`;
}

const VIEWS = { archive: vArchive, home: vHome, items: vItems, item: vItem, edit: vEdit, reminders: vReminders, alerts: vAlerts, assistant: vAssistant, more: vMore, shopping: vShopping, customize: vCustomize, categories: vCategories };
let lastRoute = '';
function render() {
  const r = route();
  document.documentElement.lang = getLang();
  document.title = t('appName');
  $('#offline').textContent = t('offline');
  if (!S.user) { $('#app').innerHTML = vWelcome(); return; }
  if (!S.ready) { $('#app').innerHTML = `<main class="page"><p class="empty">${t('loading')}</p></main>`; return; }
  if (Number.isInteger(S.onboardingStep)) { $('#app').innerHTML = vOnboarding(S.onboardingStep); return; }
  // Opened from a button on a phone notification (#/item/<id>?later=5 or =tomorrow): the address is cleaned first, so a reload does not repeat it.
  if (r.name === 'item' && r.q.has('later')) { const how = r.q.get('later'); history.replaceState(null, '', `#/item/${r.id}`); run(() => laterFromNotification(r.id, how)); }
  const key = location.hash;
  let arrived = false;
  if (key !== lastRoute) {
    // Leaving a list always clears its filter and search, so nothing stays hidden by a forgotten filter.
    const prev = lastRoute.slice(1).split('?')[0].split('/').filter(Boolean);
    const samePlace = prev[0] === 'items' && r.name === 'items' && (prev[1] || 'all') === (r.id || 'all');
    const returning = r.name === 'items' && ['item', 'edit'].includes(prev[0]);
    if (!samePlace && !returning && !['item', 'edit'].includes(r.name)) { S.filter = 'all'; S.q = ''; }
    if (r.name !== 'edit') S.draft = null;
    if (S.itemHandoff && r.name !== 'assistant') {
      const handoff = S.itemHandoff;
      S.itemHandoff = null;
      S.assistantDraft = handoff.assistantDraft;
      S.pendingPhotos = handoff.pendingPhotos;
      if (key === handoff.route) {
        S.draft = handoff.draft; S.draftStart = handoff.draftStart; S.more = handoff.more;
      }
    }
    if (r.name !== 'reminders') S.openRule = null;
    lastRoute = key;
    window.scrollTo(0, 0);
    arrived = true;
    // The Undo bar belongs to the screen where it appeared and the one you land on right after; then it goes.
    if ($('#toast').innerHTML && key !== S.toastRoute && ++S.toastMoves > 1) closeToast();
  }
  $('#app').innerHTML = (VIEWS[r.name] || vHome)(r);
  if (recognizer) showListening(); // a redraw while recording keeps the recording bar and the Stop button
  if (r.name === 'assistant') {
    fitComposer();
    // Coming to the assistant with an earlier chat: show the latest messages, not the top of the chat.
    if (arrived && S.chat.length) $('#chat-end')?.scrollIntoView({ block: 'end' });
  }
  if (r.name === 'items' && r.q.get('focus') && !S.q) $('#search')?.focus();
  // Redrawing a form (opening More details, picking a category) must not lose the red marks.
  if (r.name === 'edit') document.querySelectorAll('#item-form [data-v]').forEach((el) => { if (el.value) check(el, false); });
}

// "In 5 minutes" / "Tomorrow 09:00" on a notification: the same as choosing that time under "Remind me later", with the same Undo.
async function laterFromNotification(id, how) {
  const i = item(id), when = new Date();
  if (how === '5') when.setTime(when.getTime() + 5 * 6e4);
  else if (how === 'tomorrow') { when.setDate(when.getDate() + 1); when.setHours(9, 0, 0, 0); }
  else return;
  if (i) await patchItem(i, { snoozed_until: when.toISOString() }, t('snoozeDone', { d: fmtDateTime(when) }));
}

// ---------- actions ----------
const A = {
  onboardingStep: (d) => {
    const step = Number(d.step);
    if (!Number.isInteger(S.onboardingStep) || !ONBOARDING[step]) return;
    setOnboardingStep(step);
    render();
    window.scrollTo(0, 0);
    $('#tour-heading').focus({ preventScroll: true });
  },
  endOnboarding: () => {
    if (!Number.isInteger(S.onboardingStep)) return;
    setOnboardingStep(null);
    history.replaceState(null, '', '#/home');
    render();
    const heading = $('#app h1');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus({ preventScroll: true });
  },
  back: () => {
    const r = route();
    if (r.name === 'reminders') return run(async () => { await saveOpenRule(); await settleTemplate(); back(); });
    if (r.name === 'edit') return run(async () => { readForm(); if (draftChanged() && !(await ask({ title: t('discardQ'), body: t('discardBody'), ok: t('discard'), cancel: t('keepEditing'), danger: true }))) return; S.draft = null; back(); });
    back();
  },
  itemToAssistant: () => {
    if (!AI_ON || !S.draft) return;
    readForm();
    S.itemHandoff = { route: location.hash, draft: S.draft, draftStart: S.draftStart,
      more: S.more, assistantDraft: S.assistantDraft, pendingPhotos: S.pendingPhotos };
    S.assistantDraft = itemAssistantDraft(S.draft, JSON.parse(S.draftStart));
    S.pendingPhotos = [];
    go('#/assistant');
  },
  undo: () => { const u = S.undo; closeToast(); if (u) run(u); },
  closeToast,
  setLang: (d) => run(async () => { if (d.v === getLang()) return; setLang(d.v); render(); if (S.user) await api.saveSettings(S.user.id, { language: getLang() }).catch(() => {}); }),
  guest: () => run(async () => { await signInNewGuest(); await start(); }),
  google: () => run(async () => {
    googlePending('signin');
    if (!(await api.signInWithGoogle())) return; // the browser is on its way to Google
    googlePending(''); S.user = await api.user(); setOnboardingStep(0); await start();
  }),
  linkGoogle: () => run(async () => {
    if (!S.user?.is_anonymous) return;
    if (!(await ask({ title: t('googleLinkQ'), body: t('googleLinkBody'), ok: t('withGoogle') }))) return;
    googlePending('link');
    if (!(await api.linkGoogle())) return;
    googlePending(''); S.user = await api.user(); render(); toast(t('googleLinked'));
  }),
  signOut: () => run(async () => {
    const guest = S.user?.is_anonymous;
    if (guest) {
      const c = await choose({ title: t('signOutQ'), body: t('signOutGuestWarn', { code: S.hh?.join_code || '' }), options: [{ label: t('copyId'), value: 'copy', on: true }, { label: t('signOut'), value: 'out', danger: true }] });
      if (c === 'copy') { try { await navigator.clipboard.writeText(S.hh.join_code); toast(t('codeCopied')); } catch { toast(S.hh.join_code); } return; }
      if (c !== 'out') return;
    } else if (!(await ask({ title: t('signOutQ'), body: '', ok: t('signOut') }))) return;
    if (!MOCK_MODE) {
      try { await unsubscribeFromPush(api, S.user.id); } catch { /* the browser subscription is already stopped */ }
      S.pushOn = false;
    }
    await api.signOut();
    forgetChats(); // a shared phone should not show the last person's chat
    Object.assign(S, { user: null, hh: null, ready: false, items: [], archive: [], cats: [], rules: [], shop: [], chat: [], typing: false, assistantDraft: '', pendingPhotos: [], itemHandoff: null, onboardingStep: null, layout: DEFAULT_LAYOUT, scope: null, heldDates: [] });
    if (location.hash === '#/home') render();
    else go('#/home'); // hashchange renders once, so a freshly typed home ID is not cleared.
  }),
  voiceCancel: () => recognizer?.cancel(),
  filter: (d) => { S.filter = d.f; render(); },
  tip: (d, el) => { const p = el.closest('.field').querySelector('.tip'); p.hidden = !p.hidden; el.setAttribute('aria-expanded', String(!p.hidden)); },
  pick: (d) => { const n = $(`[data-native="${d.for}"]`), cur = toIso($(`#f-${d.for}`).value); if (cur) n.value = cur; try { n.showPicker(); } catch { n.focus(); } },
  toggleStats: () => { const on = !statsOn(); if (!on) { track('stats_off'); flush(); } setStats(on); render(); },
  // A notification made on the device itself. It shows whether this browser can display one at all, apart from delivery.
  pushTest: () => run(async () => {
    if (MOCK_MODE) return toast(t('pushTestShown'));
    try {
      if ('Notification' in window && Notification.permission === 'default') await Promise.race([Notification.requestPermission(), new Promise((r) => setTimeout(r, 15000))]);
      const reg = await navigator.serviceWorker.register('./sw.js');
      await reg.showNotification(t('pushTestTitle'), { body: t('pushTestBody'), tag: 'ht-test', icon: './icons/icon-192.png', badge: './icons/badge-96.png' });
      const listed = (await reg.getNotifications().catch(() => [])).length;
      await notePush('test_shown', { ...(await pushFacts()), listed }); track('push_test', { result: 'shown', listed, ...(await pushFacts()) });
      toast(t('pushTestShown'));
    } catch (e) {
      await notePush('test_failed', { ...(await pushFacts()), error: tidy(e) }); track('push_test', { result: 'failed', message: tidy(e), ...(await pushFacts()) });
      toast(t('pushTestFailed'));
    }
  }),
  pushLog: () => run(async () => {
    const text = await pushLogText();
    if (!await ask({ title: t('pushLog'), body: text, ok: t('copy'), cancel: t('close') })) return;
    try { await navigator.clipboard.writeText(text); toast(t('pushLogCopied')); } catch { toast(t('pushLogNoCopy')); }
  }),
  togglePush: () => run(async () => {
    if (MOCK_MODE || pushState() !== 'available') return;
    try {
      if (S.pushOn) { await unsubscribeFromPush(api, S.user.id); S.pushOn = false; }
      else {
        S.pushOn = await subscribeToPush(api, S.user.id); const facts = await pushFacts();
        // Seen on Samsung Internet 31: the browser answers "allowed" to the request and then still reports no permission.
        // A subscription made like this never receives anything, so it is removed and the user is told to use another browser.
        if (S.pushOn && facts.permission !== 'granted') {
          await unsubscribeFromPush(api, S.user.id).catch(() => {}); S.pushOn = false;
          await notePush('switch_not_kept', facts); track('push_switch', { result: 'not_kept', ...facts }); render(); return toast(t('pushNotKept'));
        }
        await notePush(S.pushOn ? 'switch_on' : 'switch_refused', facts); track('push_switch', { result: S.pushOn ? 'on' : 'refused', ...facts }); }
      render();
    } catch (e) { S.pushOn = Boolean(await existingSubscription().catch(() => null)); render(); const facts = await pushFacts(); await notePush('switch_failed', { ...facts, error: tidy(e) }); track('push_switch', { result: e?.code === 'push_timeout' ? 'no_answer' : 'failed', message: tidy(e), ...facts }); toast(t(e?.code === 'push_timeout' ? 'pushNoAnswer' : 'pushError')); }
  }),
  dateFmt: () => run(async () => { const v = await choose({ title: t('dateFormat'), body: t('dateFormatQ'), options: Object.keys(DATE_FORMATS).map((k) => ({ value: k, on: k === getDateFormat(), label: fmtDate(today(), k) + '  ·  ' + datePlaceholder(k) })) }); if (!v) return; setDateFormat(v); render(); await api.saveSettings(S.user.id, { date_format: v }).catch(() => {}); }),
  snooze: (d) => run(async () => {
    const i = item(d.id), now = Date.now(), at = (days, h) => { const x = new Date(); x.setDate(x.getDate() + days); x.setHours(h, 0, 0, 0); return x; };
    const options = [{ label: t('inNmin', { n: 5 }), value: new Date(now + 5 * 6e4) }, { label: t('inNmin', { n: 15 }), value: new Date(now + 15 * 6e4) }, { label: t('in1h'), value: new Date(now + 36e5) },
      ...(new Date().getHours() < 20 ? [{ label: t('tonight'), value: at(0, 21) }] : []), { label: t('tomorrowMorning'), value: at(1, 9) }, { label: t('in3days'), value: at(3, 9) }, { label: t('otherTime'), value: 'other' }];
    let when = await choose({ title: t('remindLaterQ', { name: i.name }), body: t('snoozeNote'), options });
    if (when === 'other') when = await askLater(i.name);
    if (when) await patchItem(i, { snoozed_until: when.toISOString() }, t('snoozeDone', { d: fmtDateTime(when) }));
  }),
  wake: (d) => run(async () => { await patchItem(item(d.id), { snoozed_until: null }, t('saved')); }),
  usedOne: (d) => run(async () => { const i = item(d.id), q = num(i.quantity) - 1; if (q <= 0) return archiveItem(i, t('usedUpDone', { name: i.name }), 'used', 'consumed', num(i.quantity)); await patchItem(i, { quantity: q }, t('usedOneDone', { name: i.name }), 'consumed', 1); }),
  usedUp: (d) => run(async () => { const i = item(d.id); await archiveItem(i, t('usedUpDone', { name: i.name }), 'used', 'consumed', num(i.quantity)); }),
  threw: (d) => run(async () => { const i = item(d.id); await archiveItem(i, t('threwDone', { name: i.name }), 'wasted', 'wasted', num(i.quantity)); }),
  openToday: (d) => run(async () => { const i = item(d.id); await patchItem(i, { opened_on: today() }, t('openedDone', { d: fmtDate(useByIfOpened(i, today())) }), 'opened', 0); }),
  openOther: (d) => run(async () => { const i = item(d.id); const v = await ask({ title: t('whenOpened'), input: fmtDate(today()), v: 'date', max: 'today', placeholder: datePlaceholder(), ok: t('save') }); const day = v && toIso(v); if (!day) return; await patchItem(i, { opened_on: day }, t('openedDone', { d: fmtDate(useByIfOpened(i, day)) }), 'opened', 0); }),
  unopen: (d) => run(async () => { await patchItem(item(d.id), { opened_on: null }, t('markedUnopened')); }),
  setPao: (d) => run(async () => { const v = await ask({ title: t('afterOpeningUse'), body: t('afterOpeningHint'), input: '', v: 'days', placeholder: t('days'), ok: t('save') }); if (!v) return; await patchItem(item(d.id), { after_opening_days: Number(v) }, t('saved')); }),
  replaced: (d) => run(async () => { const i = item(d.id); await patchItem(i, { date_type: 'replaceBy', printed_date: addDays(today(), i.interval_days), acquired_on: today(), opened_on: null, planned_install_on: null, quantity: Math.max(1, num(i.quantity)), running_out: false, estimated: false }, t('replacedDone', { d: fmtDate(addDays(today(), i.interval_days)) })); }),
  toShop: (d) => run(async () => {
    const i = item(d.id);
    if (S.shop.some((x) => x.item_id === i.id && !x.checked)) return toast(t('alreadyOnList'));
    const entry = await shopDialog(i);
    if (entry) await addShopping(entry, shoppingLink(entry, i));
  }),
  toArchive: (d) => run(async () => { const i = item(d.id); await archiveItem(i, t('archivedDone', { name: i.name }), 'removed'); }),
  restore: (d) => run(async () => { const i = S.archive.find((x) => x.id === d.id), before = { archived_at: i.archived_at, archive_reason: i.archive_reason, quantity: i.quantity }; await api.update('items', i.id, { archived_at: null, archive_reason: null, quantity: num(i.quantity) > 0 ? num(i.quantity) : 1 }); await load('items'); render(); toast(t('restoredDone', { name: i.name }), async () => { await api.update('items', i.id, before); await load('items'); render(); toast(t('undone')); }); }),
  delForever: (d) => run(async () => {
    const i = item(d.id) || S.archive.find((x) => x.id === d.id);
    if (!(await ask({ title: t('deleteForeverQ', { name: i.name }), body: t('deleteForeverBody'), ok: t('deleteForever'), danger: true }))) return;
    await api.remove('items', i.id); await load('items', 'rules');
    if (route().name === 'item') back(); else render();
    toast(t('deletedDone', { name: i.name }));
  }),
  emptyArchive: () => run(async () => {
    if (!(await ask({ title: t('emptyArchiveQ', { n: S.archive.length }), body: t('deleteForeverBody'), ok: t('deleteForever'), danger: true }))) return;
    for (const i of [...S.archive]) await api.remove('items', i.id);
    await load('items', 'rules'); render(); toast(t('archiveEmptied'));
  }),
  pickCat: (d) => { readForm(); S.draft.category_id = S.draft.category_id === d.id ? '' : d.id; render(); },
  toggleMore: () => { readForm(); S.more = !S.more; render(); },
  step: (d) => { readForm(); S.draft.quantity = String(Math.max(1, (Number(String(S.draft.quantity).replace(',', '.')) || 0) + Number(d.d))); render(); },
  newCat: () => run(async () => { const c = await createCategory(); if (c) { await load('cats'); render(); } }),
  newCatInForm: () => run(async () => { readForm(); const c = await createCategory(); if (c) { await load('cats'); S.draft.category_id = c.id; render(); } }),
  renameCat: (d) => run(async () => { const c = cat(d.id), old = c.name; const v = await ask({ title: t('renameCategory'), input: c.name, ok: t('save') }); if (!v || v === old) return; await api.update('categories', c.id, { name: v }); await load('cats'); render(); toast(t('renamedDone', { name: v }), async () => { await api.update('categories', c.id, { name: old }); await load('cats'); render(); toast(t('undone')); }); }),
  delCat: (d) => run(async () => {
    const c = cat(d.id), inside = [...S.items, ...S.archive].filter((i) => i.category_id === c.id).map((i) => i.id);
    const { created_at, updated_at, ...row } = c;
    await api.remove('categories', c.id); await load('cats', 'items'); render();
    toast(inside.length ? t('deletedCatKept', { name: c.name, n: inside.length }) : t('deletedDone', { name: c.name }), async () => { await api.insert('categories', row); for (const id of inside) await api.update('items', id, { category_id: c.id }); await load('cats', 'items'); render(); toast(t('undone')); });
  }),
  rename: () => run(async () => { if (S.hh.role !== 'owner') return toast(t('ownerOnlyRename')); const old = S.hh.name, v = await ask({ title: t('homeName'), input: old, ok: t('save') }); if (!v || v === old) return; const name = v.slice(0, 40); await api.update('households', S.hh.id, { name }); S.hh.name = name; render(); toast(t('renamedDone', { name }), async () => { await api.update('households', S.hh.id, { name: old }); S.hh.name = old; render(); toast(t('undone')); }); }),
  makeDefault: (d) => run(async () => {
    await saveOpenRule();
    const src = S.rules.find((x) => x.id === d.id);
    const { id, item_id, household_id, created_at, updated_at, template_id, applies_from, ...rule } = src;
    const same = (a) => Object.keys(rule).every((k) => String(a[k] ?? '') === String(rule[k] ?? ''));
    if (S.rules.some((x) => !x.item_id && same(x))) return toast(t('alreadyDefault'));
    let scope = S.scope;
    if (!scope) {
      scope = await choose({ title: t('scopeQ'), body: t('scopeBody'), remember: t('scopeRemember'), options: SCOPES.map((k) => ({ value: k, label: t('scope_' + k) })) });
      if (!scope) return;
      if (choose.remembered) { S.scope = scope; api.saveSettings(S.user.id, { template_scope: scope }).catch(() => {}); }
    }
    const made = await api.insert('reminder_rules', { ...rule, household_id, item_id: null, applies_from: scope === 'new' ? new Date().toISOString() : null });
    await api.update('reminder_rules', src.id, { template_id: made.id });
    const copies = [];
    if (scope === 'all') for (const i of S.items) { if (i.id !== item_id && ownRules(i).length && !ownRules(i).some(same)) copies.push(await api.insert('reminder_rules', { ...rule, household_id, item_id: i.id, template_id: made.id })); }
    await load('rules'); render();
    toast(t('madeDefault_' + scope, { n: copies.length }), async () => { for (const c of copies) await api.remove('reminder_rules', c.id); await api.update('reminder_rules', src.id, { template_id: null }); await api.remove('reminder_rules', made.id); await load('rules'); render(); toast(t('undone')); });
  }),
  scopeSetting: () => run(async () => {
    const v = await choose({ title: t('scopeSetting'), body: t('scopeBody'), options: [{ value: 'ask', label: t('scope_ask'), on: !S.scope }, ...SCOPES.map((k) => ({ value: k, label: t('scope_' + k), on: S.scope === k }))] });
    if (!v) return;
    S.scope = v === 'ask' ? null : v; render();
    await api.saveSettings(S.user.id, { template_scope: S.scope });
  }),
  demoPhoto: () => run(async () => { if (S.typing || S.chat.some((m) => m.replies && !m.answered)) return; say('user', t('demoPhotoUser'), { photo: './assets/seoul-milk-demo.jpg' }); await botSay(t('demoPhotoQ', { m: fmtDate(addDays(today(), -12)), e: fmtDate(addDays(today(), 1)) }), { replies: ['demoAns2', 'demoAnsNo'] }); }),
  demoReply: (d) => run(async () => {
    const m = S.chat.find((x) => x.id === Number(d.id));
    if (!m || m.answered || !m.replies?.includes(d.key)) return;
    if (!(await ask({ title: t('demoConfirmTitle'), body: t('demoConfirmPhoto'), ok: t('demoConfirmSave') }))) return;
    m.answered = true; say('user', t(d.key)); await DEMO.photo(d.key);
  }),
  demoVoice: () => run(async () => {
    if (S.typing || S.chat.some((m) => m.voiceDay && !m.answered)) return;
    const voiceDay = today(), e = fmtDate(addDays(voiceDay, 7));
    say('user', t('demoVoiceUser', { e }), { voice: true });
    await botSay(t('demoVoiceReview', { e }), { voiceDay });
  }),
  decideDemoVoice: (d) => run(async () => {
    const m = S.chat.find((x) => x.id === Number(d.id));
    if (!m?.voiceDay || m.answered || m.saving) return;
    if (d.save !== 'yes') { m.answered = true; drawChat(); return; }
    if (S.typing) return;
    m.saving = true; drawChat();
    try { await DEMO.voice(m.voiceDay); }
    finally { m.saving = false; m.answered = true; drawChat(); }
  }),
  // Chrome on Android shows only the gallery for a plain image picker, so the camera gets its own input (capture).
  // Both inputs are clicked right after the tap on a choice, which browsers still count as the user's own action.
  aiPhoto: async () => {
    if (S.typing) return;
    recognizer?.hold();
    const from = await choose({ title: t('addByPhoto'), options: [{ value: 'camera-in', label: t('takePhoto'), on: true }, { value: 'photo-in', label: t('fromGallery') }] });
    if (from === 'photo-in') $('#photo-in')?.click();
    if (from === 'camera-in') cameraInput().click();
  },
  aiVoice: () => { if (!S.typing) toggleVoice(); },
  dropPhoto: (d) => { S.pendingPhotos.splice(Number(d.n) || 0, 1); render(); chatBox()?.focus({ preventScroll: true }); },
  // The failed question and the error leave the chat, and the same request goes out again as a new message.
  chatRetry: (d) => run(async () => {
    const again = chatRetries[Number(d.id)];
    if (S.typing || !again) return;
    delete chatRetries[Number(d.id)];
    dropUnsent(again.key);
    S.chat = S.chat.filter((m) => m.id !== Number(d.id) && m.id !== again.mine);
    saveChat();
    await askAI(again.payload, again.shown);
  }),
  chatUndo: (d) => run(async () => {
    const m = S.chat.find((x) => x.id === Number(d.id));
    const op = chatOps[m?.id];
    if (S.typing || !op || m.undone) return;
    S.typing = true; drawChat();
    try {
      await op.undo();
      if (op.sameSession && !op.sameSession()) return;
      m.undone = true;
      await botSay(t('demoUndone'), { redoOf: op.partial ? null : m.id });
    } finally {
      if (!op.sameSession || op.sameSession()) { S.typing = false; drawChat(); }
    }
  }),
  chatRedo: (d) => run(async () => {
    const m = S.chat.find((x) => x.id === Number(d.id));
    const op = chatOps[m?.redoOf];
    if (S.typing || !op || m.redone) return;
    m.redone = true; S.typing = true; drawChat();
    if (op.sameSession) return applyAssistantChanges(op, t('demoRedone'));
    try {
      await op.do();
      const again = await botSay(t('demoRedone'), { items: op.shown || op.ids });
      chatOps[again.id] = op;
    } catch (e) { m.redone = false; throw e; }
    finally { S.typing = false; drawChat(); }
  }),
  clearChat: () => {
    const before = S.chat, unsent = before.map((m) => chatRetries[m.id]).filter(Boolean);
    S.chat = []; saveChat(); dropUnsent(...unsent.map((u) => u.key)); render();
    toast(t('chatCleared'), async () => { S.chat = before; saveChat(); unsent.forEach(({ key, payload, shown }) => keepUnsent(key, { payload, shown })); render(); toast(t('undone')); });
  },
  copyCode: () => run(async () => { try { await navigator.clipboard.writeText(S.hh.join_code); toast(t('codeCopied')); } catch { await ask({ title: t('familyCode'), body: S.hh.join_code, ok: t('ok') }); } }),
  openRule: (d) => run(async () => { await saveOpenRule(); await settleTemplate(); S.openRule = d.id ? await ownRule(d.id) : null; render(); }),
  addRule: (d) => run(async () => { await saveOpenRule(); await settleTemplate(); await ownRule(null); const row = await api.insert('reminder_rules', { household_id: S.hh.id, item_id: d.id === 'default' ? null : d.id, anchor: 'due', offset_amount: 1, offset_unit: 'days', at_time: '09:00' }); await load('rules'); S.openRule = row.id; render(); }),
  delRule: (d) => run(async () => { d = { id: await ownRule(d.id) }; const { created_at, updated_at, ...row } = S.rules.find((x) => x.id === d.id); await api.remove('reminder_rules', d.id); S.openRule = null; await load('rules'); render(); toast(t('reminderDeleted'), async () => { await api.insert('reminder_rules', row); await load('rules'); render(); toast(t('undone')); }); }),
  useDefaults: (d) => run(async () => { const mine = S.rules.filter((r) => r.item_id === d.id).map(({ created_at, updated_at, ...x }) => x); for (const x of mine) await api.remove('reminder_rules', x.id); S.openRule = null; await load('rules'); render(); toast(t('backToDefaultsDone'), async () => { for (const x of mine) await api.insert('reminder_rules', x); await load('rules'); render(); toast(t('undone')); }); }),
  stepShop: (d, button) => run(async () => {
    const row = S.shop.find((x) => x.id === d.id && !x.checked);
    if (!row || pendingShopChanges.has(d.id)) return;
    const step = Number(d.d);
    if (step !== -1 && step !== 1) return;
    const quantity = nextShopQuantity(row.quantity, step);
    if (!validShopStep(quantity)) return;

    const selector = `[data-shop-row="${CSS.escape(row.id)}"]`;
    const element = button.closest('.shop-row');
    const restoreFocus = button === document.activeElement;
    lockShoppingRow(row.id, element);
    let changedElsewhere = false;
    try {
      const saved = await api.updatePendingShopping(row.id, { quantity }, row.quantity);
      if (saved) S.shop = S.shop.map((x) => x.id === row.id ? saved : x);
      else {
        await load('shop');
        changedElsewhere = true;
        toast(t('shopQuantityConflict'));
      }
    } finally {
      pendingShopChanges.delete(row.id);
      if (changedElsewhere && route().name === 'shopping') render();
      else {
        const current = $(selector);
        const latest = S.shop.find((x) => x.id === row.id);
        if (current && latest) current.outerHTML = shoppingRow(latest);
      }
      if (restoreFocus && document.activeElement === document.body) {
        const controls = $(selector);
        const same = controls?.querySelector(`[data-act="stepShop"][data-d="${step}"]:not(:disabled)`);
        (same || controls?.querySelector('[data-act="stepShop"]:not(:disabled)'))?.focus({ preventScroll: true });
      }
    }
  }),
  editShop: (d) => run(async () => {
    const row = S.shop.find((x) => x.id === d.id && !x.checked);
    if (!row) return;
    const update = await shopDialog(row, true);
    if (!update) return;
    // Renaming a purchase must not put it into the old item's stock.
    const before = { name: row.name, quantity: row.quantity, unit: row.unit, item_id: row.item_id, purchase_remind_at: row.purchase_remind_at || null };
    const linked = item(row.item_id) || S.archive.find((i) => i.id === row.item_id);
    const patch = { ...update, item_id: shoppingLink(update, linked) };
    const saved = await api.updatePendingShopping(row.id, patch);
    if (!saved) { await load('shop'); render(); return toast(t('uncheckToEdit')); }
    await load('shop'); render();
    toast(t('saved'), async () => {
      const restored = await api.updatePendingShopping(row.id, before);
      await load('shop'); render(); toast(t(restored ? 'undone' : 'uncheckToEdit'));
    });
  }),
  delShop: (d) => run(async () => { const { created_at, updated_at, ...row } = S.shop.find((x) => x.id === d.id); await api.remove('shopping_entries', d.id); await load('shop'); render(); toast(t('deletedDone', { name: row.name }), async () => { await api.insert('shopping_entries', row); await load('shop'); render(); toast(t('undone')); }); }),
  move: (d) => run(async () => { const o = [...S.layout.order], group = o.filter((x) => S.layout.hidden.includes(x) === S.layout.hidden.includes(d.id)), n = group.indexOf(d.id), other = group[n + Number(d.d)]; if (!other) return; const a = o.indexOf(d.id), b = o.indexOf(other); [o[a], o[b]] = [o[b], o[a]]; await saveLayout({ ...S.layout, order: o }); }),
  resetLayout: () => run(async () => { const before = S.layout; await saveLayout(DEFAULT_LAYOUT); toast(t('layoutReset'), async () => { await saveLayout(before); toast(t('undone')); }); }),
  toggleSec: (d) => run(() => saveLayout({ ...S.layout, hidden: S.layout.hidden.includes(d.id) ? S.layout.hidden.filter((x) => x !== d.id) : [...S.layout.hidden, d.id] })),
};
// On an item that still uses the home defaults, the first change gives the item its own copy of them,
// so the change never touches other items. Returns the id of the item's copy of the given rule.
async function ownRule(ruleId) {
  const r = route();
  if (r.name !== 'reminders' || r.id === 'default' || S.rules.some((x) => x.item_id === r.id)) return ruleId;
  let mine = ruleId;
  for (const { id, created_at, updated_at, applies_from, template_id, ...x } of defaultsFor(item(r.id))) { const made = await api.insert('reminder_rules', { ...x, item_id: r.id }); if (id === ruleId) mine = made.id; }
  await load('rules');
  return mine;
}
async function saveLayout(layout) { S.layout = layout; render(); await api.saveSettings(S.user.id, { home_layout: layout }); }
async function createCategory() {
  const v = await ask({ title: t('newCategoryTitle'), input: '', ok: t('create') });
  if (!v) return null;
  if (S.cats.some((c) => c.name.toLowerCase() === v.toLowerCase())) { toast(t('errDuplicateCategory')); return null; }
  return api.insert('categories', { household_id: S.hh.id, name: v, sort_order: S.cats.length });
}
// Read the open reminder box and save it. Throws a readable message when the values are not valid.
async function saveOpenRule() {
  const f = $('form.rule');
  if (!f) return;
  const g = (n) => f.elements[n], x = S.rules.find((r) => r.id === f.dataset.rule);
  if (!x) return;
  const patch = { anchor: g('anchor').value, offset_unit: g('offset_unit').value };
  patch.offset_amount = patch.anchor === 'fixed' ? 0 : Math.floor(Number(g('offset_amount').value));
  if (!(patch.offset_amount >= 0 && patch.offset_amount <= 10000)) fail(t('errAmount'));
  if (patch.anchor === 'fixed') { const v = g('fixed_at')?.value; patch.fixed_at = v ? new Date(v).toISOString() : new Date(Date.now() + 864e5).toISOString(); } else { patch.fixed_at = null; if (g('at_time')?.value) patch.at_time = g('at_time').value; }
  if (g('rep').checked) {
    patch.repeat_every_amount = Math.floor(Number(g('repeat_every_amount')?.value || 1));
    patch.repeat_every_unit = g('repeat_every_unit')?.value || 'days';
    if (!(patch.repeat_every_amount >= 1) || (patch.repeat_every_unit === 'minutes' && patch.repeat_every_amount < 5)) fail(t('errRepeat'));
    const byCount = g('stop') ? g('stop').value === 'count' : false;
    patch.repeat_count = byCount ? Math.floor(Number(g('repeat_count').value)) : null;
    if (byCount && !(patch.repeat_count >= 1 && patch.repeat_count <= 100)) fail(t('errCount'));
  } else Object.assign(patch, { repeat_every_amount: null, repeat_every_unit: null, repeat_count: null });
  if (Object.keys(patch).every((k) => String(patch[k] ?? '') === String(k === 'at_time' ? x[k]?.slice(0, 5) : x[k] ?? ''))) return;
  await api.update('reminder_rules', x.id, patch);
  await load('rules');
  if (x.template_id && S.rules.some((y) => y.id === x.template_id)) S.pendingTpl = x.id;
}
// A reminder that was made a default has been edited: ask once, when its box is closed, whether the default
// (and the copies other items got from it) should change as well.
const RULE_FIELDS = ['anchor', 'offset_amount', 'offset_unit', 'at_time', 'fixed_at', 'repeat_every_amount', 'repeat_every_unit', 'repeat_count'];
async function settleTemplate() {
  const x = S.rules.find((r) => r.id === S.pendingTpl);
  S.pendingTpl = null;
  const tpl = x && S.rules.find((r) => r.id === x.template_id);
  if (!tpl || RULE_FIELDS.every((k) => String(tpl[k] ?? '') === String(x[k] ?? ''))) return;
  const others = S.rules.filter((r) => r.template_id === tpl.id && r.id !== x.id);
  const yes = await ask({ title: t('tplChangeQ'), body: t('tplChangeBody', { n: others.length }), ok: t('tplChangeYes'), cancel: t('tplChangeNo') });
  const patch = Object.fromEntries(RULE_FIELDS.map((k) => [k, x[k]]));
  if (yes) { for (const r of [tpl, ...others]) await api.update('reminder_rules', r.id, patch); toast(t('tplChanged')); }
  else await api.update('reminder_rules', x.id, { template_id: null }); // from now on this one is separate from the default
  await load('rules');
}

async function saveItem() {
  readForm();
  const f = $('#item-form'), d = S.draft, err = (m) => { $('#form-error').textContent = m; $('#form-error').scrollIntoView({ block: 'center' }); };
  const wrong = [...f.querySelectorAll('[data-v]')].filter((el) => check(el, true));
  if (wrong.length) { err(t('errFixRed')); return wrong[0].focus(); }
  $('#form-error').textContent = '';
  const name = String(d.name).trim(), n = Number(String(d.quantity).replace(',', '.'));
  const int = (x) => (x === '' || x === null || x === undefined ? null : Number(x));
  const dates = Object.fromEntries(DATE_FIELDS.map((k) => [k, toIso(d[k])]));
  const interval = spanDays(d.interval_days, d.interval_days_unit);
  const row = { name, category_id: d.category_id || null, quantity: n, unit: String(d.unit || '').trim(), ...dates, after_opening_days: spanDays(d.after_opening_days, d.after_opening_days_unit), date_type: d.date_type || 'expiration', estimated: !!d.estimated, location: String(d.location || '').trim(), notes: String(d.notes || '').trim(), interval_days: interval, running_out: !!d.running_out };
  if (row.planned_install_on) {
    if (!interval) {
      const el = f.elements.interval_days;
      if (el) { mark(el, t('installNeedsInterval')); el.focus(); }
      return err(t('installNeedsInterval'));
    }
    row.date_type = 'replaceBy';
    row.printed_date = addDays(row.planned_install_on, interval);
    row.estimated = false;
  } else if (row.date_type === 'replaceBy' && interval) {
    const original = d.id && item(d.id);
    if (!row.printed_date || (original?.planned_install_on && row.printed_date === original.printed_date)) {
      row.printed_date = original?.planned_install_on ? null : addDays(original?.acquired_on || today(), interval);
    }
  }
  if (row.manufactured_on && row.printed_date && row.printed_date < row.manufactured_on) return err(t('errDateOrder'));
  await run(async () => {
    if (d.id) {
      const was = item(d.id), minutes = was?.created_at ? (Date.now() - new Date(was.created_at)) / 60000 : null;
      const changed = was ? ['name', 'quantity', 'unit', 'category_id', 'date_type', 'printed_date', 'opened_on', 'after_opening_days', 'manufactured_on', 'interval_days'].filter((k) => k in row && String(row[k] ?? '') !== String(was[k] ?? '')) : [];
      if (changed.length) track(minutes !== null && minutes <= 15 ? 'early_edit' : 'edit', { fields: changed.join(' '), ...(minutes !== null && minutes <= 15 ? { minutes } : {}) });
      await api.update('items', d.id, row); await load('items'); S.draft = null; back(); toast(t('saved')); return;
    }
    const matches = S.items.filter((i) => normalizeName(i.name) === normalizeName(name));
    if (matches.length) {
      const decision = await choose({ title: t('duplicateTitle', { name }), body: t('duplicateChoices'), cancel: t('keepEditing'),
        options: [...matches.map((i, index) => ({ value: i.id, on: index === 0, label: t('openMatch', { category: catName(i.category_id), quantity: qty(i), date: i.due_date ? fmtDate(i.due_date) : t('noDate') }) })),
          { value: 'new', label: t('addSeparate') }] });
      if (!decision) return;
      if (decision !== 'new') { S.draft = null; go(`#/item/${decision}`); return; }
    }
    const emptyHome = !S.items.length;
    const made = await api.insert('items', { household_id: S.hh.id, ...row });
    track('item_added', { via: 'form', date_type: row.date_type });
    if (emptyHome) firstItem('form');
    await load('items'); S.draft = null; S.q = ''; back();
    toast(t('addedDone', { name }), async () => { await api.remove('items', made.id); await load('items'); render(); toast(t('undone')); });
  });
}

// The camera has its own file input, made the first time it is needed. It lives outside the screen markup,
// so re-rendering never removes it, and a photo taken with it is attached like one from the gallery.
function cameraInput() {
  let el = $('#camera-in');
  if (el) return el;
  el = document.createElement('input'); el.type = 'file'; el.id = 'camera-in'; el.accept = 'image/*'; el.hidden = true; el.setAttribute('capture', 'environment');
  el.addEventListener('change', () => { const file = el.files?.[0]; el.value = ''; if (file) run(() => attachPhoto(file)); });
  document.body.append(el);
  return el;
}

// ---------- events ----------
// The gallery picker lets the user choose several photos at once. The flag is set as the picker is about to open.
document.addEventListener('click', (e) => { if (e.target.id === 'photo-in') e.target.multiple = true; }, true);
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  e.preventDefault();
  lastAct = el.dataset.act; countPress(lastAct, el.dataset);
  A[el.dataset.act]?.(el.dataset, el);
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  if (f.id === 'item-form') { lastAct = 'saveItem'; saveItem(); }
  if (f.id === 'assistant-form' && AI_ON && !S.typing) { if (touchScreen()) document.activeElement?.blur(); run(() => sendChat(f.elements.message.value.trim())); }
  if (f.id === 'join-form') { const el = f.elements.code; if (!el.value.trim()) { mark(el, t('errCodeFormat')); return el.focus(); } if (check(el, true)) return el.focus(); run(async () => { S.user = await api.user(); if (!S.user) await signInNewGuest(); await api.rpc('join_household', { code: el.value.trim().toLowerCase() }); await start(); }); }
  if (f.id === 'shop-form') run(async () => { const name = f.elements.name.value.trim(); if (!name) return; const linked = S.items.find((i) => i.name.toLowerCase() === name.toLowerCase()); await api.insert('shopping_entries', { household_id: S.hh.id, name, quantity: 1, unit: linked?.unit || '', item_id: linked?.id || null }); await load('shop'); render(); $('#shop-form input')?.focus(); });
});
document.addEventListener('keydown', (e) => {
  // In the assistant's text box Enter sends, as before; Shift+Enter starts a new line.
  if (e.target.id !== 'chat-in' || e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
  e.preventDefault();
  e.target.form.requestSubmit();
});
document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.form?.id === 'assistant-form') { S.assistantDraft = el.value; fitComposer(); }
  if (el.dataset.v) { if (el.dataset.v === 'date') el.value = maskDate(el.value); check(el, false); }
  if (el.dataset.native) { const box = $(`#f-${el.dataset.native}`); if (el.value) { box.value = fmtDate(el.value); check(box, true); } }
  if (e.target.id !== 'search') return;
  S.q = e.target.value;
  const r = route();
  $('#results').innerHTML = resultsHtml(r.id || 'all'); // only the list is redrawn, so typing is never interrupted
});
document.addEventListener('change', (e) => {
  const el = e.target;
  if (/_days_unit$/.test(el.name || '')) { const box = el.closest('.inline')?.querySelector('input'); if (box) check(box, false); }
  if (el.id === 'photo-in' && el.files?.[0]) { const files = [...el.files]; el.value = ''; lastAct = 'attachPhoto'; track('photo', { step: 'picked', count: files.length }); run(() => attachPhoto(...files)); }
  if (el.dataset.shop) run(async () => {
    const id = el.dataset.shop;
    if (pendingShopChanges.has(id)) return;
    lockShoppingRow(id, el.closest('.shop-row'));
    try { await toggleShop(id, el.checked); }
    finally { pendingShopChanges.delete(id); render(); }
  });
  if (el.closest('form.rule')) run(async () => { try { await saveOpenRule(); render(); } catch (err) { el.closest('form.rule').querySelector('.error').textContent = friendly(err); } });
});
// Ticking adds exactly the bought quantity to stock; un-ticking takes exactly that back and never leaves an empty item behind.
async function toggleShop(id, checked) {
  const x = S.shop.find((s) => s.id === id), i = x.item_id && item(x.item_id), n = num(x.quantity);
  if (checked) {
    if (i) { await api.update('items', i.id, { quantity: num(i.quantity) + n, running_out: false }); await api.update('shopping_entries', id, { checked: true }); }
    else { const made = await api.insert('items', { household_id: S.hh.id, name: x.name, quantity: n, unit: x.unit || '', date_type: 'none' }); await api.update('shopping_entries', id, { checked: true, item_id: made.id }); }
  } else {
    // An item that only exists because of this tick (made after the entry, nothing else filled in) is removed again.
    const bornHere = i && i.created_at > x.created_at && !i.due_date && !i.category_id && !i.notes && num(i.quantity) <= n;
    if (bornHere) { await api.update('shopping_entries', id, { checked: false, item_id: null }); await api.remove('items', i.id); }
    else if (i && num(i.quantity) - n <= 0) { await api.update('shopping_entries', id, { checked: false }); await api.update('items', i.id, { archived_at: new Date().toISOString(), archive_reason: 'used' }); }
    else { if (i) await api.update('items', i.id, { quantity: num(i.quantity) - n }); await api.update('shopping_entries', id, { checked: false }); }
  }
  await load('items', 'shop');
}
document.addEventListener('focusout', (e) => {
  const rule = e.target.dataset?.v;
  // Check the full ID on submit so a blur error cannot move the help toggle during a tap.
  if (rule && rule !== 'code') check(e.target, true);
});
// A snoozed reminder comes back on its own: redraw the two overview screens once a minute, never while something is being typed.
setInterval(() => { if (S.ready && ['home', 'alerts'].includes(route().name) && !$('#modal').innerHTML && document.activeElement?.tagName !== 'INPUT') render(); }, 60000);
window.addEventListener('hashchange', () => { render(); if (S.pendingTpl) run(async () => { await settleTemplate(); render(); }); });
window.addEventListener('online', () => { $('#offline').hidden = true; });
window.addEventListener('offline', () => { $('#offline').hidden = false; });

// ---------- Updates ----------
// The app is a website, so a new release arrives by itself the next time the app is opened. Two things are said to the user:
// (1) an app that has stayed open is running the old release: offer to load the new one;
// (2) after a new release has loaded: say once what is new. The texts come from version.json, in the user's language.
const newerVersion = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let n = 0; n < 3; n++) if ((x[n] || 0) !== (y[n] || 0)) return (x[n] || 0) > (y[n] || 0); return false; };
const kept = (store, key) => { try { return store.getItem(key); } catch { return null; } };
const keep = (store, key, value) => { try { store.setItem(key, value); } catch { /* private mode */ } };
const newsSince = (info, since) => (Array.isArray(info.log) ? info.log : []).filter((entry) => newerVersion(entry.version, since)).flatMap((entry) => entry[getLang()] || entry.en || []).slice(0, 8);
let versionCheckedAt = 0;
async function checkVersion(knownUser) {
  // Never on top of another dialog, the first-use tour, a recording or a waiting answer.
  if ($('#modal').childElementCount || S.onboardingStep !== null || recognizer || S.typing) return;
  versionCheckedAt = Date.now();
  let info;
  try { const r = await fetch('./version.json', { cache: 'no-store' }); if (!r.ok) return; info = await r.json(); } catch { return; }
  if (typeof info?.version !== 'string' || $('#modal').childElementCount) return;
  if (newerVersion(info.version, APP_VERSION)) {
    // Asked once per version in one sitting: "Later" and a reload that did not bring the new files both stop the question.
    if (kept(sessionStorage, 'ht-update-asked') === info.version) return;
    keep(sessionStorage, 'ht-update-asked', info.version);
    if (!(await notice({ title: t('updTitle', { v: info.version }), body: t('updBody'), head: t('newsHead'), lines: newsSince(info, APP_VERSION), ok: t('updNow'), cancel: t('updLater') }))) return;
    try { await (await navigator.serviceWorker?.getRegistration())?.update(); } catch { /* the reload below still asks the server */ }
    location.reload();
    return;
  }
  const seen = kept(localStorage, 'ht-version');
  if (seen === APP_VERSION) return;
  keep(localStorage, 'ht-version', APP_VERSION);
  if (!seen && !knownUser) return; // a new user has nothing to compare with
  const lines = newsSince(info, seen || '0');
  if (lines.length) await notice({ title: t('newsTitle', { v: APP_VERSION }), head: t('newsHead'), lines });
}
// An installed app can stay open for days: look again when it comes back to the front, at most every ten minutes.
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && S.ready && Date.now() - versionCheckedAt > 600_000) checkVersion(true); });

async function start() {
  const first = route(); S.arrivedAt = first.name === 'item' ? first.id : null;
  S.ready = false; render();
  await enter();
  if (S.arrivedAt && item(S.arrivedAt)) S.arrivedAt = null;
  const st = await api.settings(S.user.id).catch(() => null);
  if (st?.language && st.language !== getLang()) setLang(st.language);
  if (st?.date_format) setDateFormat(st.date_format);
  S.scope = st?.template_scope || null;
  S.pushOn = !MOCK_MODE && pushState() === 'available' && Boolean(await existingSubscription().catch(() => null));
  resumeOnboarding();
  S.ready = true; render();
  if (!localStorage.getItem('ht-first')) localStorage.setItem('ht-first', String(Date.now()));
  track('app_open', { push_on: Boolean(S.pushOn), items: S.items.length > 20 ? 'over_20' : S.items.length > 5 ? '6_to_20' : S.items.length ? '1_to_5' : 'none', members: S.hh?.role || '' });
  sendPushLog();
  $('#tour-heading')?.focus({ preventScroll: true });
}
(async () => {
  $('#offline').hidden = navigator.onLine;
  try {
    api = await createApi();
    S.user = await api.user(); // also finishes a return from Google (the ?code=… in the address)
    const back = takeGoogleReturn();
    const knownUser = Boolean(S.user) && !back.came;
    // A first sign-in with Google has no home yet: show the short tour once, as for a new guest.
    if (S.user && back.came && !back.error && back.asked === 'signin' && !(await api.households()).length) setOnboardingStep(0);
    if (S.user) await start(); else render();
    if (back.came && !back.error && back.asked === 'link' && S.user && !S.user.is_anonymous) toast(t('googleLinked'));
    const problem = back.error ? googleProblem(back.error, back.asked) : null;
    if (problem) await ask({ title: problem.title, body: problem.body, ok: t('ok') });
    checkVersion(knownUser);
  } catch (e) { console.error(e); $('#app').innerHTML = `<main class="page"><p class="empty">${esc(friendly(e))}</p><button class="btn pri" onclick="location.reload()">${t('retry')}</button></main>`; }
  if ('serviceWorker' in navigator && !MOCK_MODE) navigator.serviceWorker.register('./sw.js').catch(() => {});
})();
