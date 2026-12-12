---
title: 접근 제어: 행 수준 보안(RLS) 정리
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: Summary of the row-level security policies and grants: who can read and write each table.
related: [docs/data-model/household-members.md, docs/decisions/2026-11-25_platform_move-to-github-and-supabase.md]
---

# 접근 제어: 행 수준 보안(RLS) 정리

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

프로토타입의 가장 큰 문제(감사 A1: "ID만 알면 누구나 남의 목록을 보고 지운다")에 대한 답입니다.

## 원칙
1. **모든 테이블에 RLS가 켜져 있습니다.**
2. 프로젝트를 "새 테이블에 API 접근을 자동으로 주지 않음"으로 만들었기 때문에, 테이블마다 권한을 명시적으로 줍니다 (SQL 주석).
3. `anon` 역할에는 아무것도 없습니다. "로그인하지 않으면 앱을 쓸 수 없다."
4. 브라우저에 있는 공개 키는 이 규칙들과 함께여야만 의미가 있습니다 (`config.js` 주석).

## 표
| 테이블 | 읽기 | 추가 | 수정 | 삭제 |
|---|---|---|---|---|
| `households` | 구성원 | 함수만 | owner, `name`·`timezone`만 | owner |
| `household_members` | 같은 집 구성원 | 함수만 | 불가 | 자기 자신 |
| `categories`, `items`, `reminder_rules`, `shopping_entries` | 구성원 | 구성원 | 구성원 | 구성원 |
| `notifications` | 구성원 | 서버만 | 구성원, `handled_at`·`snoozed_until`만 | 불가 |
| `activity_log` | 구성원 | 구성원 | 불가 | 불가 |
| `push_subscriptions` | 본인 | 본인 | 본인 | 본인 |
| `user_settings` | 본인 | 본인 | 본인 | 불가 |
| `assistant_request_counts`, `push_deliveries` | 서버만 | 서버만 | 서버만 | 서버만 |

"구성원"은 `is_household_member(household_id)`가 참인 사용자, "서버"는 Edge Function이 쓰는 `service_role`입니다.

## 함수 실행 권한
- 로그인 사용자: `is_household_member`, `create_household`, `join_household`, `rotate_join_code`
- 서버만: `reserve_assistant_request`, `claim_push_reminders`
- 그 밖의 모든 함수는 `public`, `anon`에서 실행 권한을 거둠

## 도우미도 같은 규칙 안에 있다
`assistant` 함수는 물품을 읽을 때 **사용자의 토큰으로 만든 클라이언트**를 씁니다. 코드 주석: "이 클라이언트는 사용자로서 동작하므로 RLS가 모든 읽기를 자기 집으로 제한한다." 관리자 키는 사용량 예약에만 씁니다.

## 남은 위험: 집 ID
집 ID(18자)를 아는 사람은 누구나 그 집에 들어올 수 있습니다. 프로토타입의 4 ~ 32자 ID보다 추측은 어렵지만, 유출되면 같습니다. 대비책으로 owner가 코드를 바꾸는 `rotate_join_code()`가 있습니다. 앱 화면에 이 기능이 노출되어 있는지는 `TO VERIFY`.

## 11/22 보고서와의 관계
당시 평가 기준에서 개인정보·보안 가중치를 낮게 두었습니다("숨길 것이 없다"는 인터뷰 답). 사흘 뒤 감사에서 "남이 지울 수 있다"가 나왔습니다. 숨길 것이 없어도 **지워지면 안 된다**는 점에서 접근 제어가 필요했습니다.
