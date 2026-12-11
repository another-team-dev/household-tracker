---
title: Assistant: taller text box, calmer recording bar, Cancel, latest messages first
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: implementation
status: draft
summary_en: The assistant's text box grows up to about five lines, the recording bar is no longer red, a recording can be cancelled, and opening the assistant shows the end of the chat.
related: [app/js/app.js, app/styles.css, tests/e2e.py, docs/bugs/2026-12-11_api-ai_keyboard-covers-the-answer.md]
---

# Assistant: taller text box, calmer recording bar, Cancel, latest messages first

**한국어 요약:** 어시스턴트 화면 네 가지 변경: (1) 입력창이 글에 맞춰 약 5줄까지 늘어남, (2) 녹음 표시줄이 더 이상 빨간색(오류처럼 보임)이 아님, (3) 녹음을 보내지 않고 취소할 수 있음, (4) 어시스턴트를 열면 대화의 맨 처음이 아니라 가장 최근 메시지가 보임.

Requested by Antonina after trying the app on her phone on 2026-12-11.

| # | Before | Now |
|---|---|---|
| 1 | The text box was one line; a longer message scrolled sideways out of view. | The box is one line when empty and grows with the text up to about five lines, then scrolls inside. Enter sends as before; Shift+Enter starts a new line. |
| 2 | While recording, the bar above the box was red text on a red tint and read like an error. | Normal text colour on the neutral grey; only the pulsing dot is red. The Stop button stays red. Russian label shortened so it fits one line beside the new button. |
| 3 | A recording could only be finished, which sends it. | **Cancel** in the recording bar: nothing is sent, and whatever was typed before the recording is put back. |
| 4 | Opening the assistant with an earlier chat showed the top (oldest messages). | It opens at the latest message. |

## Notes for the code
- The box is now a `<textarea id="chat-in">` (same id and name). `fitComposer()` sets its height and the bottom padding of the chat, so the last message is never under a tall box; it runs after each draw, on typing, and when the recording bar appears or goes.
- `recognizer` gained `cancel()` next to `finish()`.
- Service worker cache `v29`.

## How it was verified
`tests/e2e.py` 164 of 164 (9 new checks: grows, stops at five lines, Shift+Enter, one line again when emptied, bar colour, Cancel, focus on computer and on phone, long chat opens at its end), `tests/pilot_e2e.py` and `tests/assistant_logic.test.mjs` pass. Screenshots at 390 px looked at in Russian. **Not yet tried on a real phone.**
