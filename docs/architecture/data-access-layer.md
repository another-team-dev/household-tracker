---
title: 데이터 접근 계층: api.js
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The single data interface in app/js/api.js with its two implementations (Supabase and in-memory mock), method by method.
related: [docs/architecture/run-modes.md, docs/data-model/integrity-triggers.md]
---

# 데이터 접근 계층: api.js

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

`app.js`는 DB를 직접 부르지 않고 `api` 객체만 씁니다. `createApi()`가 주소에 `?mock`이 있으면 메모리 구현을, 없으면 Supabase 구현을 돌려줍니다. 두 구현은 **같은 메서드**를 가집니다.

## 메서드
| 메서드 | 하는 일 | Supabase 구현 |
|---|---|---|
| `user()` | 지금 로그인한 사용자 | `auth.getSession()` |
| `signInGuest()` | 게스트로 시작 | `auth.signInAnonymously()` |
| `signOut()` | 로그아웃 | `auth.signOut()` |
| `signInWithGoogle()` | Google로 로그인 (2026-12-14 추가). 실제 구현은 페이지를 떠나 `false`, mock은 바로 끝나 `true` | `auth.signInWithOAuth({ provider: 'google' })` |
| `linkGoogle()` | 게스트에 Google identity 연결, user id 유지 (2026-12-14 추가) | `auth.linkIdentity({ provider: 'google' })` |
| `households()` | 내가 속한 집들 (역할 포함, 최근 참여 순) | `household_members` + `households` |
| `rpc(name, args)` | DB 함수 호출 | `create_household`, `join_household` |
| `select(table, householdId)` | 한 집의 모든 행 | `eq('household_id', …)` |
| `insert(table, row)` | 한 줄 추가하고 돌려받기 | |
| `update(table, id, patch)` | 한 줄 수정하고 돌려받기 | |
| `remove(table, id)` | 한 줄 삭제 | |
| `insertItems(rows)` | 물품 여러 개 한 번에 | 도우미가 여러 개를 추가할 때 |
| `updatePendingShopping(id, patch, expected)` | 안 산 장보기 항목만, 수량이 예상과 같을 때만 수정 | 조건이 안 맞으면 `null` |
| `removePendingShopping(id)` | 안 산 항목만 삭제 | |
| `askAssistant(payload)` | 도우미 호출 | `functions.invoke('assistant')` |
| `savePushSubscription(row)`, `removePushSubscription(userId, endpoint)` | 푸시 구독 저장·삭제 | mock에는 없음 |
| `settings(userId)`, `saveSettings(userId, patch)` | 사용자 설정 | upsert |

## 오류 처리
- 일반 메서드: Supabase가 오류를 주면 그 메시지로 `Error`를 던짐
- `askAssistant`: 화면이 설명할 수 있게 `code`를 붙임

| code | 뜻 |
|---|---|
| `ai_unreachable` | 서버에 닿지 못함 |
| `ai_missing` | 함수가 배포되지 않았거나(404) 도우미가 꺼져 있음 |
| `ai_error` | 서버가 오류로 답함 |
| `assistantLimit: true` | 429, 사용 한도 |

## 라이브러리를 불러오는 방식
`supabase-js`는 CDN에서 **필요할 때만** 불러옵니다(`await import(...)`). mock 모드에서는 아예 내려받지 않습니다.

## mock 구현이 흉내 내는 것
- 기한 계산 (`derive`)
- 물품과 알림 규칙의 기본값
- `create_household`: 집과 기본 알림 두 개. 집 ID는 고정 문자열
- `join_household`: 코드가 다르면 `No household has this code`
- 집 이름은 owner만 수정
- 물품을 지우면 그 규칙도 삭제, 분류를 지우면 물품의 분류 비우기

## mock 구현이 하지 않는 것
- 길이·범위 제약, 같은 집 검사
- 한도 (집 5개, 구성원 12명)
- 푸시 구독
- 새로고침하면 모두 사라짐 (의도된 동작)

## 이 계층 덕분에 가능한 것
`tests/e2e.py`와 `tests/pilot_e2e.py`가 DB 없이 `?mock`으로 전체 화면 흐름을 검사합니다.
