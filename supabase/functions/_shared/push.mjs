// Only recognized push services. Never follow a redirect from a stored subscription.
const allowed = new Set([
  'fcm.googleapis.com', 'updates.push.services.mozilla.com', 'web.push.apple.com',
  'webpush.push.apple.com', 'notify.windows.com',
]);
export function validPushEndpoint(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.port && !url.username && !url.password && !url.hash &&
      (allowed.has(url.hostname) || /^(?:[a-z0-9-]+\.)+push\.apple\.com$/.test(url.hostname) ||
        /^(?:[a-z0-9-]+\.)+notify\.windows\.com$/.test(url.hostname));
  } catch { return false; }
}
const COPY = {
  en: ['Time to check this item', 'Time to buy this item'],
  ko: ['물품 기한을 확인해 주세요', '장보기 목록을 확인해 주세요'],
  ru: ['Проверьте срок хранения', 'Пора купить этот товар'],
};
export function notificationFor(row) {
  return { title: row.title, body: (COPY[row.language] || COPY.en)[row.event_kind === 'purchase' ? 1 : 0],
    route: row.target, tag: row.source_key };
}
