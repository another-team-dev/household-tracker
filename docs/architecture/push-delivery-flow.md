---
title: 알림이 폰에 뜨기까지
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: End-to-end flow of a reminder push: subscription, the per-minute scheduler, claiming, sending, and the buttons on the notification.
related: [docs/web-push.md, docs/api/rpc-claim-push-reminders.md, docs/data-model/push-deliveries.md]
---

# 알림이 폰에 뜨기까지

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

설정 방법은 기존 문서 `docs/web-push.md`에 있습니다. 여기서는 동작 순서를 정리합니다.

## 0. 구독 (한 번)
1. 사용자가 설정 → 기기 푸시 알림 스위치를 켬 (12/11부터 알림 화면에서도 가능)
2. `push.js`가 **클릭 흐름 안에서 바로** 권한을 요청 (서비스 워커를 기다리기 전에. 브라우저는 사용자 동작 직후에만 권한 창을 허용)
3. 서비스 워커 등록 → 구독 → `push_subscriptions`에 저장

상태 네 가지 (`pushState`): `unconfigured`(공개 키 없음), `unsupported`(브라우저가 지원 안 함 또는 https 아님), `blocked`(사용자가 차단), `available`.

iPhone/iPad는 홈 화면에 추가한 앱에서만 됩니다.

## 1. 1분마다: 스케줄러
Supabase Cron이 `send-reminders` 함수를 POST로 부릅니다. 함수는 `Authorization: Bearer <토큰>`을 **시간이 일정한 비교**로 확인하고(32자 이상), 틀리면 401.

## 2. 보낼 것 고르기: `claim_push_reminders(50)`
DB 함수 하나가 고르기와 "맡기"를 한 번에 합니다.
1. 보관되지 않았고 수량이 있는 물품 × 켜진 규칙 (자기 규칙이 있으면 그것, 없으면 집 기본 알림)
2. 규칙마다 첫 알림 시각과, 반복이면 **가장 최근에 지난 회차 하나**
3. 미뤄 둔 물품은 그 시각이 지나야
4. 구매 알림(`purchase_remind_at`)도 합침
5. 집 구성원의 구독마다 한 줄씩
6. 걸러냄: 하루보다 오래된 것, 물품·규칙이 만들어지기 전의 것, **구독하기 전의 것**
7. 장부에 적어 맡음. 이미 끝난 것, 3번 시도한 것, 5분 안에 다른 실행이 맡은 것은 제외

SQL 주석: "구독 이전의 알림을 뒤늦게 채우거나 밀린 것을 한꺼번에 쏟지 않는다."

## 3. 보내기 (`send-reminders/index.ts`)
- 10개씩 동시에, 각각 8초 제한
- 주소 검증 (`validPushEndpoint`): https, 그리고 알려진 푸시 서비스(Google FCM, Mozilla, Apple, Windows)만. **리다이렉트는 따라가지 않음**
- 결과
  - 성공 → 장부에 완료 시각
  - 404/410 → 구독 삭제
  - 그 밖 → 다음 실행에서 재시도
- 로그에는 개수만 (`sent`, `disabled`, `retry`)

## 4. 알림 내용 (`_shared/push.mjs`)
| | 물품 알림 | 구매 알림 |
|---|---|---|
| 제목 | 물품 이름 | 항목 이름 |
| 본문 (한국어) | "물품 기한을 확인해 주세요" | "장보기 목록을 확인해 주세요" |
| 누르면 | 그 물품 화면 | 장보기 목록 |
| 버튼 | "5분 뒤", "내일 오전 9시" | 없음 |

언어는 받는 사람의 설정(영어·한국어·러시아어).

## 5. 폰에서 (`sw.js`)
- `push` 이벤트: 제목이 글자가 아니면 무시. 갈 곳은 `shopping` 또는 `item/<uuid>`만 인정, 나머지는 알림 화면
- 버튼은 물품 알림에만, 아는 두 종류만, 최대 2개, 글자 40자까지
- 누르면: 이미 열린 앱 창이 있으면 그 창을 이동, 없으면 새로 엶. mock 창은 건드리지 않음
- 버튼을 눌렀으면 주소에 `?later=5` 또는 `?later=tomorrow`를 붙임 → 앱이 그 물품을 미룸

왜 서비스 워커가 직접 미루지 않나: 로그인 정보는 앱이 갖고 있기 때문입니다 (`docs/decisions/2026-12-11_platform_notification-buttons-open-the-app.md`).

## 실제 기기 확인
12/8 Beomsoon: "웹 푸시 설정 완료, 예약 작업이 도는 것 확인." 알림 버튼이 테스터의 폰에서 보이는지, 5분 뒤 다시 오는지는 12/11 세션 기록에 **열린 질문**으로 남아 있습니다.
