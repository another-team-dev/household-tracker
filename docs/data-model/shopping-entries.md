---
title: 테이블: shopping_entries (장보기 목록)
date: 2026-12-12
author: Namheon Kim
area: inventory
type: api
status: final
summary_en: The shopping_entries table, its link to stock items and the purchase reminder added on 4 Dec.
related: [docs/data-model/items.md, docs/implementation/2026-12-11_inventory_shopping-reminder-time.md]
---

# 테이블: shopping_entries (장보기 목록)

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

## 열
| 열 | 설명 |
|---|---|
| `household_id` | 집 |
| `item_id` | 연결된 물품. 물품이 지워지면 NULL (항목은 남음) |
| `name` | 1 ~ 120자 |
| `quantity` | 0보다 커야 함 |
| `unit` | 20자 이하 |
| `checked` | 샀는지 |
| `purchase_remind_at` | 사라고 알릴 시각 (12/4 추가) |

## 물품과의 연결
물품 화면에서 "장보기 목록에 추가"를 하면 `item_id`가 채워집니다. 직접 입력한 항목은 `item_id`가 비어 있습니다. 커밋 `fix(shopping): keep purchases linked to matching stock`이 이 연결을 다룹니다.

## 동시에 고칠 때의 안전장치 (api.js)
- `updatePendingShopping(id, patch, expectedQuantity)`: **아직 안 산 항목만**, 그리고 수량이 내가 본 값과 같을 때만 수정. 가족이 동시에 고치면 한쪽은 `null`을 받고 화면을 새로 그립니다.
- `removePendingShopping(id)`: 안 산 항목만 삭제.

## 구매 알림
- 11/30 파일럿 3번("내일 사라고 알려 줘")에서 나온 요구
- SQL 주석: "선택적인 일회성 알림은 재고가 아니라 장보기 항목에 속한다"
- 안 산 항목 중 알림 시각이 있는 것만 담는 부분 인덱스가 있음
- 2회차 12번(목록에서 알림 시각을 못 바꿈) → PR #20

## 도우미와
- 12/7: 도우미가 "넣었다"고 답했지만 실제로 안 들어간 문제 → PR #10
- 12/11: "장보기에서 빼 줘"라고 하면 지우지 않고 **산 것으로 체크** (PR #23). 재고에는 아무것도 추가하지 않음

## 권한
구성원이면 읽기·추가·수정·삭제 모두 가능.
