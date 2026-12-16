---
title: Fixes from the heuristic evaluation, group 1 (app only)
date: 2026-12-16
author: Antonina Chibisova
area: platform
type: implementation
status: done
summary_en: App-only fixes from the team's heuristic evaluation sheet (rows F01-F69): held dates are kept for the next message, voice stops when a photo is attached, no keyboard after a photo on phones, overdue counted apart, next real reminder shown, hand-off names the item, clearer wording, Korean particles, hours/weeks/months and month-year dates. App 1.2.1.
related: [docs/implementation/2026-12-13_design_three-c-review-round-2.md, docs/implementation/2026-12-13_api-ai_assistant-send-again.md]
---

# Fixes from the heuristic evaluation, group 1 (app only)

**한국어 요약:** 팀 휴리스틱 평가 시트(Google Drive, "My home - heuristic evaluation")의 항목 중 앱만 고치면 되는 것(도우미 재배포 없음)을 고쳤어요. 질문하는 동안 보류한 날짜를 다음 메시지에 함께 보내기, 녹음 중 사진 첨부 시 녹음 멈춤, 휴대폰에서 사진 뒤 키보드 자동 열림 없앰, 기한 지남과 임박을 따로 세기, 실제로 올 다음 알림 표시, "도우미로 수정"에 현재 정보 포함, 문구 정리, 한국어 조사 자동 선택, 시간/주/개월 단위와 월·연도만 있는 날짜. 앱 1.2.1.

The numbers (F..) are the rows of the team's sheet "My home - heuristic evaluation (Nielsen's 10 heuristics)" in the team Drive folder. Decision to do this group: Antonina, 16 Dec. Only clear faults and wording; changes to how screens look or work wait for the design lead.

## Changes

| Row | Heuristic | What changed | Where |
|---|---|---|---|
| F69 | 6 | Dates held back while the assistant asks are kept (`S.heldDates`, up to 3 more messages) and sent with the next message as an app note with the item id, so after the answer the assistant can save them. Before, they were dropped and the next message went without the photos. | `app/js/app.js` `heldNote`, `keepHeldDates`, `holdAssistantDates` |
| F31 | 3 | Tapping the photo button while recording stops listening, keeps the words in the text box and sends nothing yet (`recognizer.hold`). | `toggleVoice`, `aiPhoto` |
| F32, F33 | 3, 8 | After a photo is attached the text box is not focused on a touch screen (the keyboard no longer opens by itself); elsewhere the cursor goes after the text (`focusEnd`). | `attachPhoto`, `sendChat` |
| F34 | 8 | `interactive-widget=resizes-content` in the viewport tag, and the bottom bar steps aside while typing in the assistant on a phone. **Not checked on a real phone.** | `app/index.html`, `app/styles.css` |
| F67, F68 | 6, 1 | "Edit with the assistant" always starts with the item and what it has now (category, quantity, date, opened), then the changed fields; with no change it ends with a space, ready to type. | `itemAssistantDraft`, `itemNow` |
| F01 | 1 | Category tiles count overdue items apart (red, "N overdue") from those due soon; the filter chip is named like the Home section, "Needs attention". | `categories()`, filter chips |
| F02 | 1 | "Coming back later" is ordered by when the reminder comes back. | `vAlerts` |
| F03 | 1 | Reminder settings show the next time a reminder will really come; a past one says it will not come, and why when the item was added after it. | `nextFire`, `fireText` |
| F10 | 2 | "After opening, use within" in hours, days, weeks or months, "Replace every" in days, weeks or months; saved in whole days (hours rounded up, a month = 30.44 days), with a grey note "Saved as N days". | `spanCtl`, `spanDays`, `check` |
| F11 | 2 | A date with only month and year (`03/2027`, `2027.03`) is accepted and saved as the last day of that month, with a grey note. | `app/js/i18n.js` `monthYear`, `maskDate`, `dateState` |
| F14 | 2 | Settings: "When you make one item's reminder a default". | i18n |
| F15 | 4 | "Phone notifications" → "Notifications on this device" (English; Korean and Russian already said device). | i18n, `app_guide.js` label |
| F49 | 9 | A missing item says it was used up, thrown away or deleted, with a link to the archive. | `vItem`, i18n |
| F58 | 4 | "See all" → "View all", like "View all items" and "View full list". | i18n |
| F59 | 2 | Notification log: permission in plain words, the browser's word in brackets for reports. | Settings → Notification log |
| F61 | 2 | Korean particles chosen from the last letter of the name (`우유를`, `물을`); after Latin letters both stay. | `josa()` in `app/js/i18n.js`, `tests/josa.test.mjs` |
| F63 | 8 | The tour picture uses a short sample text instead of the full placeholder. | `tourInput` |

"Replace every … days" became "Replace every", as the unit is now chosen next to it.

## Not done
- **F07** (APK version in the app): the Android app only opens the website and gives the page no way to read its own version. Needs a change in the Android wrapper.
- `supabase/functions/assistant/app_guide.js` has the new labels for "Notifications on this device" and "Replace every". The assistant keeps the old names until it is deployed again.

## Checks
`tests/e2e.py` 205 PASS (7 new: held date sent and saved, month-year date, months after opening, saved as last day of the month, overdue tile, next real reminder, hand-off with no change), `tests/pilot_e2e.py` PASS, unit tests 45 pass (4 new for Korean particles), `tests/push.mjs` PASS.
Not covered by tests: voice + photo (speech recognition cannot run headless), the keyboard on a real phone.

Version 1.2.1, cache v43.
