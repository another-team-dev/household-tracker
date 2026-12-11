---
title: Shopping list: choose and change when to be reminded to buy
date: 2026-12-11
author: Antonina Chibisova
area: inventory
type: implementation
status: draft
summary_en: The shopping entry dialog now has a date-and-time field under the reminder checkbox, so the reminder to buy is no longer fixed at tomorrow 09:00 and can be changed later.
related: [app/js/app.js, app/js/i18n.js, app/js/i18n-ru.js, app/sw.js, tests/e2e.py]
---

# Shopping list: choose and change when to be reminded to buy

**한국어 요약:** 장보기 항목을 편집할 때 "구매 알림 받기" 아래에 날짜와 시간을 고르는 칸이 생겼다. 이전에는 내일 오전 9시로 고정이었고 바꿀 수 없었다.

## Why
- Usability session 2 (2026-12-09): the participant wanted the reminder to buy milk at another time, opened the shopping list and found no way to change it ("maybe it would be better if I can change it in here", ease 4 of 7).
- Before this change the dialog had only a checkbox. Switching it on always meant tomorrow at 09:00; an entry that already had a reminder showed "Buy at …" as fixed text.

## What
In the dialog for a shopping entry (the pencil on the shopping list, and "Buy again?" after an item is used up):
- the checkbox now reads **Remind me to buy it**;
- when it is on, a **Date and time** field appears. It starts at tomorrow 09:00, or at the time already saved, and can be set to any moment that is still ahead;
- a time in the past is refused with a message next to the field;
- switching the checkbox off removes the reminder, as before.

Saving shows the usual message with Undo, which puts the earlier time back.

## Files touched
- `app/js/app.js`, `shopDialog()`: the `#shop-when` block with a `datetime-local` input, shown or hidden with the checkbox; on save the chosen moment goes into `purchase_remind_at`.
- `app/js/i18n.js`, `app/js/i18n-ru.js`: `purchaseRemind`, `errFutureTime` (EN, KO, RU).
- `app/sw.js`: cache `v26`.
- `tests/e2e.py`: eight checks.

No database or server change: `purchase_remind_at` already holds any moment, and the push job already sends at that moment.

## Not changed
- Adding from the text box at the top of the shopping list still makes an entry without a reminder; the reminder is set through the pencil.
- The assistant can already move such a reminder ("remind me to buy milk on Saturday morning").

## How to test
`python3 tests/e2e.py` (138 pass) and `python3 tests/pilot_e2e.py`. By hand: see the checklist.
