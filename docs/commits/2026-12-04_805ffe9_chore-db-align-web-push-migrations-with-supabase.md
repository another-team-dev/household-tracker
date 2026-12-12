---
title: 커밋 805ffe9: chore(db): align web push migrations with Supabase history
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Fact sheet for commit 805ffe9 (2026-12-04): chore(db): align web push migrations with Supabase history
event_date: 2026-12-04
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 805ffe9: chore(db): align web push migrations with Supabase history

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `805ffe9` (45번째 / 전체 97개) |
| 날짜 | 2026-12-04 |
| 작성자 | Beomsoon Park |
| 종류 | `chore`, 범위 `db` |
| 크기 | 파일 2개, +0줄 / -0줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
chore(db): align web push migrations with Supabase history
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `supabase/migrations/{20261203072713_shopping_purchase_reminders.sql => 20261204083116_shopping_purchase_reminders.sql}` | 수정 | 0 | 0 |
| `supabase/migrations/{20261203072904_web_push_delivery.sql => 20261204083117_web_push_delivery.sql}` | 수정 | 0 | 0 |

## 살펴볼 점
- DB 마이그레이션이 포함됩니다. 프런트엔드보다 먼저 Supabase에 적용해야 합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `bb6cec6` feat(push): integrate scheduled device notifications
- 다음: `c350dfc` chore(push): activate the production VAPID public key
