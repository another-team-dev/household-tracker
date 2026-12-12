---
title: 테이블: items (물품)
date: 2026-12-12
author: Namheon Kim
area: inventory
type: api
status: final
summary_en: The items table column by column, with the constraints that encode the product rules.
related: [docs/data-model/due-date-rule.md, docs/data-model/reminder-rules.md, docs/00-overview/glossary.md]
---

# 테이블: items (물품)

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

앱의 중심 테이블입니다. 9개 마이그레이션 중 4개가 이 테이블을 건드립니다.

## 기본 정보
| 열 | 형식 | 설명 |
|---|---|---|
| `id`, `household_id` | uuid | |
| `category_id` | uuid, NULL 가능 | NULL = 분류 없음 |
| `name` | text | 1 ~ 120자 |
| `quantity` | numeric(9,2) | 0 이상, 기본 1 |
| `unit` | text | 20자 이하 |
| `location` | text | 80자 이하 |
| `notes` | text | 1,000자 이하 |

## 날짜
| 열 | 설명 |
|---|---|
| `date_type` | `expiration`(소비기한), `sellBy`(유통기한), `bestBefore`(품질유지기한), `replaceBy`(교체 예정일), `none` |
| `printed_date` | 포장에 인쇄된 날짜 또는 계획한 교체일 |
| `estimated` | 날짜가 추정인지 |
| `manufactured_on` | 제조일 |
| `acquired_on` | 들인 날, 기본 오늘 |
| `after_opening_days` | 개봉 후 N일 이내 사용 (1 ~ 3650) |
| `opened_on` | 실제 개봉한 날 |
| `interval_days` | 교체 주기 (1 ~ 3650) |
| `planned_install_on` | 설치 예정일 (12/4 추가) |
| `due_date` | **자동 계산.** 직접 쓸 수 없음 |

`after_opening_days`와 `opened_on`은 서로를 요구하지 않습니다. 개봉 후 기간은 물품을 넣을 때 포장에서 옮겨 적고, 개봉일은 나중에 실제로 연 날 채웁니다. 프로토타입 감사 R3("개봉일 없이는 개봉 후 기간을 저장할 수 없다")를 고친 설계입니다.

## 상태
| 열 | 설명 |
|---|---|
| `running_out` | 떨어져 감 표시 |
| `snoozed_until` | 이 시각까지 알림 목록에서 숨김 (11/25 추가) |
| `archived_at` | 보관함으로 옮긴 시각 (11/25 추가) |
| `archive_reason` | `used`, `wasted`, `removed` |

## 제약
- `planned_install_on`은 `date_type = 'replaceBy'`이고 `interval_days`가 있을 때만 허용
- 분류는 같은 집의 것이어야 함 (트리거)

## 앱에서 "있는 물품"의 뜻
`load()`는 `archived_at`이 있거나 수량이 0 이하인 물품을 목록에서 빼서 보관함으로 보냅니다. "수량 0인 것은 남기지도 세지도 않는다"(app.js 주석).

## 12/7에 나온 미해결 입력
"유통기한: 24개월"처럼 **제조일 + 기간**으로 표시된 제품. `manufactured_on` 열은 있지만 "제조 후 N개월"을 담는 열은 없습니다.
