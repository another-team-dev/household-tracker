---
title: Checklist: several photos in one message
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: test
status: draft
summary_en: Phone and real-model checks for sending up to four photos in one assistant message; the real model has not been tried with several photos yet.
related: [docs/implementation/2026-12-11_api-ai_several-photos.md]
---

# Checklist: several photos in one message

**한국어 요약:** 실제 휴대폰과 실제 모델로 확인할 항목이다. 여러 장의 사진을 실제 모델에 보내 본 적은 아직 없다.

Automated: `tests/e2e.py` 115/115 and `node --test tests/assistant_logic.test.mjs` 24/24, with a stand-in for the model. **The real model has not received several photos yet.**

## Real model (local assistant server, or after deploying the function)
- [ ] Two photos of the same package (front, and the date on the back) → **one** item with the right name and date.
- [ ] Three photos of three different products → three items.
- [ ] A product and its receipt → one item.
- [ ] Four photos: the answer arrives before the 45-second limit.
- [ ] If the AI service refuses several images, write down the exact error text (it decides whether option 2 of the decision is needed).

## Phones (Android Chrome, Samsung Internet, iPhone)
- [ ] The gallery lets you tick several photos at once.
- [ ] Choosing photos a second time adds to the ones already waiting.
- [ ] A fifth photo is refused with the "Up to 4 photos" message.
- [ ] Each thumbnail's × removes only that photo; the button is easy to hit with a thumb.
- [ ] After sending, the bubble shows all photos; the text box is empty again.
- [ ] One photo still works exactly as before.

## Order of deployment
- [ ] After the function is deployed and before the app is: sending one photo from the current app still works.
