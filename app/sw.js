// Keeps the app shell available offline. Network first, so a new version is used as soon as it is online;
// the cache is only the fallback. Data requests (Supabase) are never cached.
// Every file is checked with the server ("no-cache" / "reload") instead of trusting the browser's own copy:
// the host lets browsers keep files for ten minutes, and right after a release that mixed new and old files.
const CACHE_PREFIX = 'ht-shell-';
const CACHE = CACHE_PREFIX + 'v44';
const SHELL = ['./', './index.html', './styles.css', './js/app.js', './js/api.js', './js/push.js', './js/log.js', './js/textlogic.js', './js/errors.js', './js/unsent.js', './js/i18n.js', './js/i18n-ru.js', './js/config.js', './js/version.js', './manifest.webmanifest', './icons/badge-96.png', './manifest.ko.webmanifest', './icons/icon.svg', './icons/google-g.png', './assets/seoul-milk-demo.jpg'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((file) => new Request(file, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(e.request.url, { cache: 'no-cache' });
      if (response.ok) await cache.put(e.request, response.clone()).catch(() => {});
      return response;
    } catch {
      return await cache.match(e.request) || (e.request.mode === 'navigate' ? await cache.match('./index.html') : null) || Response.error();
    }
  })());
});

// What happened to each reminder on this device: kept only here (never sent anywhere, no item names),
// so that a reminder which was sent but never appeared can be traced. Settings → Notification log reads it.
const LOG = 'ht-push-log';
async function note(step, extra = {}) {
  try {
    const cache = await caches.open(LOG), key = new URL('./push-log.json', self.registration.scope).href;
    const old = await cache.match(key).then((r) => (r ? r.json() : [])).catch(() => []);
    const rows = [{ at: Date.now(), step, ...extra }, ...(Array.isArray(old) ? old : [])].slice(0, 30);
    await cache.put(key, new Response(JSON.stringify(rows), { headers: { 'content-type': 'application/json' } }));
  } catch { /* the log must never stop a reminder */ }
}
self.addEventListener('push', (event) => {
  event.waitUntil((async () => {
    let data;
    try { data = event.data?.json(); } catch { return note('unreadable'); }
    if (typeof data?.title !== 'string') return note('unreadable');
    const route = typeof data.route === 'string' && /^(shopping|item\/[a-f0-9-]{36})$/.test(data.route) ? data.route : 'alerts';
    const app = new URL('./', self.registration.scope);
    app.hash = '/' + route;
    // "Remind me later" buttons, only on an item's notification and only the two kinds this worker knows.
    const actions = !route.startsWith('item/') || !Array.isArray(data.actions) ? []
      : data.actions.filter((a) => a && LATER[a.action] && typeof a.title === 'string' && a.title).slice(0, 2).map((a) => ({ action: a.action, title: a.title.slice(0, 40) }));
    const options = {
      body: String(data.body || ''),
      icon: new URL('./icons/icon-192.png', self.registration.scope).href,
      // the small one-colour picture in the status bar; without it Android shows a white square
      badge: new URL('./icons/badge-96.png', self.registration.scope).href,
      tag: typeof data.tag === 'string' ? data.tag : undefined, data: { url: app.href },
    };
    const kind = route.startsWith('item/') ? 'item' : route;
    await note('received', { kind, permission: self.Notification?.permission || '' });
    // A shell that cannot show buttons must still show the reminder: try with the buttons, then without.
    let step = 'shown';
    try { await self.registration.showNotification(data.title, { ...options, actions }); } catch {
      step = 'shown_plain';
      try { await self.registration.showNotification(data.title, options); } catch (e) {
        return note('failed', { kind, error: `${e?.name || 'Error'}: ${String(e?.message || e).slice(0, 120)}` });
      }
    }
    // How many notifications the system lists right after: 0 here means it accepted the call and showed nothing.
    const listed = await Promise.resolve().then(() => self.registration.getNotifications()).then((all) => all.length).catch(() => null);
    await note(step, { kind, listed });
  })());
});
// A button on the notification opens the item with "?later=…"; the app, which holds the sign-in, then puts the reminder off.
const LATER = { later5: '5', tomorrow: 'tomorrow' };
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const app = new URL(event.notification.data?.url || self.registration.scope);
  if (!app.href.startsWith(self.registration.scope)) return;
  if (LATER[event.action] && /^#\/item\/[a-f0-9-]{36}$/.test(app.hash)) app.hash += '?later=' + LATER[event.action];
  event.waitUntil((async () => {
    await note('opened', event.action ? { action: event.action } : {});
    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const current = clients.find((c) => c.url.startsWith(self.registration.scope) && !new URL(c.url).searchParams.has('mock'));
    if (current) {
      const navigated = await current.navigate(app.href).catch(() => null);
      if (navigated) return navigated.focus();
    }
    await self.clients.openWindow(app.href);
  })());
});
