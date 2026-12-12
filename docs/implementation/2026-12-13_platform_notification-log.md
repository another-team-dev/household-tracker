---
title: A log of reminders on the device (Settings → Notification log)
date: 2026-12-13
author: Antonina Chibisova
area: platform
type: implementation
status: final
summary_en: The service worker now records what happened to each reminder on the device (received, shown, shown without buttons, failed, tapped), and Settings shows the last 30 entries as text that can be copied.
related: [docs/bugs/2026-12-13_platform_push-in-android-app-and-samsung-internet.md, app/sw.js, app/js/app.js, tests/push.mjs]
---

# A log of reminders on the device (Settings → Notification log)

**한국어 요약:** 서버는 알림을 보냈는데 휴대폰에 안 뜨는 문제의 위치를 찾기 위해, 기기가 알림을 받았는지와 어떻게 표시했는지를 그 기기 안에만 기록합니다. 설정 → 알림 기록에서 최근 30건을 글로 보고 복사할 수 있습니다. 물품 이름은 기록하지 않고 서버로 보내지도 않습니다. 버전 1.1.1.

## Why
On 13 Dec a reminder was sent by the server and accepted by the push service, and did not appear on the phone (installed Android app on Samsung Internet). From the server nothing more can be seen. The step that fails is on the phone: the message does not arrive, or it arrives and cannot be shown, or the system accepts it and shows nothing.

## What it records
The service worker (`app/sw.js`) writes one line per step into its own cache storage (`ht-push-log`), newest first, at most 30:

| Step | Meaning |
|---|---|
| received | The push message reached this device. Also stores the notification permission at that moment |
| shown | The notification was shown with the "remind me later" buttons |
| shown_plain | Showing with buttons was refused; it was shown without them |
| failed | It could not be shown; the error name and message are stored |
| opened | The person tapped the notification |
| unreadable | A message arrived that the worker could not read |

After "shown" the worker asks the system how many notifications it lists. "on screen: 0" means the system accepted the call and displayed nothing.

Only the kind of reminder is stored (item, shopping, general). No item names, no text of the reminder. Nothing is sent to the server.

## What the person sees
Settings → Reminders → **Notification log**. A dialog with one line about the device (browser and version, installed app or browser tab, permission, whether notifications are on, app version) and the entries. "Copy" puts the text on the clipboard, to send to the team.

## How to read it
| The log says | The fault is |
|---|---|
| nothing after a reminder was due | between the push service and the browser: battery saving, the browser not running in the background, an old subscription |
| received, then failed | the shell refuses the notification; the error says why |
| received, shown, on screen: 0 | the system hides it: notification category off, do-not-disturb, or the installed app's hand-over |
| received, shown, on screen: 1 or more | it was displayed; look in the notification shade |

## Checks
- `node tests/push.mjs`: the log after a normal reminder, after a refused one, after one that cannot be shown, after an unreadable message; no item name in the log.
- Browser suites `tests/e2e.py` (176 checks) and `tests/pilot_e2e.py` pass.
- Tried in a local browser in Russian: the dialog opens and lists the entries.
- [ ] On the phone: ask for a reminder in 5 minutes, then read the log (installed app, Samsung Internet, Chrome).

## Version
1.1.1, cache `v34`. The update note also names the notification fixes of #31. Someone who comes from 1.0.0 sees the notes of both releases, eight lines at most.

## Update, 13 Dec: steps also go to the usage statistics

From version 1.1.2 the steps of this log (step, kind of reminder, number listed, time; no names or texts) are also added to the usage statistics when the app is opened, unless the user turned the statistics off. See `docs/implementation/2026-12-13_platform_usage-statistics.md`.

**한국어:** 1.1.2부터 이 기록의 단계(이름·내용 제외)는 앱을 열 때 사용 통계에도 추가됩니다. 사용자가 통계를 끄면 보내지 않습니다.
