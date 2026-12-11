---
title: Checklist: remind-later buttons on notifications
date: 2026-12-11
author: Antonina Chibisova
area: platform
type: test
status: draft
summary_en: Device checks for the notification buttons: they appear on Android, a tap snoozes and the push returns after five minutes; not run on a device, and needs the send-reminders function deployed.
related: [docs/implementation/2026-12-11_platform_notification-remind-later-buttons.md]
---

# Checklist: remind-later buttons on notifications

**한국어 요약:** 실제 기기에서 확인할 항목이다. `send-reminders` 함수를 배포한 뒤에만 버튼이 보인다. 아직 기기에서 확인하지 않았다.

Automated: `node tests/push.mjs`, `tests/e2e.py` 114/114. **Nothing below has been run on a device**, and it needs `supabase functions deploy send-reminders` first.

## Android Chrome (notifications turned on)
- [ ] Make a reminder fire in a minute or two (item → Change reminders → a reminder at an exact moment). The notification shows two buttons: "In 5 minutes" and "Tomorrow 09:00".
- [ ] Tap **In 5 minutes** with the app closed: the app opens on the item, shows "I will remind you again …" with Undo, and the item is not under "Needs attention".
- [ ] About 5–6 minutes later the notification arrives again.
- [ ] Tap **Tomorrow 09:00**: the item's screen says it comes back tomorrow at 09:00.
- [ ] Tap **Undo** right after: the item is back under "Needs attention".
- [ ] Tap the notification itself (not a button): the item opens, nothing is snoozed.
- [ ] With the app already open in the browser: a button tap switches to it and snoozes, without a second tab.

## Other devices
- [ ] Samsung Internet: buttons appear and work.
- [ ] Computer (Chrome): buttons appear and work.
- [ ] iPhone (app on the Home Screen): no buttons are expected; the notification opens the item as before.

## Languages
- [ ] Korean and Russian settings: button titles are "5분 뒤" / "내일 오전 9시" and "Через 5 минут" / "Завтра в 09:00".

## Purchase reminders
- [ ] A "time to buy" notification has no buttons and opens the shopping list.
