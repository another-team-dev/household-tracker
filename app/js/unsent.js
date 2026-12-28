// Messages the assistant did not answer, kept on this device so that "Send again" works after the app is reopened.
// IndexedDB, not localStorage: photos are too big for localStorage. Nothing here is sent anywhere by itself.
const DB = 'ht-unsent', STORE = 'messages';
export const KEEP_MS = 7 * 864e5;

const open = () => new Promise((resolve, reject) => {
  const r = indexedDB.open(DB, 1);
  r.onupgradeneeded = () => r.result.createObjectStore(STORE);
  r.onsuccess = () => resolve(r.result);
  r.onerror = () => reject(r.error);
});
// Runs one step; without storage (private mode, no space) the button simply lasts until the page closes, as before.
async function step(mode, work) {
  let db;
  try {
    db = await open();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, mode), out = work(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(out?.result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  } catch (e) { console.warn('[unsent]', e); return undefined; } finally { db?.close(); }
}
export const keepUnsent = (id, value) => step('readwrite', (s) => s.put({ ...value, at: value.at || Date.now() }, id));
export const dropUnsent = (...ids) => step('readwrite', (s) => { ids.forEach((id) => s.delete(id)); });
export const dropAllUnsent = () => step('readwrite', (s) => { s.clear(); });
/** The kept messages by id. Those older than a week are removed. */
export async function readUnsent(now = Date.now()) {
  const found = {};
  await step('readwrite', (s) => {
    s.openCursor().onsuccess = (e) => {
      const c = e.target.result;
      if (!c) return;
      if (now - c.value.at > KEEP_MS) c.delete(); else found[c.key] = c.value;
      c.continue();
    };
  });
  return found;
}
