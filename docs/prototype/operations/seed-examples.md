---
title: 프로토타입 동작: api('seedExamples')
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The 'seedExamples' operation of the Apps Script prototype: dispatch, handler, errors and its counterpart in the new app.
related: [docs/prototype/overview.md, docs/prototype/operations/README.md]
---

# 프로토타입 동작: api('seedExamples')

> **기록 방식:** `apps-script/Code.gs`(v1.3.3)에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 하는 일
예시 물품을 채워 넣습니다.

## 부르는 법
`google.script.run`으로 `api('seedExamples', args)`

## `api()` 안에서의 분기 (코드 그대로)
```js
// 118번째 줄
else if (operation === 'seedExamples') result = seedExamples_(s);
```

## 처리하는 함수
`seedExamples_()` (`apps-script/Code.gs` 688 ~ 702번째 줄, 15줄)

## 이 함수가 부르는 다른 함수
`inventorySnapshot_()`, `now_()`, `addDays_()`, `today_()`, `normalizeItem_()`, `remember_()`

## 낼 수 있는 오류 코드
`VALIDATION`

## 사용자에게 보이는 오류 문구 (한국어, 코드 그대로)
- "예시 물품은 빈 목록에서만 추가할 수 있어요."
- "생활용품"
- "플레인 요거트"
- "정수기 필터"
- "욕실 수납장"
- "주방 세제"

## 공통 동작
- 요청마다 `requestId`가 필요하고, 같은 `requestId`가 다시 오면 저장해 둔 결과를 그대로 돌려줍니다(중복 실행 방지). `enter`, `chat`, `supportSend`, `bootstrap`은 이 확인보다 앞에서 처리됩니다.
- 대부분의 동작은 전역 잠금(`locked_`) 안에서 전체 상태를 읽고(`load_`) 다시 씁니다(`save_`). 감사 문서 A3의 원인입니다.

## 새 앱에서는
새 앱에는 없음 (온보딩으로 대체, `TO VERIFY`)
