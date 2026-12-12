---
title: 11/29 준비 문서 5: 푸시 알림
date: 2026-12-12
author: Namheon Kim
area: platform
type: plan
status: final
summary_en: Item 5 of the 29 Nov setup document: why push matters most after the AI, the server and iPhone blockers, the planned steps and what was built by 4 Dec.
event_date: 2026-11-29
related: [docs/architecture/push-delivery-flow.md, docs/web-push.md, docs/plans/2026-11-29_platform_setup-overview.md]
---

# 11/29 준비 문서 5: 푸시 알림

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

## 왜
"푸시는 AI 다음으로 가장 중요한 빠진 조각이다. 앱 안에서만 보이는 알림은 앱을 열지 않는 사람에게 도움이 안 된다. **인터뷰 참여자들은 알려 주지 못하는 앱은 쓰지 않게 될 것이라고 했다.**"

## 막는 것
1. **서버의 무언가가 보내야 한다.** 웹 페이지는 오전 9시에 스스로 깨어날 수 없다. 때가 된 알림을 찾는 예약 작업과 푸시를 보내는 Edge Function이 필요. 테이블은 이미 있다(`notifications`, `push_subscriptions`).
2. **iPhone 규칙.** iPhone의 웹 푸시는 홈 화면에 추가한 앱에서만(iOS 16.4 이상) 되고, 권한은 사용자가 버튼을 누른 뒤에만 물을 수 있다. iPhone 사용자에게 홈 화면에 추가하는 법을 보여 줘야 한다.
3. Android와 데스크톱은 설치 없이 브라우저에서 된다.
4. **키.** VAPID 키 한 쌍. 개인 키는 AI 키처럼 비밀.

## 계획한 단계
1. Claude가 VAPID 키 생성, 담당자가 개인 키를 Supabase Secrets에
2. 더보기에 "이 폰에서 알림 켜기", iPhone용 홈 화면 안내
3. 보내는 Edge Function과 몇 분마다 도는 작업
4. iPhone 한 대와 Android 한 대에서 **화면을 잠근 채** 시험

"이 항목은 팀의 계정이 필요 없다. 시험할 폰만 있으면 된다."

## 회의에서
11/30 회의의 처음 할 일 목록에는 푸시가 **빠져 있었습니다.** 회의 직후 Antonina가 "한 가지가 더 있다. 푸시 알림. 기반은 있지만 실제로 동작하게 하고 시험해야 한다"고 덧붙였고, Beomsoon이 맡았습니다.

## 실제로 된 것 (12/3 ~ 12/4, Beomsoon)
| 계획 | 실제 |
|---|---|
| `notifications` 테이블 사용 | 새 장부 `push_deliveries`와 DB 함수 `claim_push_reminders()` |
| 몇 분마다 | **1분마다** (Supabase Cron) |
| 더보기에 켜기 스위치 | 설정 → 기기 푸시 알림. 12/11부터 알림 화면에도 |
| iPhone 안내 | 지원하지 않는 브라우저에 "iPhone·iPad에서는 홈 화면에 앱을 추가해 열어 주세요" 문구 |
| 버튼을 누른 뒤에만 권한 요청 | `subscribeToPush()`가 클릭 흐름 안에서 바로 요청 |
| 개인 키는 Secrets | 그대로. 공개 키만 `config.js` |

## 계획에 없었는데 추가된 것
- 장보기 항목의 구매 알림
- 구독 전의 밀린 알림은 보내지 않는 규칙
- 알림의 "5분 뒤", "내일 오전 9시" 버튼 (12/11, Antonina)

## 남은 확인
계획 4번(잠긴 화면에서 iPhone과 Android 시험)의 결과는 저장소에 기록이 없습니다. 12/8 Beomsoon의 "예약 작업이 도는 것 확인"과 12/11 세션 기록의 열린 질문이 전부입니다 (`TO VERIFY`).

## 사용성 테스트에서 드러난 것
켜는 곳을 찾기 어렵다(2회차 2번). 계획 2번의 "이 폰에서 알림 켜기"가 더보기 안쪽에 있었기 때문입니다.
