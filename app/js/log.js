// Counts of what works and what fails in the app, so the team can see where people get stuck.
// Never recorded: item names, anything typed or spoken, photos, the text of a reminder. Only short technical words and numbers.
// Settings → "Usage statistics" turns it off for this device.
const OFF_KEY = 'ht-stats';
const KIND = /^[a-z_]{1,30}$/, FIELD = /^[a-z_]{1,20}$/;
let sender = null, context = () => ({}), queue = [], timer = null;

export const statsOn = () => { try { return localStorage.getItem(OFF_KEY) !== 'off'; } catch { return true; } };
export function setStats(on) { try { on ? localStorage.removeItem(OFF_KEY) : localStorage.setItem(OFF_KEY, 'off'); } catch { /* private mode */ } if (!on) queue = []; }

// An error text can quote what the user wrote (a database error names the value). Everything in quotes or brackets is cut out.
export const tidy = (e) => String(e?.message || e || '').replace(/"[^"]*"|'[^']*'|`[^`]*`|\([^)]*\)|\[[^\]]*\]|\{[^}]*\}/g, '…').replace(/\s+/g, ' ').trim().slice(0, 120);

function clean(detail) {
  const out = {};
  for (const [key, value] of Object.entries(detail || {}).slice(0, 8)) {
    if (!FIELD.test(key)) continue;
    if (typeof value === 'number' && Number.isFinite(value)) out[key] = Math.round(value * 100) / 100;
    else if (typeof value === 'boolean') out[key] = value;
    else if (typeof value === 'string' && value) out[key] = value.slice(0, 120);
  }
  return out;
}

// send(events) stores a batch and may throw; info() gives what is the same for every event (version, language, browser).
export function startLog(send, info) { sender = send; context = info; }

export function track(kind, detail) {
  if (!statsOn() || !KIND.test(kind)) return;
  queue.push({ kind, detail: clean(detail) });
  if (queue.length > 60) queue.shift();
  clearTimeout(timer);
  timer = setTimeout(flush, queue.length >= 10 ? 0 : 6000);
}

export async function flush() {
  clearTimeout(timer);
  if (!sender || !queue.length) return 0;
  const batch = queue.splice(0, 20), same = context();
  try { await sender(batch.map((event) => ({ ...event, ...same }))); return batch.length; }
  catch { queue = [...batch, ...queue].slice(0, 60); return 0; } // kept for the next try; a count is never worth an error message
}
export const waiting = () => queue.length;
