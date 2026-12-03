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

export async function subscribeToPush(api, userId) {
  if (pushState() !== 'available') throw new Error('Notifications unavailable');
  // Request permission directly in the click flow, before waiting for the worker.
  if (await Notification.requestPermission() !== 'granted') return false;
  const registration = await navigator.serviceWorker.register('./sw.js');
  const active = registration.active ? registration : await navigator.serviceWorker.ready;
  const sub = await active.pushManager.getSubscription();
  const subscription = sub ?? await active.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: PUSH_PUBLIC_KEY });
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
