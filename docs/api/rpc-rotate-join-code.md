---
title: DB 함수: rotate_join_code
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The rotate_join_code database function that lets an owner replace a leaked home ID.
related: [docs/data-model/row-level-security.md]
---

# DB 함수: rotate_join_code

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

## 무엇인가
집 ID가 새어 나갔을 때 owner가 새 코드로 바꾸는 함수입니다. SQL 주석: "코드가 유출되면 owner가 교체할 수 있다."

## 부르는 법
```js
await api.rpc('rotate_join_code', { target: 집_id })  // → 새 코드 (18자)
```

## 하는 일
1. 부른 사람이 그 집의 owner인지 확인
2. 새 무작위 코드를 만들어 저장하고 돌려줌

옛 코드는 즉시 쓸 수 없게 됩니다. **이미 들어와 있는 구성원은 그대로 남습니다.** 구성원을 내보내는 기능은 아닙니다.

## 오류
| 상황 | 메시지 | 코드 |
|---|---|---|
| owner가 아님 (또는 로그인 안 함) | `Only an owner can change the code` | 42501 |

## 현재 상태
- DB에는 11/25 첫 스키마부터 있습니다.
- `app/js/app.js`에서 이 함수를 부르는 곳은 2026-12-12 기준 **찾지 못했습니다.** 화면에 버튼이 없는 것으로 보입니다 (`TO VERIFY`).
- mock 구현(`api.js`)에도 없습니다: `Unknown function` 오류가 납니다.

## 제안
- 설정 화면의 집 ID 옆에 owner에게만 "새 코드 만들기"를 두면 이미 만들어 둔 보안 장치를 쓸 수 있습니다.
- 함께 필요한 것: 구성원 목록 보기와 내보내기. 지금은 구성원이 **스스로 나가는 것**만 가능합니다 (`household_members` 삭제 정책).
- 최종 발표의 "앞으로의 개선"에 넣을 수 있는 항목입니다. 11/22 보고서에서 보안 가중치를 낮게 두며 "앞으로 키울 영역"이라고 한 것과 이어집니다.
