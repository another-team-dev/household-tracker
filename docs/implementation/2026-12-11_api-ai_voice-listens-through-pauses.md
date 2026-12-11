---
title: Voice input listens through pauses and shows that it is recording
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: implementation
status: draft
summary_en: toggleVoice() now keeps a recording session across recognizer restarts, with a pause timer, a recording bar and a Stop button.
related: [app/js/app.js, app/styles.css, app/js/i18n.js, app/js/i18n-ru.js, app/sw.js, tests/e2e.py, docs/decisions/2026-12-11_api-ai_voice-pause-four-seconds.md]
---

# Voice input listens through pauses and shows that it is recording

**한국어 요약:** `toggleVoice()`가 인식기를 다시 시작하면서 하나의 녹음으로 이어 붙인다. 녹음 중에는 입력창 위에 빨간 막대(깜박이는 점, 시간)가 보이고 마이크 버튼이 빨간 정지 버튼으로 바뀐다.

## What
1. Speaking with pauses gives one message instead of several cut-off ones.
2. It is obvious that recording is on, and how to end it.

## Files touched
- `app/js/app.js`
  - `toggleVoice()`: `continuous = true`; `kept` holds the words from earlier parts; `onend` starts the recognizer again while the user has not finished; a `quiet` timer (4 s from the last result) and a 60 s limit call `finish()`; `recognizer` is now `{ finish }`.
  - `showListening()`: swaps the composer button between the microphone and a Stop square, adds or removes the `.rec-bar` element (`role="status"`) at the top of the composer, adds `with-rec` to the chat for spacing. `render()` calls it again after a redraw while recording, so the composer markup itself is unchanged.
  - `ICONS.stop`; `recClock()` for the time shown in the bar.
- `app/styles.css`: `.rec-bar`, `.rec-dot`, `.rec-time`, red `.round.on` with a pulse ring; animations only when the system allows motion; the toast moves up while recording.
- `app/js/i18n.js`, `app/js/i18n-ru.js`: new `voiceRec`, `voiceStop`; `voiceStart` reworded (EN, KO, RU).
- `app/sw.js`: cache `v25`.
- `tests/e2e.py`: the stand-in recognizers now speak once and stay silent on later starts; five new checks; the count of "Eye drops" in the list is 3 because one more voice message is sent.

## How it works
`start → words → browser ends at a pause → start again (words kept) → … → 4 s of silence or Stop → one message`. A `no-speech` error after some words is ignored, because the pause timer decides. Any other error ends the session and shows the same messages as before.

## How to test
`python3 tests/e2e.py`. By hand on a phone: see `docs/tests/2026-12-11_api-ai_voice-pauses-checklist.md`.
