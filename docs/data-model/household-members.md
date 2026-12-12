---
title: 테이블: household_members (구성원)
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The household_members table that decides every access check, with its limits.
related: [docs/data-model/households.md, docs/data-model/row-level-security.md]
---

# 테이블: household_members (구성원)

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

"누가 어느 집에 속하는가"를 담습니다. **모든 접근 제어가 이 테이블 하나로 결정됩니다.**

## 열
| 열 | 형식 | 설명 |
|---|---|---|
| `household_id` | uuid | 집 |
| `user_id` | uuid | 사용자 (`auth.users`) |
| `role` | text | `owner` 또는 `member`, 기본 `member` |
| `joined_at` | timestamptz | 참여 시각 |

기본 키는 (`household_id`, `user_id`). 같은 사람이 같은 집에 두 번 들어갈 수 없습니다.

## 한도 (DB 함수가 검사)
- 한 사람은 최대 **5개** 집 (`create_household`)
- 한 집은 최대 **12명** (`join_household`)

## 권한
- 읽기: 같은 집 구성원끼리 서로 볼 수 있음
- 삭제: 자기 자신의 행만 (집에서 나가기)
- 추가·수정: 직접은 불가. DB 함수만 가능

## `is_household_member(집)`
모든 테이블의 정책이 부르는 함수입니다. 현재 로그인한 사용자가 그 집의 구성원인지 돌려줍니다. `SECURITY DEFINER`로 만든 이유는 이 테이블 자신의 정책이 자기를 다시 부르며 무한히 도는 것을 막기 위해서입니다(SQL 주석).

## 앱에서
`api.households()`가 이 테이블을 읽어 내가 속한 집 목록을 최근 참여 순으로 가져오고, 앱은 **첫 번째 집**을 엽니다 (`enter()`의 `S.hh = list[0]`). 집이 하나도 없으면 "우리 집"을 자동으로 만듭니다.
