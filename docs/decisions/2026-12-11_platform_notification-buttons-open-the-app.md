---
title: Notification buttons put the reminder off by opening the app
date: 2026-12-11
author: Antonina Chibisova
area: platform
type: decision
status: draft
summary_en: The two remind-later buttons on a push notification open the app at the item with ?later=…, and the signed-in app does the snooze; the service worker itself never writes to the database.
related: [app/sw.js, app/js/app.js, supabase/functions/_shared/push.mjs, docs/web-push.md]
---

# Notification buttons put the reminder off by opening the app

**한국어 요약:** 푸시 알림에 "5분 뒤", "내일 오전 9시" 버튼을 붙인다. 버튼을 누르면 앱이 해당 물품 화면으로 열리고(`?later=…`), 로그인된 앱이 알림을 미룬다. 서비스 워커는 데이터베이스에 직접 쓰지 않는다.

## Context
- Usability session 2 (2026-12-09): "you are busy now, you want it to push you again in 5 minutes". Tapping the notification opens the item, and the participant did not find "Remind me later" there; she changed the reminder's time instead (the same happened in the pilot).
- Use case UC-02 (November) already planned quick actions when a notification is tapped: Used up / Replaced / Snooze / Edit date. Those exist on the item screen today; what is missing is a way to snooze **from the notification itself**.
- The server already sends a new push when `snoozed_until` passes (`claim_push_reminders`), and the job runs every minute. So "in 5 minutes" needs no new server logic, only the buttons.

## Options
1. **The button opens the app at `#/item/<id>?later=5`; the app snoozes.** Chosen.
2. The service worker calls Supabase itself, without opening the app. The worker has no sign-in: it would need the session copied into storage it can read, or a signed one-time token inside every push and a new server function to accept it. More moving parts and a new way to change data without a sign-in.
3. No buttons; make "Remind me later" more visible on the item screen. Helps, but still needs several taps.

## Decision
- Option 1, with two buttons (Android shows at most two): **In 5 minutes** and **Tomorrow 09:00**. They are the first and the most used choices of "Remind me later".
- Button titles come from the server in the language of the user's settings (`_shared/push.mjs`); the worker accepts only the ids `later5` and `tomorrow`, only on a notification about one item.
- The app accepts only `later=5` and `later=tomorrow`, removes it from the address at once, and shows the usual message with **Undo**.

## Consequences
- Tapping a button brings the app to the front for a moment. Not silent, but the user sees what happened and can undo.
- **iPhone and iPad do not show notification buttons** for web apps. There the notification opens the item as before.
- A link that ends in `?later=5` puts that item's reminder off for whoever opens it while signed in to that home. It can only delay a reminder (never delete or change an item), needs the item's id, and shows Undo. Accepted.
- Purchase reminders ("time to buy") get no buttons yet.
- Not built from UC-02: one grouped notification when several items are due on the same day.
