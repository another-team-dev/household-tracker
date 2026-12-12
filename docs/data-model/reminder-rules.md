---
title: 테이블: reminder_rules (알림 규칙)
date: 2026-12-12
author: Namheon Kim
area: inventory
type: api
status: final
summary_en: The reminder_rules table: anchors, offsets, repeats, household defaults and templates.
related: [docs/architecture/push-delivery-flow.md, docs/data-model/items.md]
---

# 테이블: reminder_rules (알림 규칙)

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

프로토타입에서는 알림 설정이 "며칠 전" 숫자 하나였습니다(감사 R2). 새 앱은 물품 하나에 규칙을 여러 개 둘 수 있습니다.

## 열
| 열 | 설명 |
|---|---|
| `item_id` | 물품. **NULL이면 집 기본 알림**(자기 규칙이 없는 모든 물품에 적용) |
| `anchor` | 기준: `due`(기한), `opened`(개봉일), `fixed`(정한 시각) |
| `offset_amount`, `offset_unit` | 간격. 단위는 minutes, hours, days, weeks |
| `at_time` | 알릴 시각, 기본 09:00 (집의 시간대 기준) |
| `fixed_at` | `anchor = 'fixed'`일 때의 정확한 시각 |
| `repeat_every_amount`, `repeat_every_unit` | 반복 간격 |
| `repeat_count` | 반복 횟수. NULL이면 처리할 때까지 계속 |
| `enabled` | 켜짐 여부 |
| `template_id` | 이 규칙이 따라온 집 기본 알림 (11/25 추가) |
| `applies_from` | 집 기본 알림에서 "이 시점 이후 추가된 물품에만" (11/25 추가) |

## 첫 알림 시각
- `due`: 기한 날의 `at_time`에서 offset만큼 **앞**
- `opened`: 개봉일의 `at_time`에서 offset만큼 **뒤**
- `fixed`: `fixed_at` 그대로

## 제약
- `fixed`이면 `fixed_at` 필수, 아니면 비어 있어야 함
- 반복 간격의 숫자와 단위는 둘 다 있거나 둘 다 없어야 함
- 반복 횟수는 반복 간격이 있을 때만
- **5분보다 촘촘한 반복은 거부**

## 집을 만들 때 생기는 기본 알림 두 개
1. 기한 7일 전 09:00
2. 기한 당일 09:00부터 **매일**, 처리할 때까지

## 기본 알림을 고칠 때
물품의 알림을 "기본으로" 만들면 적용 범위를 묻습니다: 모든 물품 / 새 물품만 / 새 물품과 알림 없는 물품. 매번 묻지 않게 `user_settings.template_scope`에 기억할 수 있습니다.

## 사용성 테스트에서
- 2회차 11번: "알림 변경"에 저장 버튼이 없어 저장됐는지 불안 → 자동 저장 방식이라 생긴 문제
- 11/30 파일럿 4번: "반복" 설정으로 원하는 것을 할 수 있었지만 참여자가 알아채지 못함
