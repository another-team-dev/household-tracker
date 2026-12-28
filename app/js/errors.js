// Which sentence explains an error. Returns the name of a text in i18n.js, or null when nothing fits.
// The person never sees a code: it stays in the console and in the usage statistics.
const NEEDS_SIGN_IN = /Sign in first|JWT|refresh token|not authenticated|session (missing|not found)|session_not_found/i;

/** An error of a normal action (the database, signing in, joining a home). */
export function errorText(message) {
  const m = String(message ?? '');
  if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return 'errOffline';
  if (/No household has this code/i.test(m)) return 'errCode';
  if (/household is full/i.test(m)) return 'errHomeFull';
  if (/at most \d+ households/i.test(m)) return 'errTooManyHomes';
  if (/Only an? (the )?owner|Only the owner/i.test(m)) return 'errOwnerOnly';
  if (/Anonymous sign-ins are disabled/i.test(m)) return 'errGuestOff';
  if (/provider is not enabled|Unsupported provider|Manual linking is disabled/i.test(m)) return 'errGoogleOff';
  if (/categories_name_idx|duplicate key/i.test(m)) return 'errDuplicateCategory';
  if (/rate limit|too many requests/i.test(m)) return 'errTooOften';
  if (NEEDS_SIGN_IN.test(m)) return 'errSession';
  if (/row-level security|permission denied|belongs to another household/i.test(m)) return 'errNoAccess';
  return null;
}

/** An answer of the assistant function: one of its short codes, or the longer text of the local server. */
export function assistantErrorText(message) {
  const m = String(message ?? '');
  if (/^provider_limit$|answered 429/.test(m)) return 'aiBusy';
  if (/^provider_timeout$|timed out|answered 504/.test(m)) return 'aiSlow';
  // The AI service refuses the key, is closed or broken, or is not set up: a second try rarely helps.
  if (/^(provider|provider_key|unavailable)$|answered (401|403|5\d\d)/.test(m)) return 'aiDown';
  if (/^session$/.test(m) || NEEDS_SIGN_IN.test(m)) return 'errSession';
  if (/^forbidden$/.test(m)) return 'errNoAccess';
  if (/^request$|image is too large|at most \d+ images|text is too long/.test(m)) return 'aiBadRequest';
  return null;
}
