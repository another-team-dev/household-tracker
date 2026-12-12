---
title: 3C review, round 2 — the app after the redesign (Consistency, Clarity, Control)
date: 2026-12-13
author: Antonina Chibisova
area: design
type: implementation
status: final
summary_en: Second 3C review, on the app as it is on 13 Dec (version 1.1.4), 30 screens and dialogs in English, Korean and Russian. Two plain inconsistencies were fixed (the look of "Remind me later", three section labels in capitals), one gap in Control reported during the review (no way to undo while the "buy again?" question is open), and the order of Settings was changed on Antonina's decision. Eleven findings that would change how a screen looks or behaves are listed for the team and were not changed. The five rules of round 1 still hold, with one exception noted.
related: [docs/ux-3c-review.md, docs/implementation/2026-11-29_design_three-c-review-round.md, docs/plans/2026-12-12_team_findings-for-further-research.md, docs/research/findings/README.md, app/js/app.js, app/js/i18n.js, app/js/i18n-ru.js]
---

# 3C review, round 2 — the app after the redesign

**한국어 요약:** 11월 29일의 3C 검토(일관성, 명확성, 제어)는 12월 3일 리디자인 이전 화면이 대상이었습니다. 이번에는 현재 앱(1.1.4)의 화면과 대화상자 30개를 영어·한국어·러시아어로 다시 보았습니다. 명백한 불일치 2건("나중에 다시 알림" 버튼 모양, 대문자로 쓴 구역 이름 3개)과, 검토 중 보고된 2건("다시 살까요?" 질문에 되돌리기 추가, 설정 순서 변경 — Antonina 결정)을 고쳤습니다. 화면의 모양이나 동작을 바꾸게 되는 11건은 고치지 않고 팀이 결정하도록 표로 남겼습니다. 1차 검토의 규칙 5개는 한 가지 예외를 빼고 지켜지고 있습니다. 한국어 화면은 자동 검사와 일부 화면만 눈으로 확인했으므로 한국어 문장은 한국어 사용자가 한 번 읽어 주세요.

## Why again

The first review (`docs/ux-3c-review.md`, 29 Nov) looked at 15 screens of the app before the redesign of 3 Dec.
Since then the app got a new look, a first-use tour, the typed assistant with photo and voice, the shopping list, "remind me later" from a notification, the update notice, usage statistics, the test notification and the notification log.
`docs/plans/2026-12-12_team_findings-for-further-research.md` says the review should be repeated. This is that repeat.

## How it was done

1. A script opened the app in a phone-size window (390 × 844) with sample data and took pictures of 30 screens and dialogs in each of the three languages.
2. For every screen the script also saved the text and looked for text that is cut off or runs off the screen.
3. The English and Russian pictures were looked at screen by screen; of the Korean ones, a part. Korean and Russian were compared with English by the script: no English text left in them, no screen much taller than the English one.
4. Each screen was checked against the three questions and against the five rules of round 1.
5. The code was read where a picture raised a question (which style a button has, whether an action offers Undo).

Rule for this round, set by Antonina: only plain inconsistencies are fixed (different names for one button, typing mistakes, the same element looking different). Anything that changes how a screen looks or behaves is written down for the team. How a screen changes is the design lead's decision.

Screens covered: welcome, the four tour steps, Home (empty and filled), new item (short, with More details, with errors), edit item, All items, item, Reminders tab, reminder settings of an item, shopping list, Assistant (demo and typed), Settings, Customize Home, Categories, Archive; dialogs: remind later, delete forever, date format, notification log, update notice; the Undo bar.

## The five rules of round 1 — do they still hold?

| Rule | Now |
|---|---|
| 1. One blue filled button per screen; others outlined; grey only for Cancel in dialogs; red only for what cannot be undone | Holds for blue, grey and red. A fourth look has appeared: light-blue filled ("+ New category", "+ Add a reminder"). See T3. "Sign out" is red although signing in again is possible. See T6. |
| 2. Reversible = do it and offer Undo. Irreversible = ask first | Holds. Archive, shopping entries, categories, reminders, chat changes: Undo. Delete forever, empty the archive, guest sign-out: asked first with a warning. |
| 3. × closes, the bin deletes, › opens | Holds. |
| 4. The back button always says "Back" | Holds on every screen except the item form, which says "Cancel" because it can drop typed text (it asks before doing so). Kept. |
| 5. A setting shows its current value; a choice of two or three is a switch | Holds: language switch, date format with today's date, the statistics switch. |

## Fixed in this round

