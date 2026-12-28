---
title: Assistant shows "(provider_key)" while POSTECH AI is closed for maintenance
date: 2026-12-28
author: Antonina Chibisova
area: api-ai
type: bug
status: draft
summary_en: POSTECH AI is closed for maintenance until some time in January 2027 and answers 403; the app showed the raw code (provider_key) and now says the assistant is not available.
related: [app/js/app.js, docs/bugs/2026-12-06_api-ai_postech-credit-rate-limit.md, docs/tests/2026-12-28_api-ai_assistant-unavailable-checklist.md]
---

**한국어 요약:** POSTECH AI가 시스템 점검으로 중단되어(2027년 1월 중 오픈 예정) 모든 요청에 403을 돌려준다. 앱은 "(provider_key)"라는 코드를 그대로 보여 줬고, 이제 "지금은 도우미를 사용할 수 없어요"라고 안내한다.

## Symptom
28 Dec 2026, 01:12 and 08:55 KST: "The assistant could not answer. (provider_key)" in the chat.

## Cause
- Confirmed: the function log has `AI service answered 403: RBAC: access denied` for all three requests of the last 24 hours.
- Confirmed: the API address gives the same answer in a browser without any key, and the POSTECH AI home page says the service is stopped for maintenance and should open in January 2027.
- TO VERIFY: whether our key still works after the maintenance.
- In the app, `aiError()` had no text for `provider_key`, `provider` and `unavailable`, so it printed the code.

## Other places that showed raw text
- `friendly()` added the raw message in brackets to every error it did not know: a full home, five homes, an ended sign-in, too many tries, no access.
- `aiError()` did the same for every other code of the assistant function (`session`, `forbidden`, `request`, `inventory`).
- The reminder rule form printed `err.message` as it was.
- Usage statistics stored `ai_error` for every failed answer of the published assistant, so the cause was not visible there.

## Fix
- `app/js/errors.js` (new): decides which sentence explains an error. Eight new sentences in English, Korean and Russian. Anything unknown gets a general sentence without the code.
- The code stays in the browser console and in the usage statistics (`service_down`, `service_busy`, `service_slow` or `failed`, with the short message). With the local assistant server the detail is still shown, because only developers use it.
- `errGeneric` no longer says "Nothing was changed": the app cannot know that for an unknown error.
- `sw.js`: cache v44. The app version is not raised, so no update notice is shown.

This does not bring the assistant back. It returns when POSTECH AI opens, or when the function secrets point to another service.

## "Send again" was lost when the app was reopened
- Symptom: the next morning the unanswered message was in the chat without its photos, its error and its button, and had to be sent anew.
- Cause (confirmed in the code): retries were kept in memory only, and the error message was not marked to be stored with the chat.
- Fix: the error stays in the chat. The unanswered message with its photos is kept on the device in IndexedDB (`app/js/unsent.js`) and is removed on "Send again", "Clear chat", sign-out, or after 7 days (when the chat is next opened). It is sent only when the person taps the button.

## How verified
`tests/errors.test.mjs` (new; also checks that every message raised in the core schema is explained and that every sentence exists in three languages) and a new check in `tests/e2e.py`. Both run with stand-in answers. Device checks: see the checklist.
