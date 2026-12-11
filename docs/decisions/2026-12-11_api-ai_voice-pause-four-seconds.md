---
title: Voice input: send after 4 seconds of silence, restart at pauses
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: decision
status: draft
summary_en: Voice input restarts the recognizer at pauses and sends after 4 s of silence, a tap on Stop, or 60 s; the numbers are first guesses to tune on real phones.
related: [app/js/app.js, docs/bugs/2026-12-11_api-ai_voice-cuts-off-at-pause.md]
---

# Voice input: send after 4 seconds of silence, restart at pauses

**한국어 요약:** 멈춤에서 인식이 끝나면 다시 시작하고, 4초 동안 새 단어가 없거나 사용자가 버튼을 누르거나 60초가 지나면 보낸다. 4초와 60초는 실제 휴대폰에서 조정해야 하는 첫 값이다.

## Context
The browser speech recognizer decides by itself when a sentence is over. With `continuous = false` that is the first pause. People who think while they speak ("…and the date is… 25 June") get cut off.

## Options
1. **`continuous = true` only.** Works on desktop Chrome. Android Chrome is reported to end at pauses anyway, so the problem would stay where it matters most.
2. **Keep `continuous = false` and restart after every end.** Works everywhere, but all the logic is ours.
3. **Both: ask for continuous, and restart if the browser ends early.** Chosen.
4. Record audio ourselves and send it to a speech service. Much more work, a new server part and cost. Not now.

## Decision
- Option 3. The words heard before a restart are kept and joined with the next part.
- Send when one of these happens: 4 s with no new words (`VOICE_PAUSE_MS`), the user taps the red button, 60 s in total (`VOICE_MAX_MS`).
- If nothing was heard at all, behaviour is as before: the "I did not catch anything" message, nothing is sent.
- Results that repeat everything said so far (seen on some Android browsers in continuous mode) are collapsed, so words are not doubled.

## Consequences
- After the last word the user waits 4 s, or taps Stop. Shorter feels faster but cuts off slow speakers; longer is safer but feels stuck. **TO VERIFY with people.**
- Android may play its "listening" sound at every restart. **TO VERIFY on a phone.** If it is annoying, option 2 without restarts is not possible, so the fallback would be a longer first sentence hint or option 4.
- The whole speech is one chat message, so the assistant gets the name and the date together and asks fewer follow-up questions.
