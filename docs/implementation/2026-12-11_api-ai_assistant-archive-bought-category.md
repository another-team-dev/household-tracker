---
title: Assistant: archive, bought and category actions
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: implementation
status: draft
summary_en: logic.js validates three new answer fields and tells the model the rules; app.js applies them inside the existing undoable operation; the function reads shopping entries with ids.
related: [supabase/functions/assistant/logic.js, supabase/functions/assistant/index.ts, supabase/functions/assistant/app_guide.js, app/js/app.js, app/sw.js, tests/assistant_logic.test.mjs, tests/e2e.py, docs/decisions/2026-12-11_api-ai_assistant-archives-never-deletes.md, docs/api/assistant.md]
---

# Assistant: archive, bought and category actions

**한국어 요약:** `logic.js` 가 새 응답 필드 세 개(`archive`, `bought`, `update.set.category`)를 검증하고 규칙을 모델에 알려 준다. `app.js` 는 기존의 실행 취소 가능한 작업 안에서 이를 적용한다. 서버 함수는 장보기 항목을 id와 함께 읽는다.

## Server function
- `logic.js`
  - `readRequest()`: `shopping` entries are `{ id, name, quantity }`; a plain name is still accepted.
  - `systemPrompt()`: the three fields in the answer format; "Rules for finishing, throwing away and removing"; the shopping list is printed as JSON with ids.
  - `normalize()`: `archive` (known ids, known reasons, no duplicates), `bought` (ids from the request's shopping list), `category` inside `update[].set`; archived items are removed from `update`.
- `index.ts`: reads `quantity` of shopping entries and passes `{ id, name, quantity }` to the logic.
- `app_guide.js`: the line about what the assistant cannot do now names reminder times and permanent deletion.

## App
- `aiOp()` in `app/js/app.js`
  - `update`: a `category` name becomes `category_id` through the existing `catNamed()` (find or create).
  - `archive`: sets `archived_at` and `archive_reason`, writes the activity line for `used` and `wasted`, and registers the undo step.
  - `bought`: calls `toggleShop(id, true)`, the function behind the checkbox; undo calls `toggleShop(id, false)`.
- The chat bubble of such an answer shows a link to the archive; the flag is kept when the chat is saved.
- The request sends the shopping list with ids (used by the local assistant server; on Supabase the function reads it itself).
- `app/sw.js`: cache `v26`.

## Tests
- `tests/assistant_logic.test.mjs`: 3 new (29 pass): archive rules including "no way to ask for a deletion", bought, category.
- `tests/e2e.py`: 8 new (138 pass): finish → archive → Undo; bought → ticked and in stock → Undo; move to a category → Undo.

## Deploy (not done)
Function first: `supabase functions deploy assistant` (or the dashboard editor, as was done for the earlier changes today), then the app. With the new app and the old function nothing breaks: the old function never returns the new fields.
