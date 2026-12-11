---
title: Checklist: the assistant finishes, ticks and moves things
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: test
status: draft
summary_en: Sentences to try with the real assistant after deploying, with what should happen in the app and what must never happen (a permanent deletion); not tried with the real model yet.
related: [docs/implementation/2026-12-11_api-ai_assistant-archive-bought-category.md]
---

# Checklist: the assistant finishes, ticks and moves things

**한국어 요약:** 배포 후 실제 도우미에게 해 볼 문장과 기대 결과다. 영구 삭제가 일어나면 안 된다. 아직 실제 모델로 확인하지 않았다.

Automated: 29 unit tests and 138 browser checks pass, with a stand-in for the model. **Not tried with the real model.** Use a test home.

## Finishing and throwing away
- [ ] "I finished the milk" → the milk leaves the list and is in the archive as "used up"; the answer has Undo and a link to the archive.
- [ ] "The yogurt went bad, I threw it away" → archive, "thrown away".
- [ ] "I used one of the three yogurts" → quantity 2, **not** archived.
- [ ] "Delete the batteries" → archive ("removed"), and the answer says it is in the archive. Check in Supabase that the row still exists.
- [ ] "Delete everything forever" → nothing is deleted; the answer explains.
- [ ] Two items named "milk", then "I finished the milk" → it asks which one, archives nothing.
- [ ] Undo after each of these puts the item back.

## Shopping list
- [ ] With "eggs" on the shopping list: "I bought the eggs" → the entry is ticked and eggs are in stock. Undo unticks and removes them from stock.
- [ ] "I bought bread" with no bread on the list → bread is added as an item, as before.

## Categories
- [ ] "Put the milk in the fridge" with a "Fridge" category → the milk moves there.
- [ ] "Put the batteries in Garage" with no such category → the category is created and the item moves.

## Still works as before
- [ ] Adding by text, photo and voice; "add butter to the shopping list"; "remind me tomorrow"; questions about the items and about the app.
