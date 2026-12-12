---
title: 자동으로 지켜지는 규칙: 트리거와 제약
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The triggers and check constraints that keep data consistent regardless of what the app sends.
related: [docs/data-model/README.md]
---

# 자동으로 지켜지는 규칙: 트리거와 제약

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

앱 코드가 실수해도 DB가 막아 주는 규칙들입니다.

## 트리거 1. `touch_updated_at`
`households`, `categories`, `items`, `reminder_rules`, `shopping_entries`, `user_settings`를 수정할 때마다 `updated_at`을 지금 시각으로 바꿉니다. 도우미 서버가 "최근에 고친 순"으로 물품 80개를 읽을 때 이 값을 씁니다.

## 트리거 2. `check_same_household`
"가리키는 대상은 같은 집 것이어야 한다."
- 물품의 분류는 같은 집의 분류여야 함 → 아니면 `Category belongs to another household`
- 알림 규칙, 알림, 장보기 항목, 활동 기록이 가리키는 물품은 같은 집의 물품이어야 함 → 아니면 `Item belongs to another household`

RLS만으로는 "A 집의 구성원이 B 집 물품의 ID를 알아내 자기 집 규칙에 연결"하는 것을 막지 못하므로 따로 둔 장치입니다.

## 값의 범위 (check 제약)
| 대상 | 규칙 |
|---|---|
| 집 이름 | 1 ~ 40자 |
| 분류 이름 | 1 ~ 60자 |
| 분류 색 | `#` + 16진수 6자리 |
| 물품 이름 | 1 ~ 120자 |
| 물품 수량 | 0 이상 |
| 장보기 수량 | 0보다 큼 |
| 개봉 후 기간, 교체 주기 | 1 ~ 3650일 |
| 알림 간격 | 0 ~ 10000 |
| 반복 횟수 | 1 ~ 100 |
| 반복 간격 | 분 단위면 5 이상 |
| 설치 예정일 | 교체형 물품이고 주기가 있을 때만 |

## 삭제할 때 따라 일어나는 일
| 지우는 것 | 함께 지워짐 | 연결만 끊김 (NULL) |
|---|---|---|
| 집 | 구성원, 분류, 물품, 규칙, 알림, 장보기, 활동 기록 | |
| 분류 | | 물품의 분류 |
| 물품 | 그 물품의 규칙, 알림 | 장보기 항목, 활동 기록 |
| 집 기본 알림 | | 그것을 따라온 규칙의 `template_id` |
| 사용자 | 구성원 행, 구독, 설정, **그 사람이 만든 집** | |

마지막 줄은 주의가 필요합니다. `households.created_by`가 `on delete cascade`라서 **집을 만든 사용자가 삭제되면 집 전체가 지워집니다.** 게스트 계정을 정리하거나 Google 계정으로 옮길 때 원래 사용자를 지우면 안 됩니다.

## mock 모드와의 차이
`api.js`의 mock은 기한 계산, 기본값, 물품 삭제 시 규칙 삭제, 분류 삭제 시 연결 끊기를 흉내 내지만 **위의 범위 제약과 같은 집 검사는 하지 않습니다.** mock에서 통과한 테스트가 실제 DB에서 막힐 수 있습니다.
