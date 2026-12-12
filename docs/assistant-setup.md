# Assistant setup (POSTECH GenAI)

The assistant turns a photo, a spoken sentence or a typed one into items. The app saves what it
finds at once, and every answer has **Undo**. It can also change existing items ("I opened the eye
drops yesterday"). The AI is POSTECH GenAI through its OpenAI-compatible API; the key stays on the
server side (your `.env` locally, Edge Function secrets on Supabase) and never reaches the browser.

**The real assistant is on in the public site** since 2026-12-06 (`LIVE_ASSISTANT = true` in
`app/js/config.js`), for the usability tests. The checks on Supabase passed on 2026-12-05; the
real-phone-photo check was skipped by decision. Set it back to `false` to show the prepared photo
and voice examples instead.

Whenever the real assistant is on, the chat shows a warning at the top: "The assistant is in test
mode and may make mistakes. Check what it saves." (`aiTestMode` in `app/js/i18n.js`).

## Where the assistant runs

| Address | Assistant | Data |
|---|---|---|
| public site | Supabase function, only when `LIVE_ASSISTANT = true`; otherwise the examples | Supabase |
| `localhost/?mock` | examples | in the page |
| `localhost/?mock&assistant` | fixed sample answers, no AI (UI tests) | in the page |
| `localhost/?mock&ai=local` | Deno server on your computer (`.env` key) | in the page |
| `localhost/?ai=local` | Deno server on your computer (`.env` key) | **Supabase** |
| `localhost/?ai=supabase` | **deployed Supabase function** | **Supabase** |

`localhost` means `http://127.0.0.1:8000/` from `python3 scripts/serve-local.py`. The `ai=` options
only work on localhost and accept only these fixed values.

## Run it on your computer

1. Copy `.env.example` to `.env` and put your POSTECH key after `AI_API_KEY=`. `.env` is git-ignored.
2. Terminal 1: `deno run --allow-net --allow-env --allow-read --env-file=.env supabase/functions/assistant/index.ts`
   (prints `Assistant is running on http://localhost:8787`). It listens on 127.0.0.1 only.
3. Terminal 2: `python3 scripts/serve-local.py`
4. Open `http://127.0.0.1:8000/?mock&ai=local`.

Korean step-by-step guide for Windows: `docs/guides/2026-12-03_api-ai_local-assistant-setup.md`.

## Deploy the function

1. Apply the migrations (the request budget is `20261203072919_assistant_request_budget.sql`).
2. Set the secrets. Type the key yourself; never commit it or paste it in chat:
   ```bash
   supabase secrets set AI_BASE_URL=https://genai.postech.ac.kr/agent/openai_compatible/a1/v1 AI_AUTH_HEADER=x-api-key AI_MODEL=gemini-3.8-flash
   ```
   ```bash
   supabase secrets set AI_API_KEY=<your POSTECH key>
   ```
   Do not set `PORT` on Supabase: it switches the function to local mode.
3. `supabase functions deploy assistant` (`verify_jwt = false` in `supabase/config.toml`; the
   function checks the session itself).

On Supabase the function:
- checks the session and that the user belongs to the household;
- loads the household's 80 most recently changed items and its categories from the database (the
  items the app sends are ignored there, so an answer can only update the user's own items);
- reserves one request from the daily budget (30 per user, 600 for the whole project since 13 Dec 2026, before that 12 and 100; photos count too);
- calls POSTECH and checks every field of the answer before returning it.

## Checks before turning it on

Use a test household, not real family data.

1. **Dates from real phone photos.** Take photos of real packages with a phone (milk, medicine,
   cosmetics, labels with and without a year, blurry ones). Send them from `?mock&ai=local` or
   `?ai=supabase`. For each, compare the saved name, date type and date with the package. A blurry
   date must lead to a question, not a guessed date. To use the phone's camera directly, connect an
   Android phone by USB and forward ports 8000 and 8787 in desktop Chrome (`chrome://inspect`).
2. **Saving to Supabase.** Open `?ai=local` (no `mock`), add by photo, voice and text, then check
   the rows in the Supabase table editor (`items`, and `categories` for new ones). Undo must remove
   added rows and restore changed fields.
3. **POSTECH from Supabase.** Deploy, then open `?ai=supabase` and send a short text. A normal
   reply means the Supabase servers can reach POSTECH. "The assistant could not answer (provider)"
   means they could not: the function logs show the reason (`AI service could not be reached`, or
   the status POSTECH answered).

When all three pass, set `LIVE_ASSISTANT = true` in `app/js/config.js` and publish.

## What is sent to POSTECH

The photo (shrunk to 1600 px), the message, up to 8 earlier chat lines, category names, the
recent items (name, category, quantity, unit, dates), the names on the shopping list that are not
bought yet, the reminders the Reminders screen shows (name, why, snoozed until) and the local time. The chat is kept only in the browser (the last 40 lines per user and home, without
photos) and is removed on sign-out; Undo works only on the screen where the change was saved.

The assistant can add items (`add`), change them (`update`), put things on the shopping list
(`shop`) and snooze or bring back reminders (`remind`, e.g. "snooze all my reminders until
tomorrow"). Names stay in the language the user wrote them in. Every change has Undo.

## Update, 13 Dec 2026
Since 11 Dec the assistant can also move an item to the archive (`archive`), tick a shopping entry as bought (`bought`) or as not needed (`crossed`), move an item to another category, and answer questions about the app itself. It never deletes. The full list of fields is in `docs/api/assistant.md`.
