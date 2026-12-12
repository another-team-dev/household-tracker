---
title: 테이블: activity_log (활동 기록)
date: 2026-12-12
author: Namheon Kim
area: inventory
type: api
status: final
summary_en: The append-only activity_log table for consumed, wasted, purchased and opened events.
related: [docs/data-model/items.md]
---

# 테이블: activity_log (활동 기록)

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

물품에 일어난 일을 시간순으로 남기는 기록입니다.

## 열
| 열 | 설명 |
|---|---|
| `household_id` | 집 |
| `item_id` | 물품. 지워지면 NULL |
| `shopping_entry_id` | 장보기 항목. 지워지면 NULL |
| `item_name` | **그때의 이름을 복사해 둠** |
| `kind` | `consumed`(사용), `wasted`(폐기), `purchased`(구매), `opened`(개봉) |
| `quantity`, `unit` | 수량, 단위 |
| `happened_at` | 일어난 시각 |

## 왜 이름을 복사하나
물품이 완전히 삭제되어도 "무엇을 버렸는지"는 남아야 낭비 통계를 낼 수 있습니다. `item_id`는 NULL이 되지만 `item_name`은 그대로입니다.

## 권한: 추가만
- 구성원: 읽기와 **추가**만 가능
- 수정·삭제 권한이 없음 → 한번 남긴 기록은 앱에서 고칠 수 없음

## 앱에서
`app.js`의 `log()`가 "1개 사용", "다 씀", "버림", "오늘 개봉" 같은 동작 때 한 줄을 넣습니다.

## 쓰임
- 11/21 Namheon의 영역 제안 2번에 "사용·낭비 통계"가 있었고, 경쟁 앱 메모에서도 NoWaste의 강점으로 "낭비 통계"가 꼽혔습니다.
- 2026-12-12 기준 이 기록을 **통계 화면으로 보여 주는 기능은 확인되지 않습니다** (`TO VERIFY`). 자료는 쌓이고 있으므로 "앞으로의 개선"으로 제안할 수 있습니다.

## 되돌리기와의 관계
되돌리기(Undo)를 눌렀을 때 이미 남긴 활동 기록이 어떻게 되는지는 확인이 필요합니다 (`TO VERIFY`). 권한상 삭제는 불가능합니다.
