---
title: 사용성 테스트 과제 T5: 이미 있는 정수 필터에 알림 두 개 걸기
date: 2026-12-12
author: Namheon Kim
area: team
type: test
status: final
summary_en: Usability test task T5 (reminders-on-existing-item): the task card, success criteria, expected path, what to watch for and what the sessions showed.
event_date: 2026-11-30
related: [docs/research/usability-test-script/overview.md, docs/research/usability-findings-tracker.md]
---

# 사용성 테스트 과제 T5: 이미 있는 정수 필터에 알림 두 개 걸기

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

## 과제 카드 (그대로 읽는다)
> Your flatmate has already added the water filter. Make sure the app warns you two weeks before it needs replacing, and again on the day.

한국어로 옮기면: 플랫메이트가 정수 필터를 이미 넣어 두었다. 교체 2주 전에, 그리고 당일에 다시 알려 주게 하라.

## 성공 기준
기존 정수 필터에 14일 전 알림과 당일 알림이 있음. **두 번째 정수 필터를 만들지 않음**

## 예상 경로 (기록자용, 참여자에게 보여 주지 않음)
홈 → 전체 물품이나 주방(또는 검색) → 정수 필터 → 알림 변경

## 지켜볼 것
기존 물품을 찾는가, 새로 만드는가. 어디를 먼저 보는가

## 과제를 이렇게 쓴 이유
대본의 원칙: 단계가 아니라 **목표**를 준다. 화면에 나오는 낱말을 쓰지 않는다. 이 과제 문장에도 버튼 이름이 없습니다. 준비된 시험용 집에서 시작하므로 앞 과제가 실패해도 이 과제는 따로 할 수 있습니다.

## 세션에서 확인되는 것
파일럿: **두 번째 정수 필터를 만듦.** "전체 물품" 타일을 목록으로 가는 길로 보지 않고 한 분류 안에서만 찾다가 놓침 → 12/3 재디자인에서 홈의 전체 목록 강조, 중복 선택 안내. 2회차 11번: "알림 변경"에 저장 버튼이 없어 저장됐는지 불안.

채팅에 공유된 결과 글에서 이 과제와 대응되는 내용만 옮겼습니다. 과제별 성공 여부, 시간, SEQ 점수는 `docs/research/2026-12-12_team_usability-session-2-results.md`(2회차)와 `docs/research/2026-12-12_team_pilot-usability-results.md`(파일럿)에 있습니다 (2026-12-13 수정).

## 관련 코드
`reminder_rules`(물품 전용 규칙), `vReminders`, 중복 안내(`duplicateTitle`)

## 이 과제의 조사 근거
11/29 문서 "14명 중 6명이 이미 가진 것을 샀다"

## 과제 뒤
SEQ 카드("이 과제는 전체적으로 얼마나 어렵거나 쉬웠나? 1 매우 어려움 ~ 7 매우 쉬움")를 보여 주고 "왜 그 숫자인가"를 묻습니다. 실패한 과제 뒤에도 묻습니다.
