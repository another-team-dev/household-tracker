---
title: Edge Function: send-reminders
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The send-reminders Edge Function: request, authorisation, response statistics, error statuses and required secrets.
related: [docs/api/rpc-claim-push-reminders.md, docs/web-push.md, docs/architecture/push-delivery-flow.md]
---

# Edge Function: send-reminders

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

## 요청
```
POST /functions/v1/send-reminders
Authorization: Bearer <PUSH_SCHEDULER_TOKEN>
Content-Type: application/json

{}
```
본문은 쓰지 않습니다. 부르는 쪽은 Supabase Cron(1분마다)입니다. 사람이나 앱이 부르는 함수가 아닙니다.

## 응답
| 상태 | 뜻 |
|---|---|
| 200 `{ "sent": n, "disabled": n, "retry": n }` | 실행됨. 보낸 수, 지운 구독 수, 다음에 다시 시도할 수 |
| 401 | 토큰이 없거나 틀림 |
| 405 | POST가 아님 |
| 500 | 보낼 것을 고르는 DB 함수가 실패 |
| 503 `{ "error": "Push configuration missing" }` | VAPID 설정 세 가지 중 빠진 것이 있음 |

## 인증
- 사용자 세션이 아니라 **공유 비밀**입니다.
- 비밀이 32자 미만이면 설정되지 않은 것으로 보고 항상 거부합니다.
- 길이가 같을 때만 `timingSafeEqual`로 비교합니다 (비교에 걸리는 시간으로 비밀을 추측하지 못하게).

## 필요한 Secrets
`PUSH_SCHEDULER_TOKEN`, `VAPID_SUBJECT`, `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, 그리고 Supabase가 주는 `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`.

## 한 번 실행에서 하는 일
1. `claim_push_reminders(50)` 호출
2. 10개씩 묶어 동시에 전송. 각 전송은 8초 제한, 리다이렉트 금지, 푸시 서비스 보관 시간(TTL) 1시간
3. 결과에 따라 장부에 완료 표시 / 구독 삭제 / 재시도로 남김
4. 7일 지난 장부 줄 삭제 (실패해도 경고만 남기고 계속)
5. 통계를 로그와 응답으로

## 한 번에 최대 50개
1분에 50개까지 보냅니다. 그보다 많이 밀리면 다음 분으로 넘어갑니다. 지금 규모(테스트 참여자 몇 명)에서는 충분하지만, 발표 수업에서 수십 명이 동시에 알림을 켜면 지연이 생길 수 있습니다.

## 사용하는 라이브러리
`web-push@3.6.7`의 `generateRequestDetails`로 암호화된 요청을 만들고, 전송은 직접 `fetch`로 합니다. 라이브러리의 전송 함수 대신 `fetch`를 쓴 것은 시간 제한과 리다이렉트 금지를 직접 걸기 위한 것으로 보입니다(코드에서 읽은 추정).

## 로그 원칙
코드 주석: "사용자, 구독, 내용은 로그에 남기지 않는다." 오류도 코드만 남깁니다.

## 검사
`node tests/push.mjs`가 알림 내용 만들기와 주소 검증을 확인합니다. 실제 전송은 자동 검사에 없습니다.

## 배포 순서 (`docs/web-push.md`)
마이그레이션 적용 → VAPID 키와 스케줄러 토큰을 Secrets에 → 함수 배포 → Cron 등록 → 공개 키를 `config.js`에.
