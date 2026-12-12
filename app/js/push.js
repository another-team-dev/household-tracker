import { PUSH_PUBLIC_KEY } from './config.js';

export function pushState() {
  if (!PUSH_PUBLIC_KEY) return 'unconfigured';
  if (!window.isSecureContext || !('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return 'unsupported';
  return Notification.permission === 'denied' ? 'blocked' : 'available';
}

export async function existingSubscription() {
  if (!('serviceWorker' in navigator)) return null;
  return (await navigator.serviceWorker.getRegistration())?.pushManager?.getSubscription() ?? null;
}

// Some shells never answer the permission request (seen in the Android app when it runs on Samsung Internet):
// the promise stays pending and the screen would wait for ever. After this long we give up and say so.
export const PUSH_WAIT_MS = 30000;
const answered = (promise, wait) => Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(Object.assign(new Error('No answer to the notification request'), { code: 'push_timeout' })), wait))]);

export async function subscribeToPush(api, userId, wait = PUSH_WAIT_MS) {
  if (pushState() !== 'available') throw new Error('Notifications unavailable');
  // Request permission directly in the click flow, before waiting for the worker.
  if (await answered(Notification.requestPermission(), wait) !== 'granted') return false;
  const registration = await navigator.serviceWorker.register('./sw.js');
  const active = registration.active ? registration : await answered(navigator.serviceWorker.ready, wait);
  const sub = await active.pushManager.getSubscription();
  const subscription = sub ?? await answered(active.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: PUSH_PUBLIC_KEY }), wait);
  const { endpoint, keys } = subscription.toJSON();
  try {
    await api.savePushSubscription({ user_id: userId, endpoint, p256dh: keys.p256dh, auth_key: keys.auth });
  } catch (error) {
    if (!sub) await subscription.unsubscribe();
    throw error;
  }
  return true;
}

export async function unsubscribeFromPush(api, userId) {
  const sub = await existingSubscription();
  if (!sub) return;
  // Disable on this browser even if the deletion request cannot reach Supabase.
  await sub.unsubscribe();
  await api.removePushSubscription(userId, sub.endpoint);
}
