---
title: 테이블: assistant_request_counts (도우미 사용량)
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: api
status: final
summary_en: The server-only table that enforces the daily request budget for the AI assistant.
related: [docs/api/rpc-reserve-assistant-request.md, docs/bugs/2026-12-06_api-ai_postech-credit-rate-limit.md]
---

# 테이블: assistant_request_counts (도우미 사용량)

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

도우미(AI) 호출 횟수를 날짜별로 세는 **서버 전용** 테이블입니다.

## 열
| 열 | 설명 |
|---|---|
| `day` | 날짜 (UTC 기준) |
| `bucket` | 사용자 ID 문자열 또는 `global` |
| `count` | 그날의 횟수 |

기본 키는 (`day`, `bucket`).

## 한도 (`reserve_assistant_request` 함수 안에 있음)
- 사용자 한 명: 하루 **30회** (2026-12-13 이전에는 12회)
- 프로젝트 전체(`global`): 하루 **600회** (2026-12-13 이전에는 100회)

SQL 주석: "게스트 세션을 위한 프로젝트 공용 한도를 포함해, 요청을 원자적으로 예약한다." 게스트는 새 계정을 계속 만들 수 있으므로 개인 한도만으로는 부족해서 전체 한도를 둔 것입니다.

## 권한
`anon`, `authenticated` 권한 없음. `service_role`만. 앱에서 직접 숫자를 고칠 수 없습니다.

## 정리
예약할 때마다 7일보다 오래된 줄을 지웁니다.

## 날짜가 바뀌는 시각
UTC 자정 = **한국 시간 오전 9시**. 한도에 걸린 사용자는 다음 날 오전 9시에 풀립니다.

## 실제로 있었던 일
- 12/6 밤 Beomsoon이 테스트하다 한도 메시지를 봤고, POSTECH 쪽 크레딧은 남아 있었습니다. 원인 분석은 기존 버그 문서에 있습니다.
- 12/7 Antonina: "우리 한도가 정확히 뭔지 이해했나?" → 이 문서가 그 답의 일부입니다. 우리 쪽 한도는 위 두 숫자이고, POSTECH 쪽에는 별도의 API 사용 한도가 있습니다.

## 발표 당일 주의
12/14 수업에서 여러 사람이 15분 동안 동시에 써 봅니다. 예전의 **전체 100회**는 먼저 찰 수 있었습니다.

**2026-12-13 수정:** 한도를 사용자 30회, 전체 600회로 올렸습니다 (`20261212171500_assistant_request_budget_30_600.sql`, [결정 문서](../decisions/2026-12-13_api-ai_assistant-daily-limits-30-600.md)). POSTECH 쪽의 짧은 시간 한도는 우리가 바꿀 수 없으므로, 여러 명이 같은 순간에 보내면 여전히 잠깐 막힐 수 있습니다.
