---
title: First-use tour redrawn from the real screens
date: 2026-12-12
author: Antonina Chibisova
area: design
type: implementation
status: draft
summary_en: The four tour pictures are now small copies of the real Home, Assistant, Shopping list and Reminders screens, and the texts name the real buttons.
related: [docs/prompts/2026-12-12_design_onboarding-matches-app.md]
---

**한국어 요약:** 온보딩 네 단계의 그림을 실제 화면(홈, 도우미, 장보기 목록, 알림)의 축소판으로 다시 그리고, 설명 문구도 실제 버튼 이름에 맞췄다. 단계 수, 순서, 제목은 그대로다.

## Why

The tour showed things the app does not have, so a new user was sent to look for them:

| Step | The tour showed | The app has |
|---|---|---|
| Home | a white row "View all items" and a list of items | a blue block "View all items" with "Add item by hand", then "Needs attention" |
| Assistant | "Tap Add with Assistant", three tiles "Chat / Photo recognition / Voice recognition" | an Assistant card and tab; inside, camera and microphone buttons, a text box and Send |
| Shopping list | a row with a plus sign | a text field with an "Add" button, entries with tick boxes |
| Reminders | a "Phone notifications" row, text pointing to Settings | a notice on the Reminders screen with a "Turn on" button |

No step showed the bottom bar (Home / Assistant / Reminders).

## What changed

- `app/js/app.js`, `onboardingPreview`: each picture is built from the same labels (the same translation keys) as the real screen, so a renamed button changes in the tour too. Steps 1, 2 and 4 end with the bottom bar and the current tab marked. The shopping list has no bottom bar in the app, so its picture has none.
- `app/js/i18n.js`, `app/js/i18n-ru.js`: the four body texts name the real buttons in EN, KO and RU. The keys `tourChatMode`, `tourPhotoMode`, `tourVoiceMode` are removed.
- `app/styles.css`: styles for the small copies (`.tour-stock`, `.tour-row`, `.tour-composer`, `.tour-push`, `.tour-nav` and others); the old row and tile styles are removed.
- `app/sw.js`: cache `v31`.
- `tests/pilot_e2e.py`: checks the real labels in the pictures and the marked tab.

Not changed: the number of steps, their order, the headings, the Skip / Previous / Next buttons. No release note in `app/version.json`: people who already use the app do not see the tour.

## Checks

- `python3 tests/e2e.py`: 176 passed, 0 failed, no console errors.
- `python3 tests/pilot_e2e.py`: passed. `node --test tests/assistant_logic.test.mjs`: 29 passed.
- Screenshots of all four steps in EN, KO and RU at 390 px and 320 px were looked at: nothing is cut off or runs outside the picture. At 320 × 568 px some steps scroll vertically, as they did before.
- Not checked on a real phone.
