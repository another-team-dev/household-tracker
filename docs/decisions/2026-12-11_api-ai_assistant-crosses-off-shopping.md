---
title: The assistant ticks shopping entries off instead of deleting them
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: decision
status: draft
summary_en: Asked to remove something from the shopping list, the assistant ticks the entry off without adding it to stock; it never deletes an entry.
related: [supabase/functions/assistant/logic.js, app/js/app.js, docs/decisions/2026-12-11_api-ai_assistant-archives-never-deletes.md, docs/api/assistant.md]
---

# The assistant ticks shopping entries off instead of deleting them

**한국어 요약:** 사용자가 장보기 목록에서 무언가를 빼 달라고 하면 어시스턴트는 항목을 삭제하지 않고 체크 처리만 한다. 재고에는 추가하지 않으며, 목록 아래쪽에서 체크를 풀면 되돌릴 수 있다.

## Context
The rule for the assistant is: it may do whatever the user asks, except delete for good. Items have an archive, so "delete the milk" moves the milk to the archive. Shopping entries have no archive: removing one is a real deletion. Until now the assistant therefore refused requests such as "take the lemons off the list".

## Decision (Antonina, 2026-12-11)
The assistant does not delete a shopping entry; it marks it as done.

## How it is done
- New answer field `crossed`: ids of open shopping entries. Only ids from this home's list are accepted; an id that is also in `bought` counts as bought.
- The app sets the entry to ticked **without adding anything to stock**. This is the difference from `bought` ("I bought the lemons"), which ticks the entry and adds the lemons to the items at home.
- The entry's link to an existing item is dropped when it is ticked off this way, so that unticking later cannot take away a quantity that was never added. Undo in the chat restores the entry exactly, link included.
- The reply says the entry is ticked off and can be unticked.

## Known limit
A ticked-off entry appears under the heading "Bought", together with real purchases; the list has no separate "not needed" state. Whether it needs one is a design question and is left open.

## Checks
`tests/assistant_logic.test.mjs` (29 pass, the `bought` test extended), `tests/e2e.py` 155 of 155 (2 new: ticked off without stock and without deletion; Undo). Not yet tried with the real model before release; tried on the live site after it (see the PR).
