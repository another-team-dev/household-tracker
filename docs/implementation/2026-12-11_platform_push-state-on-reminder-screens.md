---
title: Phone notifications: state and Turn on button on the reminder screens
date: 2026-12-11
author: Antonina Chibisova
area: platform
type: implementation
status: draft
summary_en: The reminder settings screen and the Reminders tab now show whether this device gets phone notifications, with a Turn on button or a link to Settings.
related: [app/js/app.js, app/styles.css, app/js/i18n.js, app/js/i18n-ru.js, app/sw.js, tests/e2e.py, docs/web-push.md]
---

# Phone notifications: state and "Turn on" on the reminder screens

**한국어 요약:** 알림 설정 화면과 알림 탭에 이 기기의 푸시 알림 상태가 보인다. 꺼져 있으면 그 자리에서 "켜기"를 누를 수 있고, 차단됐거나 지원되지 않으면 이유와 설정 링크가 보인다.

## Why
Usability session 2 (2026-12-09): asked to get push notifications, the participant looked in **Change reminders**, then asked the assistant, and found the switch in Settings only after about three minutes and several hints (transcript 23:29–27:06). She suggested telling first-time users where to turn notifications on.

## What
The line "Check expiry and shopping reminders here. Phone notifications are managed in Settings." was plain text. It is replaced by a small status block, `pushNotice()`:

| State of this device | What is shown |
|---|---|
| Push possible, off | "Phone notifications are off on this device, so reminders show only inside the app." + **Turn on** |
| Push on | "Phone notifications are on for this device." + link **Settings** |
| Blocked in the browser | the existing "blocked" text + link **Settings** |
| Not supported (for example iPhone before adding to the Home Screen) | the existing "add the app to your Home Screen" text + link **Settings** |
| Not configured / local preview | the existing text + link **Settings** |

## Files touched
- `app/js/app.js`: new `pushNotice()`; used in `vReminders()` (Change reminders, Default reminders) and `vAlerts()` (Reminders tab). **Turn on** calls the existing `togglePush` action, so subscribing works exactly as in Settings.
- `app/styles.css`: `.notice.push-note`.
- `app/js/i18n.js`, `app/js/i18n-ru.js`: `pushIsOff`, `pushTurnOn`, `pushIsOn` (EN, KO, RU). `inAppNotice` is no longer used; it is left in place so translations are not lost if the team wants it back.
- `app/sw.js`: cache `v24`. `tests/e2e.py`: two checks.

## How to test
`python3 tests/e2e.py` covers the local-preview state. The other four states depend on the real browser permission and are in the checklist.
