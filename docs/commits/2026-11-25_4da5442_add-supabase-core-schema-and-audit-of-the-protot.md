---
title: 커밋 4da5442: Add Supabase core schema and audit of the prototype
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Fact sheet for commit 4da5442 (2026-11-25): Add Supabase core schema and audit of the prototype
event_date: 2026-11-25
related: [docs/commits/README.md, docs/pull-requests/pr-01.md]
---

# 커밋 4da5442: Add Supabase core schema and audit of the prototype

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `4da5442` (2번째 / 전체 97개) |
| 날짜 | 2026-11-25 |
| 작성자 | Antonina Chibisova |
| 크기 | 파일 2개, +477줄 / -0줄 |
| 들어간 PR | #1 |

## 커밋 메시지 (원문)
```
Add Supabase core schema and audit of the prototype

Tables for households, members, categories, items, reminder rules,
notifications, push subscriptions, shopping list and activity log,
with row-level security so only household members can read or write.

Reminders become rules (several per item, offsets in minutes to weeks,
repeats). "Usable after opening" no longer needs an opening date.

docs/audit-v1.3.3.md lists the bugs found while reading the prototype.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `docs/audit-v1.3.3.md` | 새 파일 | 61 | 0 |
| `supabase/migrations/20261125000001_core_schema.sql` | 새 파일 | 416 | 0 |

## 살펴볼 점
- DB 마이그레이션이 포함됩니다. 프런트엔드보다 먼저 Supabase에 적용해야 합니다.
- 문서가 함께 들어갔습니다: `docs/audit-v1.3.3.md`

## 앞뒤 커밋
- 이전: `7ea19b3` Import Apps Script prototype v1.3.3 as baseline
- 다음: `e5726f6` Add live-test results to the prototype audit
