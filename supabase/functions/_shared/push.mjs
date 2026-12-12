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
  ru: ['Проверьте срок годности', 'Пора купить этот товар'],
};
// Buttons on the notification of an item: put the reminder off without opening the app first.
// The worker (app/sw.js) knows these two ids; the titles are in the language of the user's settings.
const LATER = {
  en: ['In 5 minutes', 'Tomorrow at 09:00'],
  ko: ['5분 뒤', '내일 오전 9시'],
  ru: ['Через 5 минут', 'Завтра в 09:00'],
};
export function notificationFor(row) {
  const purchase = row.event_kind === 'purchase', later = LATER[row.language] || LATER.en;
  return { title: row.title, body: (COPY[row.language] || COPY.en)[purchase ? 1 : 0],
    route: row.target, tag: row.source_key,
    ...(purchase ? {} : { actions: [{ action: 'later5', title: later[0] }, { action: 'tomorrow', title: later[1] }] }) };
}
