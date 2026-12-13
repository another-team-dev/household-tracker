---
title: Assistant: one repeat by itself and "Send again" after a failure
date: 2026-12-13
author: Antonina Chibisova
area: api-ai
type: implementation
status: done
summary_en: A request that never reached the assistant is repeated once after a second; every assistant error message (except the daily limit and a missing assistant) has "Send again", which repeats the same text, photos or voice; the usage log now keeps the error text of a dropped connection. App 1.1.5.
related: [docs/implementation/2026-12-13_platform_usage-statistics.md, docs/assistant-setup.md]
---

# Assistant: one repeat by itself and "Send again" after a failure

**한국어 요약:** 도우미에게 전달되지 않은 요청(연결 끊김)은 1초 뒤 앱이 한 번 자동으로 다시 보냅니다. 그래도 실패하거나 도우미가 오류로 답하면 오류 메시지에 "다시 보내기" 버튼이 생겨 같은 글, 사진, 음성을 그대로 다시 보낼 수 있습니다(하루 한도 초과와 도우미 미배포는 제외). 사용 통계에는 연결 끊김의 오류 문구와 자동 재시도 여부가 남습니다. 앱 1.1.5.

## Why
On 13 Dec at 10:04 KST a plain text request from the Android app got "No connection" between two requests that worked. The usage log showed `ai_unreachable` after 0 seconds: the browser could not send the request at all. The person had to type the message again; with photos or voice that means taking or recording them again. In a classroom on shared Wi-Fi this will happen to someone.

## What changed
- `app/js/api.js`: a request that fails without any answer from the server is sent once more after one second (both the Supabase function and the local development server). The answer of the assistant is only a proposal that the app saves afterwards, so a repeated request does not change anything twice. It can count twice against the daily limit if the first one did reach the server.
- `app/js/app.js`:
  - the error message in the chat carries **Send again** (`sendAgain`; KO "다시 보내기", RU «Отправить снова») for every failure except the daily limit and "assistant not deployed". It removes the failed question and the error from the chat and sends the same request as a new message. The request is kept in memory only, so the button is gone after a reload;
  - a dropped connection is written to the console as a warning, not an error.
- Usage log (`assistant` event): `ai_unreachable` now carries the tidied error text and `retried: true`; a success after the automatic repeat also carries `retried: true`. New event `assistant_send_again` when the button is used.
- Version 1.1.5, cache v41, entry in `app/version.json`.

## Not covered
"I understood it, but saving failed" (the answer came, saving to the database failed) has no "Send again": part of the items may be saved already, and a repeat would add them twice. Left as it is.

## Checks
`tests/e2e.py`: 191 PASS, among them: the request is repeated once by itself; the error has "Send again"; the button sends the same message once and the error leaves the chat; the item is saved once. `tests/pilot_e2e.py` PASS, unit tests 41 pass, `tests/push.mjs` PASS.
