---
title: 프로토타입 동작: api('supportSend')
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The 'supportSend' operation of the Apps Script prototype: dispatch, handler, errors and its counterpart in the new app.
related: [docs/prototype/overview.md, docs/prototype/operations/README.md]
---

# 프로토타입 동작: api('supportSend')

> **기록 방식:** `apps-script/Code.gs`(v1.3.3)에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 하는 일
개발자에게 문의를 보냅니다. 공유 웹 앱에서는 쓸 수 없다고 응답합니다.

## 부르는 법
`google.script.run`으로 `api('supportSend', args)`

## `api()` 안에서의 분기 (코드 그대로)
```js
// 88번째 줄
if (operation === 'supportSend') {
```

## 처리하는 함수
`supportSend_()` (`apps-script/Code.gs` 1164 ~ 1207번째 줄, 44줄)

## 이 함수가 부르는 다른 함수
`required_()`, `attachment_()`, `locked_()`, `load_()`, `publicState_()`, `get_()`, `id_()`, `now_()`, `save_()`, `receipt_()`

## 낼 수 있는 오류 코드
`VALIDATION`, `LIMIT`, `BUSY`

## 사용자에게 보이는 오류 문구 (한국어, 코드 그대로)
- "요청 식별자"
- "문의 내용"
- "문의에는 사진만 첨부할 수 있어요."
- "문의는 최대 50건까지 보관해요."
- "대화가 길어 새 문의를 시작해 주세요."
- "문의를 전송 중이에요."

## 공통 동작
- 요청마다 `requestId`가 필요하고, 같은 `requestId`가 다시 오면 저장해 둔 결과를 그대로 돌려줍니다(중복 실행 방지). `enter`, `chat`, `supportSend`, `bootstrap`은 이 확인보다 앞에서 처리됩니다.
- 대부분의 동작은 전역 잠금(`locked_`) 안에서 전체 상태를 읽고(`load_`) 다시 씁니다(`save_`). 감사 문서 A3의 원인입니다.

## 새 앱에서는
새 앱에는 없음
