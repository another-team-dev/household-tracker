---
title: Checklist: voice input with pauses
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: test
status: draft
summary_en: Phone checks for the new voice input: pauses, the 4-second send, the Stop button, the restart sound on Android; not yet run on a device.
related: [docs/implementation/2026-12-11_api-ai_voice-listens-through-pauses.md]
---

# Checklist: voice input with pauses

**한국어 요약:** 실제 휴대폰에서 확인할 항목이다. 자동 테스트는 가짜 인식기를 쓰므로 실제 음성은 아직 확인하지 못했다.

Automated: `tests/e2e.py` 114/114 with a stand-in recognizer. Nothing below has been run with real speech.

## Android Chrome, Samsung Internet, iPhone Safari (each)
- [ ] Tap the microphone: a red bar "Recording… pauses are fine" with a running clock appears, and the button turns into a red square.
- [ ] Say "I bought a sparkling drink", wait 2 seconds, say "use by the 25th of June". **One** message is sent with both parts.
- [ ] After the last word the message goes out by itself after about 4 seconds.
- [ ] Tapping the red button sends at once.
- [ ] Words are not doubled in the text box ("add add milk").
- [ ] Android: is a sound played at every pause? Is it annoying? (Write down what happens.)
- [ ] Say nothing at all: "I did not catch anything" appears and nothing is sent.
- [ ] Deny the microphone permission: the message about blocked access appears.

## Feel (ask 2–3 people)
- [ ] Is 4 seconds too long or too short?
- [ ] Do they notice the recording bar without being told?

## Languages
- [ ] Korean and Russian screens: the bar and the button label are translated; speech in that language is understood.
