---
title: 커밋 86a0233: feat(api-ai): give the assistant a guide to the app
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit 86a0233 (2026-12-11): feat(api-ai): give the assistant a guide to the app
event_date: 2026-12-11
related: [docs/commits/README.md, docs/pull-requests/pr-15.md]
---

# 커밋 86a0233: feat(api-ai): give the assistant a guide to the app

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `86a0233` (76번째 / 전체 97개) |
| 날짜 | 2026-12-11 |
| 작성자 | Antonina Chibisova |
| 종류 | `feat`, 범위 `api-ai` |
| 크기 | 파일 3개, +105줄 / -0줄 |
| 들어간 PR | #15 |

## 커밋 메시지 (원문)
```
feat(api-ai): give the assistant a guide to the app

Asked "How do I get my ID?" or how to get push notifications, the assistant
talked about a milk reminder (usability session 2). The system prompt now
includes a guide to screens and settings, with button names taken from the
i18n files in the language of the user's screen. Takes effect only after
the assistant function is deployed.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `supabase/functions/assistant/app_guide.js` | 새 파일 | 76 | 0 |
| `supabase/functions/assistant/logic.js` | 수정 | 4 | 0 |
| `tests/assistant_logic.test.mjs` | 수정 | 25 | 0 |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `6a9e439` docs(design): assistant entry on the new item form (implementation, test checklist)
- 다음: `6ba0f84` docs(api-ai): app guide for the assistant (decision, implementation, test checklist)
