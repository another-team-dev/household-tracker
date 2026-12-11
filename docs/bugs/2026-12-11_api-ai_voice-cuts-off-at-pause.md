---
title: Voice input stops at the first pause
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: bug
status: draft
summary_en: Voice input was sent as soon as the speaker paused, cutting sentences in half; it now keeps listening through pauses.
related: [app/js/app.js, docs/bugs/2026-12-05_api-ai_voice-no-feedback.md, docs/decisions/2026-12-11_api-ai_voice-pause-four-seconds.md]
---

# Voice input stops at the first pause

**한국어 요약:** 음성 입력이 말을 잠깐 멈추는 순간 바로 전송되어 문장이 중간에 잘렸다. 이제 멈춤이 있어도 계속 듣고, 약 4초 동안 조용하거나 빨간 버튼을 누르면 보낸다.

## Symptom
- Usability session 2 (2026-12-09), task "add something with the assistant by voice": the participant was cut off in the middle of a sentence and had to give the date in a second message. Transcript 34:27–35:20: "Can you wait for me to talk?", "Okay. Finally, you're listening."
- The moderator saw the same on her own phone ("I can't speak so fast").
- Participants also did not notice that recording had started: only the button colour changed, and a toast appeared for a moment.

## Root cause (confirmed in the code)
`toggleVoice()` created the recognizer with `continuous = false`. In this mode the browser ends recognition at the first pause, and `onend` sent whatever had been heard so far.

## Fix
- `continuous = true`, and when the browser still ends at a pause (Android does), listening is started again and the words are kept.
- The message is sent after 4 seconds with no new words, when the user taps the button, or after 60 seconds.
- While recording, a red bar with a pulsing dot and a clock is shown, and the microphone button becomes a red Stop button.

## How it was verified
- `tests/e2e.py`: 114 of 114 pass. New checks: a pause does not send; the recording bar and the Finish button; words before and after a pause arrive as one message; repeated results are not doubled; words never marked final are sent after the pause.
- The recognizer in the tests is a stand-in. **Real speech on a phone has not been tried**; see the test checklist.
