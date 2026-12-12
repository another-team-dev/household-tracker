---
title: 커밋 7a534a1: Split the zero-quantity clean-up into its own migration
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Fact sheet for commit 7a534a1 (2026-11-25): Split the zero-quantity clean-up into its own migration
event_date: 2026-11-25
related: [docs/commits/README.md]
---

# 커밋 7a534a1: Split the zero-quantity clean-up into its own migration

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `7a534a1` (7번째 / 전체 97개) |
| 날짜 | 2026-11-25 |
| 작성자 | Antonina Chibisova |
| 크기 | 파일 2개, +6줄 / -5줄 |

## 커밋 메시지 (원문)
```
Split the zero-quantity clean-up into its own migration

The clean-up deletes rows, so it is applied only after confirmation.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `supabase/migrations/20261125000003_snooze_and_date_format.sql` | 수정 | 0 | 5 |
| `supabase/migrations/20261125000004_no_zero_quantity.sql` | 새 파일 | 6 | 0 |

## 살펴볼 점
- DB 마이그레이션이 포함됩니다. 프런트엔드보다 먼저 Supabase에 적용해야 합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `fb427a2` Field hints, live checks, date formats, snooze, simpler reminders
- 다음: `3917725` Archive, reminder defaults with scope, assistant demo
