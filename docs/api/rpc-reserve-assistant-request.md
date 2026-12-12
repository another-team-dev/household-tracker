---
title: DB 함수: reserve_assistant_request
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: api
status: final
summary_en: The reserve_assistant_request database function that atomically counts one assistant request against the user and project daily budgets.
related: [docs/data-model/assistant-request-counts.md, docs/architecture/assistant-request-flow.md]
---

# DB 함수: reserve_assistant_request

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

## 누가 부르나
`assistant` Edge Function만 (관리자 키로). 앱과 사용자는 부를 수 없습니다.
```ts
const budget = await admin.rpc('reserve_assistant_request', { target: user.id })
// budget.data === true  → 진행
// budget.data === false → 429 "limit"
// budget.error          → 503 "unavailable"
```

## 하는 일
오늘(UTC) 날짜로:
1. 사용자 칸의 숫자를 1 올림. 단 **12 미만일 때만.** 못 올리면 `false`
2. 전체(`global`) 칸의 숫자를 1 올림. 단 **100 미만일 때만.** 못 올리면 `false`
3. 7일보다 오래된 줄 삭제
4. `true`

## "원자적"이라는 뜻
"읽고 → 비교하고 → 쓰기"를 따로 하면 동시에 온 두 요청이 둘 다 통과할 수 있습니다. 이 함수는 `insert … on conflict do update … where count < 한도` 한 문장으로 처리해서, 동시에 와도 한도를 넘지 않습니다.

## 알아 둘 동작
- 1번이 성공하고 2번에서 막히면(전체 한도) 함수는 `false`를 돌려줍니다. 한 함수 호출은 한 트랜잭션이지만 예외가 아니라 정상 반환이므로, **사용자 칸의 숫자는 올라간 채로 남는 것으로 보입니다** (`TO VERIFY`). 전체 한도가 찬 날에는 개인 횟수도 헛되이 줄어듭니다.
- AI 호출이 실패해도(시간 초과 등) 예약은 되돌리지 않습니다. 실패한 시도도 횟수에 들어갑니다.
- 사용량을 세는 시점은 **AI를 부르기 직전**입니다. 세션·집·설정 검사에서 걸린 요청은 세지 않습니다.

## 화면에서
429를 받으면 `api.js`가 `assistantLimit: true`를 붙이고, 채팅이 한도 안내를 보여 줍니다. 12/6 PR #9(`fix(api-ai): explain AI service usage limits and timeouts`)에서 우리 쪽 한도와 AI 서비스 쪽 한도를 구분해 설명하도록 했습니다.

## 한도를 바꾸려면
숫자 12와 100은 함수 본문에 직접 들어 있습니다. 바꾸려면 `create or replace function`으로 함수를 다시 정의하는 **새 마이그레이션**이 필요합니다. 기존 마이그레이션 파일을 고치면 안 됩니다(이미 적용됨).
