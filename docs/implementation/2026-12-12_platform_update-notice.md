---
title: A notice inside the app when it has been updated
date: 2026-12-12
author: Antonina Chibisova
area: platform
type: implementation
status: draft
summary_en: The app reads version.json: an app left open offers to load a newer release, and after an update it says once what is new, in the user's language.
related: [app/js/app.js, app/js/version.js, app/version.json, app/sw.js, tests/e2e.py, docs/guides/2026-12-12_platform_announcing-a-release.md]
---

# A notice inside the app when it has been updated

**한국어 요약:** 앱이 `version.json`을 읽어 두 가지를 알려 줍니다. (1) 열어 둔 앱이 옛 버전이면 "새 버전이 준비됐어요 → 지금 업데이트", (2) 업데이트된 뒤 한 번 "새로운 내용" 목록. 문구는 사용자의 앱 언어로 나옵니다. Antonina의 StudyPath 앱의 방식을 따랐습니다.

## Where the idea comes from
Antonina's StudyPath app (a packaged Android app) asks its website for `version.json` at start. If the site has a newer version, it shows a pop-up with "what's new" and a button that opens the download page.

## What is different here
Household Tracker is a website, also inside the Android shell, so a new release arrives by itself the next time the app is opened. Nothing has to be downloaded. Two moments are left where the user should hear from us:

| Moment | What the user sees |
|---|---|
| The app has stayed open (installed apps stay in memory for days) and a newer release is on the server | "Version X is ready", the notes, **Update now** (reloads) and **Later** |
| A newer release has just loaded | Once: "The app was updated to version X" and what is new |

A new user sees neither.

## How it works
- `app/js/version.js`: `APP_VERSION`, the version of the code that is running.
- `app/version.json`: the newest version and a `log` with notes in English, Korean and Russian. Always fetched from the server, never from a cache.
- `checkVersion()` in `app.js` runs at start, and when the app comes back to the front (at most every ten minutes).
  - Server version higher than `APP_VERSION` → the offer. Asked once per version in one sitting (`sessionStorage`), so "Later" is respected, and a reload that for some reason brings the old files does not ask in a loop.
  - Otherwise, if the version remembered on this device (`localStorage`, key `ht-version`) is lower than `APP_VERSION` → the "what is new" notice with the notes of all versions in between, then the new version is remembered.
- It never opens on top of another dialog, the first-use tour, a voice recording or a waiting assistant answer.
- Settings show "Version X" (it showed a fixed "Preview · November 2026" before).
- Service worker cache `v30`; `version.js` and the Korean manifest are in `SHELL`.

## First release with this
Version 1.1.0. Everyone who used the app before sees the notes of 1.1.0 once (the changes of 11–12 Dec).

## How it was verified
`tests/e2e.py`, 176 of 176 (12 new): the two version files agree; no notice for a new user; "what is new" once for a returning user, not repeated; the offer for a newer server version with its notes; "Later" not repeated; "Update now" reloads and does not ask again; manifest by system language. `tests/pilot_e2e.py`, `tests/assistant_logic.test.mjs` (29), `tests/push.mjs` pass. Screenshots at 390 px in Russian looked at.
**Not checked:** a real phone, the installed web app and the Android app; whether Chrome renames an already installed web app.

## Limits
- The notes are written by hand for each release; a release without a new version number is not announced.
- No push notification is sent about an update; the notice appears when the app is opened.
