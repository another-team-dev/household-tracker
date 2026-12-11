---
title: Checklist: reminder time of a shopping entry
date: 2026-12-11
author: Antonina Chibisova
area: inventory
type: test
status: draft
summary_en: Hand checks for choosing and changing the reminder time of a shopping entry, including the phone's own date and time picker, which the automated tests do not cover.
related: [docs/implementation/2026-12-11_inventory_shopping-reminder-time.md]
---

# Checklist: reminder time of a shopping entry

**한국어 요약:** 장보기 항목의 구매 알림 시간을 고르고 바꾸는 기능을 휴대폰에서 확인하는 목록이다. 휴대폰의 날짜·시간 선택 창은 자동 테스트로 확인할 수 없다.

Automated: `tests/e2e.py` 138/138 (desktop Chromium, the time typed into the field). Not run on a phone.

## On a phone (Android Chrome, iPhone Safari)
- [ ] Shopping list → pencil on an entry → tick "Remind me to buy it": the date and time field appears, set to tomorrow 09:00.
- [ ] Tapping the field opens the phone's date and time picker; the chosen moment shows in the field.
- [ ] Save: the entry shows "Buy at …" with the chosen time. The Reminders tab lists it under "Upcoming shopping reminders".
- [ ] Pencil again: the saved time is in the field. Change it, save: the entry shows the new time. Undo brings the earlier time back.
- [ ] Choose a time that has passed: the dialog stays open and says why.
- [ ] Untick the checkbox, save: "Buy at …" is gone.
- [ ] Mark an item "Used up" → "Remind me to buy tomorrow at 09:00": the dialog opens with the checkbox ticked and tomorrow 09:00, and the time can be changed before adding.

## With notifications on
- [ ] Set the reminder a few minutes ahead: the "time to buy" notification arrives at about that time.

## Languages
- [ ] Korean and Russian: the checkbox, the field label and the error message are translated (**not checked by a native Korean speaker**).
