---
title: 커밋 937fe42: fix(api-ai): explain AI service usage limits and timeouts
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit 937fe42 (2026-12-06): fix(api-ai): explain AI service usage limits and timeouts
event_date: 2026-12-06
related: [docs/commits/README.md, docs/pull-requests/pr-09.md]
---

# 커밋 937fe42: fix(api-ai): explain AI service usage limits and timeouts

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `937fe42` (61번째 / 전체 97개) |
| 날짜 | 2026-12-06 |
| 작성자 | Claude Code 세션 (커밋 작성자 이름이 Claude로 남음) |
| 종류 | `fix`, 범위 `api-ai` |
| 크기 | 파일 9개, +58줄 / -7줄 |
| 들어간 PR | #9 |

## 커밋 메시지 (원문)
```
fix(api-ai): explain AI service usage limits and timeouts

POSTECH answered 429 "Credit rate limit exceeded" in the public app and
the chat only said "(provider)". The function now returns a short reason
(provider_limit, provider_timeout, provider_key) and the chat explains it.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 4 | 1 |
| `app/js/i18n-ru.js` | 수정 | 2 | 0 |
| `app/js/i18n.js` | 수정 | 2 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `docs/bugs/2026-12-06_api-ai_postech-credit-rate-limit.md` | 새 파일 | 30 | 0 |
| `supabase/functions/assistant/index.ts` | 수정 | 6 | 2 |
| `supabase/functions/assistant/logic.js` | 수정 | 2 | 2 |
| `tests/assistant_logic.test.mjs` | 수정 | 8 | 0 |
| `tests/e2e.py` | 수정 | 3 | 1 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `aiError`
- `supabase/functions/assistant/logic.js`: `callModel`
- `supabase/functions/assistant/index.ts`: `serveSupabase`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `aiBusy` | The AI service has reached its usage limit for now. Try again in a little while, or add th | AI 서비스 사용량 한도에 걸렸어요. 잠시 후 다시 시도하거나 직접 추가해 주세요. |
| `aiSlow` | The AI service took too long to answer. Please try again. | AI 서비스 응답이 너무 늦어요. 다시 시도해 주세요. |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 문서가 함께 들어갔습니다: `docs/bugs/2026-12-06_api-ai_postech-credit-rate-limit.md`

## 앞뒤 커밋
- 이전: `8b82c79` fix(assistant): keep undo on partial saves and hold uncertain dates
- 다음: `d87dd1a` fix(api-ai): shopping list from the assistant, names as written, chat kept after reopening
