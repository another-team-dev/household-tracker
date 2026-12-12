---
title: 테이블: notifications (발생한 알림)
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The notifications table from the core schema and how its role compares with the later push_deliveries ledger.
related: [docs/data-model/push-deliveries.md, docs/architecture/push-delivery-flow.md]
---

# 테이블: notifications (발생한 알림)

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

11/25 첫 스키마에서 "알림이 한 번 울릴 때마다 한 줄"을 남기려고 만든 테이블입니다.

## 열
| 열 | 설명 |
|---|---|
| `household_id`, `item_id` | 집, 물품 |
| `rule_id` | 어느 규칙에서 나왔는지. 규칙이 지워지면 NULL |
| `fire_at` | 울릴 시각 |
| `sent_at` | 보낸 시각 |
| `handled_at` | 사용자가 처리한 시각 |
| `snoozed_until` | 미룬 시각 |

같은 (물품, 규칙, 시각) 조합은 한 번만 (`unique`).

## 권한
- 구성원: 읽기, 그리고 `handled_at`과 `snoozed_until` 두 열만 수정
- 줄을 만드는 것은 서버만 (SQL 주석: "예약된 서버 함수가 쓴다, 4단계")

## 현재 쓰임
12/4에 푸시를 실제로 구현할 때는 이 테이블 대신 **`push_deliveries`** 장부와 `claim_push_reminders()` 함수가 만들어졌습니다. 2026-12-12 기준 코드에서:
- `supabase/functions/send-reminders/index.ts`는 `push_deliveries`만 씁니다.
- `app/js/api.js`의 테이블 목록(`TABLES`)에 `notifications`가 없습니다.
- "나중에 알림"은 `items.snoozed_until`로 처리합니다.

따라서 이 테이블은 **설계 단계의 흔적으로 남아 있고 사용되지 않는 것으로 보입니다** (`TO VERIFY`: 다른 곳에서 쓰는지).

## 정리 후보
쓰지 않는 것이 확인되면 새 마이그레이션으로 지우거나, "알림 이력" 화면을 만들 때 다시 쓸 수 있습니다. 지금 건드릴 필요는 없습니다.