| # | 3C | Finding | Where | Fix |
|---|---|---|---|---|
| F1 | Consistency | "Remind me later" is an outlined button on the Reminders tab and plain text without a border on the item screen. Same action, two looks; on the item screen it does not look like a button. Related to `pilot-03` and `session2-03` (people did not find "remind later"). | Item | The item screen uses the same outlined button. |
| F2 | Consistency | Three section labels are typed in capitals ("SHOWN", "HIDDEN", "COMING BACK LATER"; in Russian too), all other section labels are in sentence case ("App preferences", "Reminders"). | Customize Home, Reminders tab | Sentence case in English and Russian. Korean has no capitals. |
| F3 | Control | After "Used up" (or "Used one" on the last piece) a large question "buy again?" opens, and the Undo bar comes only after it is answered. To undo, the person first has to press "Skip". Reported by Antonina on 13 Dec from her phone. Rule 2 says a reversible action offers Undo at once. | Item, Reminders tab | The question has a third choice, "Undo: put it back". Nothing else in the question changed. |
| F4 | Clarity | Settings mixed what a person sets with tools for finding faults: "Test notification" and "Notification log" sat among the reminder settings, "Usage statistics" among the app preferences; language came first although it is set once. | Settings | New order, decided by Antonina on 13 Dec: Reminders (the notification switch first: it was hard to find in the second test, `session2-02`), Home and family, Lists, App preferences (language, date format), Help with problems (test notification, notification log, usage statistics). No row was removed or renamed. |

## For the team — not changed

| # | 3C | Finding | Where | Why it is not a plain fix |
|---|---|---|---|---|
| T1 | Consistency | The three tabs behave differently: Home and Reminders have no "Back", Assistant has "Back" although it is a tab. | Assistant | Changes navigation. |
| T2 | Clarity | The same two actions are offered twice on one screen: rows "Add by photo" and "Add by voice", and the camera and microphone buttons next to the text box. | Assistant | Removing either changes the layout; `notes-06` and `pilot-06` are about the same area. |
| T3 | Consistency | Three looks for "add": blue filled ("Add item", "Add"), light-blue filled ("+ New category", "+ Add a reminder"), white outlined ("Add item by hand" on the blue card). Rule 1 does not describe the light-blue one. | Home, Categories, Reminder settings, Shopping | A design decision: extend rule 1 or reduce to two looks. |
| T4 | Clarity | The Undo bar covers the floating "Add item" button on All items and the lower part of Home for about nine seconds. Round 1 (K4) made it leave when the person moves on; it still covers a control while it is there. | All items, Home | Position of the bar is a layout decision. |
| T6 | Consistency | "Sign out" is red. For a guest it can lose the home (the app warns and offers to copy the home ID first), for a Google account it loses nothing. | Settings | Colour by kind of account would be a new rule. |
| T7 | Consistency | Links that open a full list are worded three ways: "View all items", "View full list", "See all N". Round 1 (C9) set "See all". | Home | The big blue card was a deliberate change of the redesign after `pilot-01`; wording should be decided together with it. |
| T8 | Clarity | The notification log shows the browser's own words (`default`, `granted`, `denied`, `prompt`) in every language. | Settings → Notification log | It is a tool for reporting a fault; translating the values would make reports harder to compare. Decide whether users should see it at all (see T5). |
| T9 | Clarity | In Customize Home the arrows that cannot be used (first item up, last item down) are only a little lighter than the ones that can. | Customize Home | Colour contrast is a design value. |
| T10 | Clarity | Korean messages show both particles when the name is not known in advance: "…을(를) 보관함으로 옮겼어요". Correct, but reads like a form. | Undo bar and other messages with an item name | Needs a Korean speaker's decision; the particle can be chosen from the last letter of the name. |
| T11 | Control | The update notice can appear on the welcome screen, before the person has opened a home (seen in the demo mode; **TO VERIFY** on the real app). | Welcome | Behaviour of the notice. |
| T12 | Clarity | In the tour, the sample text in the picture of the text box is cut with "…" in English and Russian. | Tour, step 2 | The picture is a small copy of the real screen and cuts text the same way; shortening the sample is a wording decision for three languages. |

Kept from round 1 and still true: the filter chips run off the screen and scroll sideways (K6); Home has icon-only buttons for search and settings (K7).

## What the review did not cover

- Real phones: the keyboard covering the text box (`notes-04`), the camera chooser (`session2-01`), notifications.
- The assistant's answers themselves (the real model).
- Screens that need a second person: joining a home with an ID, a member who is not the owner.
- The Reminders tab with nothing due, and items that are snoozed.
- Korean wording, read by a Korean speaker.

## Checks

- `python3 tests/e2e.py` — 187 pass, `python3 tests/pilot_e2e.py` — pass, `node --test tests/assistant_logic.test.mjs` — 29 pass (button names in the assistant guide still match).
- The pictures are not stored in the repository; the script that makes them can be run again from `tests/` on request.
