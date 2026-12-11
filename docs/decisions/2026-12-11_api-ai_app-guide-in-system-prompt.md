---
title: The assistant learns the app from a guide in its system prompt
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: decision
status: draft
summary_en: The assistant gets a hand-written guide to the app inside the system prompt, with button names copied from the i18n files and a test that catches renamed buttons.
related: [supabase/functions/assistant/app_guide.js, supabase/functions/assistant/logic.js, tests/assistant_logic.test.mjs]
---

# The assistant learns the app from a guide in its system prompt

**한국어 요약:** 도우미가 "푸시는 어디서 켜요?", "집 ID는 어디 있어요?" 같은 질문에 답할 수 있도록 앱 안내문을 system prompt에 넣었다. 버튼 이름은 i18n 파일에서 가져오고, 이름이 바뀌면 테스트가 실패한다.

## Context
Usability session 2 (2026-12-09): the participant treated the assistant as the help desk of the app. She asked it for push notifications ("Can I get push notification?") and for the home ID ("How do I get my ID?"). Both times it answered about a milk reminder, because the prompt describes only items, shopping and reminders. She also said she would ask the AI what "Used one" and "Used up" mean.

## Options
1. **A guide inside the system prompt, written by hand, on the server.** Chosen.
2. The app sends its own texts (labels and hints) with every request. No duplication, but more data in each request, new checks in `readRequest`, and changes in `app.js` that collide with other work on the chat.
3. A separate Help screen with questions and answers. Useful, but it does not help the person who is already asking in the chat.
4. A new answer field with a link ("open Settings"). Good next step; needs app changes, so not in this change.

## Decision
- Option 1, in its own file `supabase/functions/assistant/app_guide.js`, so `logic.js` changes by two lines.
- Screen and button names are a table `APP_LABELS` (English, Korean, Russian), filled from `app/js/i18n.js` and `app/js/i18n-ru.js`. The guide shows them in the language of the user's screen (`lang` of the request), in quotes.
- A unit test reads the two i18n files and fails if a name in the table is not there any more.
- The guide tells the model: answer in `reply`, leave `add`, `update`, `shop`, `remind` empty, say "not sure" instead of inventing a screen, and never make up a home ID.

## Consequences
- About 3,600 characters are added to every request (the prompt goes from about 6,100 to 9,800 characters). Cost and the POSTECH rate limit are affected a little. **TO VERIFY after deploying**: speed and limits.
- The sentences of the guide are written by hand. When a screen is redesigned, the test catches renamed buttons but not a moved button. Whoever changes a screen updates `appGuide()`.
- Nothing changes for users until someone runs `supabase functions deploy assistant`.
