# Household Tracker (My home, 집기록)

Tracks household items that expire (food, medicine, cosmetics, household chemicals)
or need regular replacement (filters, batteries), with an in-app AI assistant that adds
items from a photo, a voice message or text and answers questions about the stock.

Team project of CITE405 Human-Centered Design Studio (POSTECH), autumn 2026.
On the phone the app is called **My home** (**집기록** on Korean phones).

## Use the app

| | |
|---|---|
| In the browser | <https://another-team-dev.github.io/household-tracker/app/> |
| Android app (APK) | Download page: <https://another-team-dev.github.io/> · direct file: <https://another-team-dev.github.io/My-home.apk> |
| iPhone | Open the browser link in Safari, then Share → Add to Home Screen |

The Android app is the same web app opened without the browser's address bar. Android asks to allow installing from the browser the first time.
English, Korean and Russian are built in. Start as a guest, or open an existing home with its home ID.

## Repository layout

| Folder | What it is |
|---|---|
| `app/` | The new app: an installable web app (PWA). Plain HTML, CSS and JavaScript modules, no build step. `js/app.js` holds the screens and actions, `js/api.js` the data access (Supabase, or an in-memory stand-in when the address ends in `?mock`), `js/i18n.js` and `js/i18n-ru.js` the English, Korean and Russian interface. |
| `supabase/migrations/` | The database: tables and the access rules that keep each household's data private. |
| `supabase/functions/` | The AI assistant (POSTECH GenAI, photo, voice and text) and scheduled web push delivery. |
| `docs/` | The project's record: research, decisions, plans, meetings, prompts, bugs, tests and one page per screen, table and function. Start at [`docs/README.md`](docs/README.md) and [`docs/00-overview/`](docs/00-overview/). |
| `android/` | Settings from which the Android app is generated. The signing key is not in the repository. |
| `tests/` | Browser checks of the app, checks of the assistant's logic and of web push. |
| `scripts/` | The local server and the scripts that count and generate documents. |
| `CLAUDE.md`, `TEAM_GUIDE_v2.md` | The working rules: one branch and one pull request per task, a document for every task. |
| `apps-script/` | The original prototype, v1.3.3: a Google Apps Script web app (`Code.gs` server, `Index.html` client, data in Google Sheets). Imported unchanged as the baseline. |

## Deployment

Deploy the SQL migrations to Supabase before publishing the frontend on GitHub Pages.
GitHub Pages serves the static `app/` files. Supabase hosts the database and Edge Functions.

- [Web Push setup](docs/web-push.md) covers VAPID keys, the delivery schedule, and device verification.
- [Assistant setup](docs/assistant-setup.md) covers the POSTECH key, deployment and the checks before turning it on.

The browser configuration contains only publishable values. Keep the AI key,
the VAPID private key, and the push scheduler token in server-side secrets.

## Running the app locally

From the repository root, start the local server:

```sh
python3 scripts/serve-local.py
```

Reload the page after edits to fetch the latest files.

Then open `http://127.0.0.1:8000/preview/?mock` to try it with throw-away data that lives only in the page,
or `http://127.0.0.1:8000/preview/` to use the real database.

Add `&assistant` to the mock URL to try the assistant with fixed sample answers, or `&ai=local` to use the real AI through the assistant server on your computer. See `docs/assistant-setup.md`.

## Local checks

With the local server running, install Playwright and its Chromium browser to run the browser checks.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/e2e.py
python3 tests/pilot_e2e.py
node tests/push.mjs
node --test tests/log.test.mjs tests/textlogic.test.mjs tests/errors.test.mjs
node --test tests/assistant_logic.test.mjs
```

Set `HT_BROWSER_CHANNEL=chrome` to use an installed Chrome browser or
`HT_SCREENSHOTS=/path/to/folder` to save the layouts checked by the pilot suite.
