---
title: 마이그레이션: 20261125000003_snooze_and_date_format.sql
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: What the migration 20261125000003_snooze_and_date_format.sql creates and changes, extracted from the SQL.
related: [docs/data-model/migrations-history.md, docs/data-model/README.md]
---

# 마이그레이션: 20261125000003_snooze_and_date_format.sql

> **기록 방식:** `main` 브랜치(커밋 `3dbe4a1`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 목적
"나중에 알림"과 날짜 형식.

## 파일
`supabase/migrations/20261125000003_snooze_and_date_format.sql` (6줄)

## 파일 머리의 설명 (원문)
> "Remind me later": an item can be hidden from the reminders list until a chosen moment.
> Each person chooses how dates are typed and shown (Korea: 2026.12.13, Russia: 13.12.2026, …).

## 하는 일
| 종류 | 대상 |
|---|---|
| 열 추가 | `items.snoozed_until` |
| 열 추가 | `user_settings.date_format` |

행 수준 보안 정책 0개, 권한 부여(`grant`) 0줄, 권한 회수(`revoke`) 0줄.

## 이 파일을 건드린 커밋
| 날짜 | 커밋 | 작성자 | 메시지 |
|---|---|---|---|
| 2026-12-03 | `a4b15cc` | pbeomsoon | feat(ui): redesign welcome, home and inventory navigation |
| 2026-11-25 | `7a534a1` | anthony-chibis | Split the zero-quantity clean-up into its own migration |
| 2026-11-25 | `fb427a2` | anthony-chibis | Field hints, live checks, date formats, snooze, simpler reminders |

## 되돌릴 때
되돌리는 스크립트(down migration)는 저장소에 없습니다. 되돌리려면 반대 동작을 하는 새 마이그레이션을 써야 합니다.

## 적용 순서
파일 이름 앞의 숫자 순서대로 적용합니다. 프런트엔드를 올리기 **전에** 먼저 적용합니다 (README).
