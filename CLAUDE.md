# Household Tracker (집기록): rules for Claude

Read this first in every session. It replaces the starter-kit version printed in `TEAM_GUIDE_v2.md`, which described the old Apps Script layout.

## What this repository is
An installable web app (PWA) that tracks household items that expire or need replacing, with an AI assistant for adding items by photo, voice or text. Four teammates work here; some are new to Git.

| Path | What it is |
|---|---|
| `app/` | The app. Plain HTML, CSS and JavaScript modules, no build step. `js/app.js` screens and actions, `js/api.js` data access (Supabase, or in-memory with `?mock`), `js/i18n.js` + `js/i18n-ru.js` English, Korean, Russian. |
| `supabase/migrations/` | Database tables and row-level security. |
| `supabase/functions/` | `assistant` (AI) and `send-reminders` (web push). |
| `tests/` | `e2e.py`, `pilot_e2e.py` (Playwright), `assistant_logic.test.mjs`, `push.mjs` (Node). |
| `apps-script/` | The old prototype v1.3.3. A baseline: never edit it. |
| `docs/` | The project record. Start at `docs/README.md`. |

Work areas: `platform` | `inventory` | `api-ai` | `design` | `team` (research, meetings, anything across areas).

## Before you change code
1. Work on a branch, never on `main`. One task = one branch = one pull request.
2. Pull the latest `main` first. Long-lived branches conflicted on 5 Dec and 11 Dec (see `docs/guides/branch-and-pr-workflow.md`).
3. Read the document for the part you touch: `docs/architecture/`, `docs/data-model/`, `docs/api/`, `docs/design/screens/`.

## Rules that the code depends on
- **Three languages.** A new or changed string goes into `app/js/i18n.js` (English and Korean) and `app/js/i18n-ru.js` (Russian).
- **Button names in the assistant guide.** `supabase/functions/assistant/app_guide.js` repeats screen and button names; a unit test fails when they differ from the i18n files. Update both.
- **Two back ends.** A new method in `api.js` goes into the Supabase implementation and the mock implementation.
- **Due date in two places.** The rule lives in SQL (`items.due_date`) and in `derive()` of the mock.
- **Migrations.** Never edit an applied migration; add a new file. Enable row-level security and grant access explicitly on every new table. Apply migrations to Supabase before the frontend is published.
- **Service worker.** When a shell file changes, raise the cache version in `app/sw.js`; add new shell files to `SHELL`.
- **Release notes.** A release that users should hear about raises the version in `app/js/version.js` and `app/version.json` together (a check in `tests/e2e.py` compares them) and adds an entry to `log` in `version.json` with the notes in English, Korean and Russian. The app shows them once after the update. See `docs/guides/2026-12-12_platform_announcing-a-release.md`.
- **The assistant never deletes.** It may add, update, archive and tick; the server checks every id against the household.

## Checks to run
```sh
python3 scripts/serve-local.py            # in another terminal
python3 tests/e2e.py && python3 tests/pilot_e2e.py
node --test tests/assistant_logic.test.mjs && node tests/push.mjs && node --test tests/log.test.mjs tests/textlogic.test.mjs tests/errors.test.mjs
```
Say exactly which checks you ran. Never write "tested" for something that was not run. Real phones, real speech, the real AI model and real push delivery are not covered by these checks: list them for the human.

## Documentation is part of every task
Write the documents while you work, from facts in the conversation and the code. Never invent facts. Mark anything uncertain `TO VERIFY`.

| When | File |
|---|---|
| Start of a task | `docs/prompts/YYYY-MM-DD_<area>_<topic>.md`: the request quoted exactly, goal, constraints |
| Bigger than a small fix | `docs/plans/…` first, then wait for approval |
| Each decision | `docs/decisions/…`: context, options, decision, consequences |
| Each error solved | `docs/bugs/…`: symptom, cause (confirmed or suspected), fix, how verified |
| Each feature or fix | `docs/implementation/…` |
| End of the task | `docs/tests/…` (what a human must check), `docs/sessions/…`, `docs/members/<name>/YYYY-MM-DD_daily-log.md` |
| A table, function or screen changed | update its page in `docs/data-model/`, `docs/api/`, `docs/design/screens/` |

Every `.md` file starts with this header:
```
---
title: short clear title
date: YYYY-MM-DD
author: name
area: platform | inventory | api-ai | design | team
type: prompt | plan | decision | session | implementation | bug | test | api | meeting | research | guide
status: draft | final
summary_en: one English sentence
related: [paths of related files]
---
```
- Body in Korean, technical terms in English. A teammate who does not write Korean may write in English with a short Korean summary at the top.
- One topic per file, at least five meaningful lines. No empty, duplicate or padding files.
- A document written after the fact says so: `date` is the day it was written, `event_date` the day it happened, and the first lines name the sources.
- Generated fact sheets are produced by scripts, not written by hand: `python3 scripts/gen_history_docs.py .` (`docs/commits/`, `docs/pull-requests/`) and `python3 scripts/gen_code_docs.py .` (`docs/design/screens/`, `docs/api/client/`, `docs/prototype/operations/`, `docs/data-model/migrations/`). Both read `origin/main`. Do not edit their output by hand; add explanations in `docs/implementation/` instead, and re-run the scripts after a merge.

## Privacy and secrets
This repository is public.
- Never write secrets anywhere: AI keys, the VAPID private key, the push scheduler token, OAuth client secrets, database passwords. Use the secret's name only. `app/js/config.js` holds publishable values only.
- Never write e-mail addresses, account IDs, invitation or meeting links, or anything that identifies an interview or test participant. Participants are `P-01`, `P-02`, and so on. See `docs/guides/privacy-checklist-for-docs.md`.

## Before the final reply
Run `python3 scripts/count_docs.py`, report the markdown count, push the branch, and tell the user to open a pull request. Never merge into `main` yourself and never force-push.
