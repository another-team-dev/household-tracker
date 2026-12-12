---
title: 기한(due_date) 계산 규칙
date: 2026-12-12
author: Namheon Kim
area: inventory
type: api
status: final
summary_en: How an item's due date is derived in the database and mirrored in the mock, with worked examples.
related: [docs/data-model/items.md, app/js/api.js]
---

# 기한(due_date) 계산 규칙

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

## 규칙
`items.due_date`는 저장되는 생성 열(generated column)입니다. 앱이 계산해 넣는 것이 아니라 **DB가 항상 다시 계산**합니다.

```
due_date = 둘 중 이른 날(
    date_type이 'none'이면 없음, 아니면 printed_date,
    opened_on + after_opening_days
)
```
Postgres의 `least()`는 NULL을 무시하므로, 한쪽만 있으면 그 값이 기한이 되고 둘 다 없으면 기한이 없습니다.

## 예
| 상황 | printed_date | opened_on | after_opening_days | due_date |
|---|---|---|---|---|
| 안 뜯은 우유 | 12-20 | | | 12-20 |
| 12-10에 뜯은 우유, 개봉 후 5일 | 12-20 | 12-10 | 5 | **12-15** |
| 12-18에 뜯은 우유, 개봉 후 5일 | 12-20 | 12-18 | 5 | **12-20** |
| 날짜 없는 안약, 개봉 후 30일, 12-01 개봉 | | 12-01 | 30 | 12-31 |
| 개봉 후 기간만 적고 아직 안 뜯음 | | | 30 | 없음 |
| 날짜 종류 "없음" | (있어도 무시) | | | 없음 |

## 왜 DB에서 계산하나
- 앱, 도우미 서버, 푸시 전송 함수가 **같은 값**을 봅니다. 세 곳에서 따로 계산하면 어긋날 수 있습니다.
- 인덱스 `items_household_idx (household_id, due_date)`로 "급한 순" 조회가 빠릅니다.

## mock 모드에서
DB가 없으므로 `api.js`의 `derive()`가 같은 규칙을 흉내 냅니다. 규칙을 바꾸면 **SQL과 `derive()` 두 곳**을 함께 고쳐야 합니다.

## 사용성 테스트와의 연결
- 2회차 6번: "개봉일을 넣으면 예상 기한이 바로 보이기를 기대" → PR #22에서 "오늘 개봉" 뒤 실제 기한을 보여 주도록 수정
- 2회차 7번: 과거 날짜 오타가 "800일 지남"으로 저장 → DB는 과거 날짜를 막지 않습니다(이미 지난 물품을 넣을 수도 있으므로). 화면에서 안내 문구로 처리 (PR #22)

## 알려진 한계
교체 주기(`interval_days`)는 `due_date` 식에 들어 있지 않습니다. 교체 예정일은 `printed_date`에 날짜로 들어갑니다. 주기로부터 다음 날짜를 채우는 일은 앱 쪽 동작입니다(정확한 위치 `TO VERIFY`).
