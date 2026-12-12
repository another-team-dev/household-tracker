---
title: 테이블: push_subscriptions (푸시 구독)
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The push_subscriptions table: one row per browser or device, written by the app and read only by the server.
related: [docs/architecture/push-delivery-flow.md, docs/web-push.md]
---

# 테이블: push_subscriptions (푸시 구독)

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

사용자의 브라우저·기기 하나가 푸시를 받기로 하면 한 줄이 생깁니다.

## 열
| 열 | 설명 |
|---|---|
| `user_id` | 사용자 |
| `endpoint` | 푸시 서비스 주소. **유일** |
| `p256dh`, `auth_key` | 브라우저가 준 암호화 키 |
| `user_agent` | 기기 정보, 기본 빈 문자열 |
| `created_at` | 구독 시각 |

## 쓰는 곳
- `app/js/push.js`의 `subscribeToPush()`: 권한을 받고 구독한 뒤 `api.savePushSubscription()`으로 저장. `endpoint`가 같으면 덮어씀(upsert)
- 저장이 실패하면 방금 만든 브라우저 구독을 다시 해지해서 "브라우저는 구독, 서버는 모름" 상태를 남기지 않음
- `unsubscribeFromPush()`: 브라우저에서 먼저 해지하고 그다음 DB에서 삭제. 삭제 요청이 서버에 닿지 않아도 이 브라우저에서는 꺼짐

## 권한
- 사용자: 자기 구독만 읽기·추가·수정·삭제
- 서버(`service_role`): 읽기와 삭제

## 서버가 지우는 경우
`send-reminders`가 전송 중에:
- 주소가 허용된 푸시 서비스가 아니면 삭제
- 푸시 서비스가 404나 410을 돌려주면(구독이 사라짐) 삭제

## 구독 시각이 중요한 이유
`claim_push_reminders()`는 구독한 시각 **이전**의 알림은 보내지 않습니다. 알림을 처음 켰을 때 밀린 알림이 한꺼번에 쏟아지지 않게 하기 위해서입니다.

## 사용성 테스트에서
2회차 2번: 이 구독을 켜는 스위치를 찾는 데 약 3분이 걸렸습니다 → PR #13에서 알림 화면에 상태와 "켜기"를 둠.
