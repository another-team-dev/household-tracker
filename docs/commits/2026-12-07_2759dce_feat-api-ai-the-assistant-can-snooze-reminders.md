---
title: 커밋 2759dce: feat(api-ai): the assistant can snooze reminders
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit 2759dce (2026-12-07): feat(api-ai): the assistant can snooze reminders
event_date: 2026-12-07
related: [docs/commits/README.md, docs/pull-requests/pr-10.md]
---

# 커밋 2759dce: feat(api-ai): the assistant can snooze reminders

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `2759dce` (63번째 / 전체 97개) |
| 날짜 | 2026-12-07 |
| 작성자 | Claude Code 세션 (커밋 작성자 이름이 Claude로 남음) |
| 종류 | `feat`, 범위 `api-ai` |
| 크기 | 파일 8개, +167줄 / -19줄 |
| 들어간 PR | #10 |

## 커밋 메시지 (원문)
```
feat(api-ai): the assistant can snooze reminders

"Snooze my reminders until tomorrow" now works from the chat. The app sends what its Reminders
screen shows (due items and purchase reminders) and the local time; on Supabase the rows are read
again from the database. The answer's "remind" list is checked (known ids, future times or null)
and saved with Undo.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/api.js` | 수정 | 2 | 1 |
| `app/js/app.js` | 수정 | 30 | 3 |
| `docs/assistant-setup.md` | 수정 | 5 | 4 |
| `docs/decisions/2026-12-07_api-ai_assistant-snoozes-reminders.md` | 새 파일 | 26 | 0 |
| `supabase/functions/assistant/index.ts` | 수정 | 15 | 1 |
| `supabase/functions/assistant/logic.js` | 수정 | 35 | 9 |
| `tests/assistant_logic.test.mjs` | 수정 | 33 | 1 |
| `tests/pilot_e2e.py` | 수정 | 21 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `chatKey`, `catNamed`, `aiOp`, `applyAssistantChanges`, `askAI`, `vAssistant`
- `app/js/api.js`: `createApi`
- `supabase/functions/assistant/logic.js`: `readRequest`, `extractJson`, `normalize`, `isDate`
- `supabase/functions/assistant/index.ts`: `serveSupabase`

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 문서가 함께 들어갔습니다: `docs/assistant-setup.md`, `docs/decisions/2026-12-07_api-ai_assistant-snoozes-reminders.md`

## 앞뒤 커밋
- 이전: `d87dd1a` fix(api-ai): shopping list from the assistant, names as written, chat kept after reopening
- 다음: `ed35e7b` feat(assistant): continue item forms in chat
