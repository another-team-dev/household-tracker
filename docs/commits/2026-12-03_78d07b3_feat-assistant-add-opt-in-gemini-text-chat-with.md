---
title: 커밋 78d07b3: feat(assistant): add opt-in Gemini text chat with review
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit 78d07b3 (2026-12-03): feat(assistant): add opt-in Gemini text chat with review
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 78d07b3: feat(assistant): add opt-in Gemini text chat with review

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `78d07b3` (28번째 / 전체 97개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `feat`, 범위 `assistant` |
| 크기 | 파일 8개, +205줄 / -5줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
feat(assistant): add opt-in Gemini text chat with review
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/api.js` | 수정 | 13 | 0 |
| `app/js/app.js` | 수정 | 41 | 5 |
| `app/js/config.js` | 수정 | 3 | 0 |
| `app/js/i18n.js` | 수정 | 5 | 0 |
| `app/styles.css` | 수정 | 3 | 0 |
| `docs/assistant-setup.md` | 새 파일 | 20 | 0 |
| `supabase/functions/assistant/index.ts` | 새 파일 | 91 | 0 |
| `supabase/migrations/20261203072919_assistant_request_budget.sql` | 새 파일 | 29 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `vAssistant`, `A`
- `app/js/api.js`: `supabaseApi`, `mockApi`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `assistantMockNote` | Local test: messages are echoed without sending them to AI. | 로컬 테스트에서는 메시지를 AI에 보내지 않고 그대로 표시해요. |
| `assistantMessage` | Ask about your inventory | 재고에 대해 물어보세요 |
| `assistantLimit` | Daily assistant limit reached. Try again tomorrow. | 오늘 도우미 사용 한도에 도달했어요. 내일 다시 시도해 주세요. |
| `assistantUnavailable` | The assistant could not answer. Try again or add the item by hand. | 도우미가 답하지 못했어요. 다시 시도하거나 물품을 직접 추가해 주세요. |
| `saveSuggested` | Save these items | 이 물품 저장 |

## 살펴볼 점
- DB 마이그레이션이 포함됩니다. 프런트엔드보다 먼저 Supabase에 적용해야 합니다.
- 문서가 함께 들어갔습니다: `docs/assistant-setup.md`

## 앞뒤 커밋
- 이전: `648916e` fix(assistant): confirm before saving demo items
- 다음: `5df5284` feat(i18n): add Russian interface and preferences
