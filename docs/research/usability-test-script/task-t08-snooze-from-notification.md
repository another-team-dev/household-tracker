---
title: 사용성 테스트 과제 T8: 알림을 내일 아침으로 미루기
date: 2026-12-12
author: Namheon Kim
area: team
type: test
status: final
summary_en: Usability test task T8 (snooze-from-notification): the task card, success criteria, expected path, what to watch for and what the sessions showed.
event_date: 2026-11-30
related: [docs/research/usability-test-script/overview.md, docs/research/usability-findings-tracker.md]
---

# 사용성 테스트 과제 T8: 알림을 내일 아침으로 미루기

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

## 과제 카드 (그대로 읽는다)
> Your phone shows a notification from the app about the pain reliever. You still have a few pills, and you can only get to the pharmacy tomorrow morning. Make the app remind you again tomorrow morning.

한국어로 옮기면: 폰에 진통제 알림이 떴다. 아직 몇 알 남았고 약국은 내일 아침에나 갈 수 있다. 내일 아침에 다시 알려 주게 하라.

## 성공 기준
진통제가 내일 아침까지 미뤄지고 **목록에 남아 있음** (보관되지 않음)

## 예상 경로 (기록자용, 참여자에게 보여 주지 않음)
알림을 누름 → 나중에 알림 → 내일 09:00 (또는 종 탭 / 확인 필요)

## 지켜볼 것
알림에서 바로 하는가, 앱을 먼저 여는가. 버리거나 다 씀으로 처리해 버리는가

## 과제를 이렇게 쓴 이유
대본의 원칙: 단계가 아니라 **목표**를 준다. 화면에 나오는 낱말을 쓰지 않는다. 이 과제 문장에도 버튼 이름이 없습니다. 준비된 시험용 집에서 시작하므로 앞 과제가 실패해도 이 과제는 따로 할 수 있습니다.

## 세션에서 확인되는 것
**두 번 모두 실패한 과제.** 파일럿: "나중에 알림"을 못 찾고 약을 "다 씀"으로 처리해 알림을 잃음. 2회차 3번: 또 못 찾고 알림 시간 자체를 바꿈 → 12/3 `surface snooze and repurchase actions`, 12/11 PR #17에서 알림에 "5분 뒤", "내일 오전 9시" 버튼.

채팅에 공유된 결과 글에서 이 과제와 대응되는 내용만 옮겼습니다. 과제별 성공 여부, 시간, SEQ 점수는 `docs/research/2026-12-12_team_usability-session-2-results.md`(2회차)와 `docs/research/2026-12-12_team_pilot-usability-results.md`(파일럿)에 있습니다 (2026-12-13 수정).

## 관련 코드
`items.snoozed_until`, `askLater`, 서비스 워커의 알림 버튼

## 이 과제의 조사 근거
P-01 "정확한 날보다 일주일 범위가 낫다"

## 과제 뒤
SEQ 카드("이 과제는 전체적으로 얼마나 어렵거나 쉬웠나? 1 매우 어려움 ~ 7 매우 쉬움")를 보여 주고 "왜 그 숫자인가"를 묻습니다. 실패한 과제 뒤에도 묻습니다.
