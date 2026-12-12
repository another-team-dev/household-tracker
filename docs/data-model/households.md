---
title: 테이블: households (집)
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The households table: columns, limits and who may change it.
related: [docs/data-model/household-members.md, docs/api/rpc-create-household.md]
---

# 테이블: households (집)

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

물품 목록을 함께 쓰는 단위입니다. 프로토타입의 "입력한 ID = 목록"을 대체합니다.

## 열
| 열 | 형식 | 설명 |
|---|---|---|
| `id` | uuid | 기본 키 |
| `name` | text | 1 ~ 40자 |
| `timezone` | text | 기본 `Asia/Seoul`. 알림 시각 계산에 사용 |
| `join_code` | text, 유일 | 집 ID. 무작위 uuid에서 하이픈을 뺀 앞 18자 |
| `created_by` | uuid | 만든 사용자 |
| `created_at`, `updated_at` | timestamptz | `updated_at`은 트리거가 갱신 |

## 만들고 들어오는 방법
직접 `insert`할 수 없습니다(권한 없음). 반드시 DB 함수로만:
- `create_household(이름)`: 집을 만들고 만든 사람을 owner로 등록, 기본 알림 두 개 생성
- `join_household(코드)`: 집 ID로 참여

## 권한
- 읽기: 구성원만
- 수정: **owner만**, 그리고 `name`과 `timezone` 열만
- 삭제: owner만

## 사용성 테스트와의 연결
11/30 파일럿에서 "집 ID로 들어온 구성원이 집 이름을 못 바꿨고 이유가 불분명했다"는 발견이 이 owner 규칙 때문입니다. 규칙은 유지하고 화면에서 이유를 설명하도록 고쳤습니다 (`fix(household): explain the owner-only rename rule`).

## Google 로그인과의 관계
지금은 게스트(익명) 사용자가 집을 만듭니다. Google 계정으로 바꿔도 이 테이블은 그대로이고, `household_members.user_id`가 어느 계정을 가리키는지만 달라집니다.
