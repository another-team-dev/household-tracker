---
title: 커밋 d87dd1a: fix(api-ai): shopping list from the assistant, names as written, chat 
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit d87dd1a (2026-12-07): fix(api-ai): shopping list from the assistant, names as written, chat kept after reopening
event_date: 2026-12-07
related: [docs/commits/README.md, docs/pull-requests/pr-10.md]
---

# 커밋 d87dd1a: fix(api-ai): shopping list from the assistant, names as written, chat 

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `d87dd1a` (62번째 / 전체 97개) |
| 날짜 | 2026-12-07 |
| 작성자 | Claude Code 세션 (커밋 작성자 이름이 Claude로 남음) |
| 종류 | `fix`, 범위 `api-ai` |
| 크기 | 파일 9개, +167줄 / -27줄 |
| 들어간 PR | #10 |

## 커밋 메시지 (원문)
```
fix(api-ai): shopping list from the assistant, names as written, chat kept after reopening

The assistant said it added things to the shopping list but had no way to do it. It now answers
with a checked "shop" list that the app saves to shopping_entries (with Undo), keeps names in the
user's language, replies in the user's language, and only describes what it saved. The chat is
kept in the browser per user and home and cleared on sign-out.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/api.js` | 수정 | 2 | 0 |
| `app/js/app.js` | 수정 | 33 | 8 |
| `app/sw.js` | 수정 | 1 | 1 |
| `docs/assistant-setup.md` | 수정 | 7 | 2 |
| `docs/bugs/2026-12-07_api-ai_shopping-list-and-lost-chat.md` | 새 파일 | 34 | 0 |
| `supabase/functions/assistant/index.ts` | 수정 | 4 | 2 |
| `supabase/functions/assistant/logic.js` | 수정 | 39 | 11 |
| `tests/assistant_logic.test.mjs` | 수정 | 24 | 3 |
| `tests/pilot_e2e.py` | 수정 | 23 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `enter`, `vAlerts`, `catNamed`, `aiOp`, `applyAssistantChanges`, `askAI`, `aiComposer`, `vAssistant`, `A`
- `app/js/api.js`: `createApi`
- `supabase/functions/assistant/logic.js`: `readRequest`, `extractJson`, `cleanItem`, `pick`
- `supabase/functions/assistant/index.ts`: `serveSupabase`

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 문서가 함께 들어갔습니다: `docs/assistant-setup.md`, `docs/bugs/2026-12-07_api-ai_shopping-list-and-lost-chat.md`

## 앞뒤 커밋
- 이전: `937fe42` fix(api-ai): explain AI service usage limits and timeouts
- 다음: `2759dce` feat(api-ai): the assistant can snooze reminders
