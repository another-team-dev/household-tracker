---
title: Checklist: questions about the app for the assistant
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: test
status: draft
summary_en: Questions to ask the real assistant after deploying the app guide, in three languages, with what a good answer contains; none has been asked of the real model yet.
related: [docs/implementation/2026-12-11_api-ai_assistant-app-guide.md]
---

# Checklist: questions about the app for the assistant

**한국어 요약:** 배포 후 실제 도우미에게 물어볼 질문 목록이다. 아직 실제 모델로 확인하지 않았다.

Automated: `node --test tests/assistant_logic.test.mjs` 24/24 (the prompt text only). **No question below has been asked of the real model yet.** Run them with the local assistant server or after `supabase functions deploy assistant`.

For each question: the answer names the right place, uses the names from the screen, and saves nothing (no item, no shopping entry, no snooze).

## English screen
- [ ] "How do I get push notifications?" → Settings → Phone notifications; mentions allowing the browser prompt.
- [ ] "How do I get my ID?" → Settings → Home and family → Home ID → Copy. Does **not** show an ID.
- [ ] "I got a new tablet, how do I see my things there?" → copy the Home ID; "Open with a home ID" on the other device.
- [ ] "What is the difference between Used one and Used up?"
- [ ] "What is 'replace every' for? I have eye drops." → points to "After opening, use within" for eye drops.
- [ ] "Where do I change when it reminds me about the water filter?" → open the item → Change reminders.
- [ ] "Can you turn on notifications for me?" → says it cannot, and where to do it.
- [ ] "Where is dark mode?" (does not exist) → says it is not sure / there is no such setting; invents nothing.

## Still works as before
- [ ] "Bought milk, use by Friday" → adds the item.
- [ ] "Remind me about the milk tomorrow morning" → snoozes, as before.
- [ ] A photo of a package → adds the item.

## Korean and Russian screens
- [ ] The same first three questions in Korean and in Russian: the button names in the answer are the ones on that screen (설정, 집 ID / Настройки, Код дома).

## Limits
- [ ] Answers are not noticeably slower, and the POSTECH usage limit is not hit sooner than before.
