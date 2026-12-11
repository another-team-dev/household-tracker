---
title: The assistant can finish and move things, and can never delete
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: decision
status: draft
summary_en: The assistant gets three more actions (move an item to the archive, tick a shopping entry as bought, move an item to a category), each with Undo; permanent deletion is not something the model can ask for at all.
related: [supabase/functions/assistant/logic.js, app/js/app.js, docs/api/assistant.md]
---

# The assistant can finish and move things, and can never delete

**한국어 요약:** 도우미가 물품을 보관함으로 옮기고, 장보기 항목을 구매 처리하고, 물품을 다른 카테고리로 옮길 수 있게 했다. 모두 실행 취소가 된다. 영구 삭제는 모델이 요청할 수 있는 동작에 아예 없다.

## Context
Antonina's rule (2026-12-11): the assistant should be able to do whatever the user asks, except deleting things for good; "delete" must mean "move to the archive".

Before this change the assistant could add items, change their fields, add to the shopping list and put reminders off. It could not say that something was finished or thrown away, could not tick a purchase, and could not move an item to another category. Asked to do so, it either changed the quantity or only talked about it.

## Options for "delete"
1. **No delete action at all; a separate archive action.** Chosen.
2. A delete action that the app turns into archiving. The model would still believe it deleted something and say so.
3. A delete action with a confirmation dialog. Against the rule, and one wrong tap loses data.

## Decision
- New answer fields, checked on the server like the existing ones:
  - `archive`: `[{ id, reason }]`, reason `used`, `wasted` or `removed` (the same three the app's own buttons write). Only ids of this home's items; one entry per item; an archived item is dropped from `update`.
  - `bought`: ids of open shopping entries. The app ticks the entry through the same code as the checkbox, so the stock is updated the same way.
  - `update[].set.category`: a category name; the app finds it or creates it.
- The prompt says in words that nothing can be deleted for good, and what to answer when asked to delete.
- Every action is added to the same Undo as the rest of the answer. An answer that archived something links to the archive.
- The shopping list goes to the model with ids (`{ id, name, quantity }`), which it needs to name the entry that was bought.

## Not included yet (asked for, still open)
- **Changing when an item's reminders fire** ("warn me two weeks before"). It needs careful checks of amounts, units and repeats, and replacing rules means removing rows. Next step.
- **Removing a shopping entry.** A shopping entry has no archive, so removing it is a real deletion (with Undo in the chat). Needs Antonina's decision under her rule.
- Renaming or removing categories; putting something back from the archive; settings (language, notifications).
- The app's "Buy again?" question after "used up" is not asked when the assistant archives; the user can say "and put it on the shopping list" in the same message.

## Consequences
- The activity log gets a "consumed" or "wasted" line when the assistant archives, as with the buttons. Undo puts the item back but the log line stays (the same as today's buttons).
- **TO VERIFY with the real model** after deploying: that it uses `archive` instead of setting the quantity to 0, and that it asks when two items match.
