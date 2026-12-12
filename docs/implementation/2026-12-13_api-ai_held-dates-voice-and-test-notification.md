---
title: Assistant holds dates only for the item it asks about; longer voice input; test notification
date: 2026-12-13
author: Antonina Chibisova
area: api-ai
type: implementation
status: final
summary_en: When the assistant asks a follow-up question, only the dates of the item named in the question wait for the answer; the other items of the message are saved with their dates. Voice input listens up to 3 minutes with a 6-second pause and no longer repeats the speech. Settings have a test notification, and the notification log records what the browser answered when the switch was turned on.
related: [app/js/textlogic.js, app/js/app.js, tests/textlogic.test.mjs, tests/e2e.py, docs/implementation/2026-12-13_platform_notification-log.md, docs/bugs/2026-12-13_platform_push-in-android-app-and-samsung-internet.md]
---

# Assistant holds dates only for the item it asks about; longer voice input; test notification

**한국어 요약:** 도우미가 되물을 때, 질문에 이름이 나온 물건의 날짜만 답을 기다리고 같은 메시지의 다른 물건은 날짜와 함께 바로 저장합니다. 음성 입력은 최대 3분(멈춤 6초)까지 듣고, 같은 말을 여러 번 적지 않습니다. 설정에 "알림 테스트"가 생겼고, 알림 기록에 스위치를 켤 때 브라우저가 답한 권한 상태가 남습니다. 버전 1.1.3.

## 1. Held dates

**Before.** If the assistant's answer had any follow-up question, the app saved every item of that message without dates and wrote "I'll wait for your answer before saving dates for …".
Seen on 13 Dec: three cosmetics were dictated, the question was about the third one only, and the first two lost their clearly stated dates until the next message.

**Now.**
- The app looks for each item's name in the question (`mentioned()` in `app/js/textlogic.js`).
- Words are compared by their beginning, because names change endings inside a sentence (Russian cases, Korean particles).
- A word counts only if no other item of the same message has it.
- Dates wait only for the items named in the question, and for items the model marked with low confidence.
- If the question names no item, all dates wait as before. When in doubt, the app waits.
- The reply says both things: "Saved with dates: …" and "I'll wait for your answer before saving dates for …".

## 2. Voice input

- Listening time: up to 3 minutes (was 1). Pause that ends the recording: 6 seconds (was 4). The browser does not set these limits; Chrome on Android stops at each pause by itself and the app starts it again.
- Repeated speech: Chrome on Android gives the whole speech again in each new result, with small corrections, so the old "starts with" check missed it and the text was sent two or three times. `joinHeard()` drops a piece when a later piece repeats at least 80% of its words in order, allowing up to two words to differ at the start.

## 3. Notification diagnosis

Found on 13 Dec with the notification log: in the installed app on Samsung Internet 31 the site permission stays `default` after the user taps Allow, the browser asks again each time, and no reminder reaches the device. Notifications are allowed for both Samsung Internet and My home in Android settings. Chrome on the same phone works. The cause is not known yet.

Added to find it:
- Settings → **Test notification**: one notification made on the device, with no server involved. It separates "the browser cannot show notifications" from "the reminder does not arrive".
- The notification log now records the switch (`switch_on`, `switch_refused`, `switch_failed`) with `Notification.permission` and the push permission state, and the test (`test_shown`, `test_failed` with the browser's error).
- The same facts go to the usage statistics (`push_switch`, `push_test`).

## Checks

- `node --test tests/textlogic.test.mjs` — 6 pass (speech repeats from the real case, item mentions in Russian, English, Korean).
- `python3 tests/e2e.py` — 185 pass (2 new for held dates).
- Other suites pass. Not checked on a real phone.
