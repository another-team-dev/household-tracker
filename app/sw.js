// Keeps the app shell available offline. Network first, so a new version is used as soon as it is online;
// the cache is only the fallback. Data requests (Supabase) are never cached.
// Every file is checked with the server ("no-cache" / "reload") instead of trusting the browser's own copy:
// the host lets browsers keep files for ten minutes, and right after a release that mixed new and old files.
const CACHE_PREFIX = 'ht-shell-';
const CACHE = CACHE_PREFIX + 'v32';
const SHELL = ['./', './index.html', './styles.css', './js/app.js', './js/api.js', './js/push.js', './js/i18n.js', './js/i18n-ru.js', './js/config.js', './js/version.js', './manifest.webmanifest', './manifest.ko.webmanifest', './icons/icon.svg', './icons/google-g.png', './assets/seoul-milk-demo.jpg'];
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

self.addEventListener('push', (event) => {
  let data;
  try { data = event.data?.json(); } catch { return; }
  if (typeof data?.title !== 'string') return;
  const route = typeof data.route === 'string' && /^(shopping|item\/[a-f0-9-]{36})$/.test(data.route) ? data.route : 'alerts';
  const app = new URL('./', self.registration.scope);
  app.hash = '/' + route;
  // "Remind me later" buttons, only on an item's notification and only the two kinds this worker knows.
  const actions = !route.startsWith('item/') || !Array.isArray(data.actions) ? []
    : data.actions.filter((a) => a && LATER[a.action] && typeof a.title === 'string' && a.title).slice(0, 2).map((a) => ({ action: a.action, title: a.title.slice(0, 40) }));
  const options = {
    body: String(data.body || ''),
    icon: new URL('./icons/icon-192.png', self.registration.scope).href,
    tag: typeof data.tag === 'string' ? data.tag : undefined, data: { url: app.href },
  };
  // A shell that cannot show buttons must still show the reminder: try with the buttons, then without.
  event.waitUntil(self.registration.showNotification(data.title, { ...options, actions })
    .catch(() => self.registration.showNotification(data.title, options)));
});
// A button on the notification opens the item with "?later=…"; the app, which holds the sign-in, then puts the reminder off.
const LATER = { later5: '5', tomorrow: 'tomorrow' };
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const app = new URL(event.notification.data?.url || self.registration.scope);
  if (!app.href.startsWith(self.registration.scope)) return;
  if (LATER[event.action] && /^#\/item\/[a-f0-9-]{36}$/.test(app.hash)) app.hash += '?later=' + LATER[event.action];
  event.waitUntil((async () => {
    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const current = clients.find((c) => c.url.startsWith(self.registration.scope) && !new URL(c.url).searchParams.has('mock'));
    if (current) {
      const navigated = await current.navigate(app.href).catch(() => null);
      if (navigated) return navigated.focus();
    }
    await self.clients.openWindow(app.href);
  })());
});
