---
title: Remind-later buttons on phone notifications
date: 2026-12-11
author: Antonina Chibisova
area: platform
type: implementation
status: draft
summary_en: Item notifications carry In 5 minutes and Tomorrow 09:00 buttons; the worker turns a tap into ?later=… on the item address and the app snoozes with Undo.
related: [supabase/functions/_shared/push.mjs, app/sw.js, app/js/app.js, tests/push.mjs, tests/e2e.py, docs/decisions/2026-12-11_platform_notification-buttons-open-the-app.md]
---

# Remind-later buttons on phone notifications

**한국어 요약:** 물품 알림에 "5분 뒤", "내일 오전 9시" 버튼이 생긴다. 서버가 버튼 이름을 보내고, 서비스 워커가 누른 버튼을 주소의 `?later=…` 로 바꾸며, 앱이 알림을 미루고 "실행 취소"를 보여 준다.

## The three parts
1. **Server, `supabase/functions/_shared/push.mjs`:** `notificationFor()` adds `actions: [{ action: 'later5', title }, { action: 'tomorrow', title }]` to notifications about an item (not to purchase reminders). Titles in English, Korean or Russian.
2. **Worker, `app/sw.js`:**
   - `push`: keeps only known action ids with a text title (cut to 40 characters), at most two, and only when the notification is about one item.
   - `notificationclick`: for `later5` / `tomorrow` the opened address becomes `#/item/<id>?later=5` or `?later=tomorrow`. Any other tap opens the item as before.
   - Cache `v24`.
3. **App, `app/js/app.js`:** `render()` notices `later` on an item address, cleans the address with `history.replaceState`, and calls `laterFromNotification()`, which sets `snoozed_until` through the same `patchItem()` as "Remind me later" (message + Undo).

## What happens next
The item leaves "Needs attention" until that time. When the time comes, the every-minute job sends the push again (this already worked for snoozed items).

## Either deploy order is safe
- New worker, old server function: no `actions` in the push, so no buttons.
- New server function, old worker: the old worker ignores `actions`.
Buttons appear when both are live: merge (app) and `supabase functions deploy send-reminders`.

## Tests
- `node tests/push.mjs`: titles per language, no buttons on purchase reminders, taps open the right address, unknown ids and bad titles are dropped.
- `tests/e2e.py` (114 pass): `?later=5` and `?later=tomorrow` snooze, the address is cleaned, Undo works, an unknown value does nothing.
