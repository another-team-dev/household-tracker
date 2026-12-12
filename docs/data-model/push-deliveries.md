---
title: 테이블: push_deliveries (푸시 전송 장부)
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The private push_deliveries ledger that prevents duplicate pushes and allows limited retries.
related: [docs/api/rpc-claim-push-reminders.md, docs/architecture/push-delivery-flow.md]
---

# 테이블: push_deliveries (푸시 전송 장부)

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

12/4 웹 푸시 구현 때 추가된 **서버 전용** 테이블입니다. 사용자와 앱은 읽을 수 없습니다.

## 왜 필요한가
전송 함수는 1분마다 호출됩니다. 앞선 실행이 끝나기 전에 다음 실행이 시작되면 같은 알림을 두 번 보낼 수 있습니다. 보내기 전에 장부에 "내가 맡았다"고 적어(claim) 이를 막습니다.

## 열
| 열 | 설명 |
|---|---|
| `subscription_id` | 어느 기기로 |
| `source_key` | 무엇에 대한 알림인지. `rule:<물품>:<규칙>` 또는 `shop:<장보기 항목>` |
| `occurrence` | 그 알림의 발생 시각 |
| `claimed_at` | 맡은 시각 |
| `attempts` | 시도 횟수, 1부터 |
| `finished_at` | 전송 성공 시각 |

기본 키는 (기기, 대상, 발생 시각). 같은 알림은 기기당 한 줄뿐입니다.

## 재시도 규칙
끝나지 않은(`finished_at`이 빈) 줄은 다음 조건에서 다시 맡을 수 있습니다.
- 시도가 3번 미만
- 마지막으로 맡은 지 5분이 지남

즉 한 알림은 **최대 3번**, 5분 간격으로 시도됩니다.

## 정리
`send-reminders`가 실행 끝에 7일보다 오래된 줄을 지웁니다.

## 권한
`anon`, `authenticated` 모두 권한 없음. `service_role`만.

## 기록하지 않는 것
전송 함수는 통계(`sent`, `disabled`, `retry` 개수)만 로그에 남깁니다. 코드 주석: "사용자, 구독, 내용은 로그에 남기지 않는다."
