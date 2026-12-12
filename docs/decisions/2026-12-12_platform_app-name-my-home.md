---
title: The app is called My home (집기록 on Korean phones)
date: 2026-12-12
author: Antonina Chibisova
area: platform
type: decision
status: draft
summary_en: The installed app is named My home, and 집기록 when the phone's system language is Korean; the project keeps the name Household Tracker.
related: [app/manifest.webmanifest, app/manifest.ko.webmanifest, app/js/app.js, app/js/i18n.js, app/js/i18n-ru.js, docs/prompts/2026-12-12_platform_app-name-and-update-notice.md]
---

# The app is called My home (집기록 on Korean phones)

**한국어 요약:** 설치된 앱의 이름을 My home으로 정했습니다. 휴대폰 시스템 언어가 한국어이면 지금처럼 집기록입니다. 프로젝트와 저장소 이름은 Household Tracker 그대로입니다.

## Context
Until now the installed web app was called "Household Tracker · 집기록" (short name "집기록") on every phone, and the first screen said "Household Tracker" in English, "집기록" in Korean and "Домашний учёт" in Russian. With the Android app coming, one name was needed under the icon.

## Options
| | Option | Note |
|---|---|---|
| A | One name for everyone | Simple, but either English speakers get a Korean word or Korean speakers lose the name they know |
| B | Name by the phone's system language | Needs a second web manifest and a second set of Android strings |

## Decision (Antonina, 2026-12-12)
B. "My home" on every phone; "집기록" when the phone's system language is Korean. It applies to the Android app and to the web app installed from the browser.

## How
- Web: `manifest.webmanifest` (My home) and `manifest.ko.webmanifest` (집기록). At start `app.js` points the page's manifest link to the Korean file when `navigator.language` starts with `ko`. The choice follows the **phone's** language, not the language chosen inside the app.
- Inside the app the name follows the language chosen in the app: English and Russian "My home", Korean "집기록".
- Android: `android/names.json` in PR #24.

## Consequences
- People who installed the web app before keep the old name under the icon until they install it again (Chrome may refresh it by itself after some days; not checked).
- "My home" is also the default name of a user's home on the Home screen. Whether the two should differ is left to the design lead.
- Documents, the repository and the organization keep "Household Tracker".
