// Small pieces of text logic that are easier to test apart from the screen.

const words = (text) => String(text || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(' ').filter(Boolean);

// Speech recognition on Android often gives the whole speech again in each new result, with small corrections
// ("2028 11" becomes "2028 11/15", a first word disappears). A piece is dropped when the next piece says the same
// thing again: after skipping up to two words on either side, at least 80% of the earlier piece's words come back in order.
function repeats(earlier, later) {
  const a = words(earlier), b = words(later);
  if (a.length < 3 || b.length < a.length * 0.8) return a.length > 0 && b.join(' ').startsWith(a.join(' '));
  for (let skipA = 0; skipA <= 2; skipA++) for (let skipB = 0; skipB <= 2; skipB++) {
    let same = 0;
    while (skipA + same < a.length && skipB + same < b.length && a[skipA + same] === b[skipB + same]) same++;
    if (same >= 3 && same >= (a.length - skipA) * 0.8) return true;
  }
  return false;
}
export function joinHeard(parts) {
  const said = parts.map((p) => String(p || '').trim()).filter(Boolean);
  return said.filter((piece, n) => !said.slice(n + 1).some((later) => repeats(piece, later))).join(' ').replace(/\s+/g, ' ').trim();
}

// Is this item what the assistant's question is about? Names change their endings inside a sentence
// (Russian cases, Korean particles), so words are compared by their beginning. A word counts only if no other
// item of the same message has it: "face" does not tell a face tonic from a face serum. Short words are skipped
// unless the name has no longer ones. When in doubt the answer is yes, and the dates wait.
export function mentioned(name, question, others = []) {
  const stem = (w) => (w.length <= 3 ? w : w.slice(0, Math.max(3, w.length - 2)));
  const asked = words(question), all = words(name), long = all.filter((w) => w.length >= 4), own = long.length ? long : all;
  if (!own.length || !asked.length) return false;
  const shared = new Set(others.filter((o) => o !== name).flatMap(words));
  const telling = own.filter((w) => !shared.has(w));
  return (telling.length ? telling : own).some((w) => asked.some((q) => q.startsWith(stem(w))));
}
