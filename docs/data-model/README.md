---
title: data-model 폴더 안내: 테이블 한눈에
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: Index of the database tables and how they relate, one document per table.
related: [docs/00-overview/architecture.md, supabase/migrations/20261125000001_core_schema.sql]
---

# data-model 폴더 안내: 테이블 한눈에

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

Supabase(Postgres)의 테이블을 하나씩 설명합니다. 근거는 `supabase/migrations/`의 SQL 9개입니다.

## 관계
```
auth.users ──< household_members >── households
                                        │
        ┌───────────┬───────────────┬───┴────────┬──────────────┐
   categories ──< items ──< reminder_rules   shopping_entries   activity_log
                    │└──< notifications
auth.users ──< push_subscriptions ──< push_deliveries
auth.users ── user_settings
(서버 전용) assistant_request_counts
```

## 테이블 12개
| 테이블 | 한 줄 설명 | 문서 |
|---|---|---|
| `households` | 집 | `households.md` |
| `household_members` | 누가 어느 집 구성원인지 | `household-members.md` |
| `categories` | 분류 | `categories.md` |
| `items` | 물품 | `items.md` |
| `reminder_rules` | 알림 규칙 | `reminder-rules.md` |
| `notifications` | 발생한 알림 기록 | `notifications.md` |
| `push_subscriptions` | 기기별 푸시 주소 | `push-subscriptions.md` |
| `push_deliveries` | 푸시 전송 장부 | `push-deliveries.md` |
| `shopping_entries` | 장보기 목록 | `shopping-entries.md` |
| `activity_log` | 사용·폐기·구매·개봉 기록 | `activity-log.md` |
| `user_settings` | 사용자별 설정 | `user-settings.md` |
| `assistant_request_counts` | 도우미 하루 사용량 | `assistant-request-counts.md` |

## 함께 읽을 문서
- `due-date-rule.md`: 기한이 계산되는 규칙
- `row-level-security.md`: 누가 무엇을 읽고 쓸 수 있나
- `integrity-triggers.md`: 자동으로 지켜지는 규칙
- `migrations-history.md`: 스키마가 바뀌어 온 순서

## 공통 규칙
- 기본 키는 모두 `uuid` (`gen_random_uuid()`)
- 집에 속한 행은 모두 `household_id`를 갖고, 집이 지워지면 함께 지워짐 (`on delete cascade`)
- 익명(anon) 역할에는 아무 권한도 없음. 로그인(게스트 포함)해야 쓸 수 있음
