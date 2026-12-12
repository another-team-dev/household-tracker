---
title: DB 함수: create_household
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The create_household database function: arguments, effects, limits and errors.
related: [docs/data-model/households.md, docs/data-model/reminder-rules.md]
---

# DB 함수: create_household

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

## 부르는 법
```js
await api.rpc('create_household', { household_name: '우리 집' })  // → 새 집의 id (uuid)
```
앱에서는 `enter()`가, 로그인한 사용자에게 집이 하나도 없을 때 자동으로 부릅니다. 이름은 화면 언어의 "우리 집"(`t('myHome')`)입니다.

## 하는 일 (한 트랜잭션)
1. `households`에 한 줄 (이름은 앞뒤 공백 제거, 만든 사람 기록)
2. `household_members`에 부른 사람을 **owner**로
3. 기본 알림 두 개: 기한 7일 전 09:00 / 기한 당일부터 매일 09:00

## 오류
| 상황 | 메시지 | 코드 |
|---|---|---|
| 로그인 안 함 | `Sign in first` | 28000 |
| 이미 5개 집에 속함 | `You can belong to at most 5 households` | 23514 |
| 이름이 비었거나 40자 초과 | 테이블 제약 위반 | 23514 |

## 권한
`SECURITY DEFINER`: 함수가 만든 사람의 권한으로 실행됩니다. 사용자에게는 `households`와 `household_members`에 직접 추가할 권한이 없으므로, **이 함수가 집을 만드는 유일한 길**입니다. 실행 권한은 로그인 사용자(`authenticated`)에게만.

## mock에서
집 하나만 만들 수 있고 집 ID는 고정 문자열입니다. 한도 검사는 없습니다.

## 게스트가 쌓이는 문제
"계정 없이 시작"을 누를 때마다 새 익명 사용자와 새 집이 생깁니다. 테스트를 반복하면 주인 없는 집이 계속 늘어납니다. 정리 방법은 정해져 있지 않습니다 (`TO VERIFY`: Supabase의 익명 사용자 정리 설정).
