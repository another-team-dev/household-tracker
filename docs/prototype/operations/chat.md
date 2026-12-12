---
title: 프로토타입 동작: api('chat')
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The 'chat' operation of the Apps Script prototype: dispatch, handler, errors and its counterpart in the new app.
related: [docs/prototype/overview.md, docs/prototype/operations/README.md]
---

# 프로토타입 동작: api('chat')

> **기록 방식:** `apps-script/Code.gs`(v1.3.3)에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 하는 일
도우미에게 메시지(글, 첨부)를 보냅니다.

## 부르는 법
`google.script.run`으로 `api('chat', args)`

## `api()` 안에서의 분기 (코드 그대로)
```js
// 87번째 줄
if (operation === 'chat') return { ok: true, data: chatRequest_(args) };
```

## 처리하는 함수
`chatRequest_()` (`apps-script/Code.gs` 1038 ~ 1122번째 줄, 85줄)

## 이 함수가 부르는 다른 함수
`required_()`, `attachment_()`, `locked_()`, `load_()`, `requireChatEpoch_()`, `publicState_()`, `pushChat_()`, `undo_()`, `receipt_()`, `save_()`, `today_()`, `now_()`

## 낼 수 있는 오류 코드
`VALIDATION`, `BUSY`, `LIMIT`, `CONFLICT`

## 사용자에게 보이는 오류 문구 (한국어, 코드 그대로)
- "요청 식별자"
- "메시지나 파일을 입력해 주세요."
- "이전 메시지의 답변을 기다리고 있어요."
- "오늘 AI 요청 한도에 도달했어요. 수동으로는 계속 기록할 수 있어요."
- "전체 앱의 오늘 AI 사용 한도에 도달했어요."
- "메시지를 다시 보내 주세요."

## 공통 동작
- 요청마다 `requestId`가 필요하고, 같은 `requestId`가 다시 오면 저장해 둔 결과를 그대로 돌려줍니다(중복 실행 방지). `enter`, `chat`, `supportSend`, `bootstrap`은 이 확인보다 앞에서 처리됩니다.
- 대부분의 동작은 전역 잠금(`locked_`) 안에서 전체 상태를 읽고(`load_`) 다시 씁니다(`save_`). 감사 문서 A3의 원인입니다.

## 새 앱에서는
`assistant` Edge Function
