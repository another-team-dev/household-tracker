---
title: 커밋 8c8a97a: feat(reminders): separate expiry snooze from repurchase reminders
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Fact sheet for commit 8c8a97a (2026-12-03): feat(reminders): separate expiry snooze from repurchase reminders
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 8c8a97a: feat(reminders): separate expiry snooze from repurchase reminders

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `8c8a97a` (21번째 / 전체 98개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `feat`, 범위 `reminders` |
| 크기 | 파일 1개, +5줄 / -0줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
feat(reminders): separate expiry snooze from repurchase reminders
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `supabase/migrations/20261203072713_shopping_purchase_reminders.sql` | 새 파일 | 5 | 0 |

## 살펴볼 점
- DB 마이그레이션이 포함됩니다. 프런트엔드보다 먼저 Supabase에 적용해야 합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `854879e` fix(inventory): clarify duplicate item choices
- 다음: `b27a92a` feat(reminders): surface snooze and repurchase actions
