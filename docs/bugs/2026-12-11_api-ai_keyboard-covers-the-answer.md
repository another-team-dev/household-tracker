---
title: On a phone the keyboard opens over the assistant's answer
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: bug
status: draft
summary_en: After every answer the app put the cursor back into the text box, which on a phone opens the on-screen keyboard over the answer; on touch screens the box is now left alone.
related: [app/js/app.js, tests/e2e.py, docs/implementation/2026-12-11_api-ai_assistant-text-box-and-recording.md]
---

# On a phone the keyboard opens over the assistant's answer

**한국어 요약:** 어시스턴트가 답할 때마다 입력창에 다시 포커스가 가서, 휴대폰에서는 키보드가 올라와 답변을 가렸다. 이제 터치 화면에서는 사용자가 입력창을 누를 때만 키보드가 열린다.

## Symptom
- Antonina, on her phone (2026-12-11): "every time the assistant answers, my keyboard pops up; I see the keyboard, not the answer".
- The same was written in the diary-study forms (the reply is hidden behind the keyboard).

## Root cause (confirmed in the code)
`sendChat()` ended with `chatBox().focus()`. On a computer this is convenient: the cursor is ready for the next message. On a phone, focusing a text box opens the on-screen keyboard, which covers the lower half of the screen, exactly where the new answer appears. It happened after voice messages too.

## Fix
- On touch screens (`pointer: coarse`) the text box is no longer focused after an answer.
- When a message is sent from the phone keyboard, the box loses focus, so the keyboard closes while the answer is coming.
- With a mouse and keyboard nothing changes.

## How it was verified
`tests/e2e.py`: on a computer the cursor is back in the box after the answer; on an emulated phone (touch) the box is not focused after sending or after the answer. **Not yet confirmed on a real phone**, where the keyboard itself can be seen.
