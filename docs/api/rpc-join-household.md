---
title: DB 함수: join_household
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The join_household database function used by "Open with a home ID": arguments, effects, limits and errors.
related: [docs/data-model/household-members.md, docs/architecture/client-storage.md]
---

# DB 함수: join_household

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

## 부르는 법
```js
await api.rpc('join_household', { code: '집 ID 18자' })  // → 그 집의 id
```
첫 화면의 "집 ID로 열기" 양식(`join-form`)이 부릅니다. 로그인하지 않은 상태면 **먼저 게스트로 로그인한 뒤** 부릅니다.

## 하는 일
1. 코드의 앞뒤 공백을 없애고 소문자로 바꿔 집을 찾음
2. 부른 사람을 `member`로 추가. 이미 구성원이면 아무 일도 하지 않음 (오류 아님)

## 오류
| 상황 | 메시지 | 코드 |
|---|---|---|
| 로그인 안 함 | `Sign in first` | 28000 |
| 그런 코드의 집이 없음 | `No household has this code` | P0002 |
| 이미 12명 | `This household is full` | 23514 |

화면에서는 `friendly()`가 이 메시지를 사용자 언어의 문장으로 바꿉니다.

## 알아 둘 점
- **코드를 아는 것이 곧 권한입니다.** 승인 절차가 없습니다.
- 들어온 사람은 `member`라서 집 이름을 바꾸거나 집을 지울 수 없습니다.
- 집 5개 한도는 `create_household`에만 있고 여기에는 없습니다. 참여로는 5개를 넘길 수 있습니다 (의도인지 `TO VERIFY`).
- 틀린 코드를 반복해 넣는 것을 막는 장치(횟수 제한)는 이 함수에 없습니다.

## 쓰이는 장면
- 가족이 같은 목록을 쓸 때
- 같은 사람이 **두 번째 기기**에서 열 때 (게스트는 기기마다 다른 사용자이므로)
- 사용성 테스트에서 미리 만든 "테스트용 집"을 참여자에게 열게 할 때 (11/30 파일럿)

## 사용성 테스트에서
- 파일럿: 집 ID로 공유된 집 열기는 도움 없이 성공
- 2회차 4번: 두 번째 기기에 넣을 집 ID를 **찾는 것**이 어려웠음 → 도우미가 위치를 안내하도록 (PR #15)
