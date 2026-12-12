---
title: 커밋 e21a626: feat(platform): remind-later buttons on phone notifications
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Fact sheet for commit e21a626 (2026-12-11): feat(platform): remind-later buttons on phone notifications
event_date: 2026-12-11
related: [docs/commits/README.md, docs/pull-requests/pr-17.md]
---

# 커밋 e21a626: feat(platform): remind-later buttons on phone notifications

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `e21a626` (80번째 / 전체 97개) |
| 날짜 | 2026-12-11 |
| 작성자 | Antonina Chibisova |
| 종류 | `feat`, 범위 `platform` |
| 크기 | 파일 5개, +60줄 / -5줄 |
| 들어간 PR | #17 |

## 커밋 메시지 (원문)
```
feat(platform): remind-later buttons on phone notifications

Item notifications get "In 5 minutes" and "Tomorrow 09:00". A tap opens
the item with ?later=…; the signed-in app puts the reminder off and shows
Undo. The every-minute job already re-sends when the time comes.
Buttons appear once send-reminders is deployed too.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 11 | 0 |
| `app/sw.js` | 수정 | 8 | 2 |
| `supabase/functions/_shared/push.mjs` | 수정 | 11 | 2 |
| `tests/e2e.py` | 수정 | 9 | 0 |
| `tests/push.mjs` | 수정 | 21 | 1 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `render`

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `7c7abbe` docs(api-ai): several photos in one message (decision, implementation, test checklist, api field)
- 다음: `45e4d91` docs(platform): remind-later buttons on notifications (decision, implementation, test checklist)
