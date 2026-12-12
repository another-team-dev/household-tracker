---
title: 사용성 테스트 과제 T1: 공유된 집 열기
date: 2026-12-12
author: Namheon Kim
area: team
type: test
status: final
summary_en: Usability test task T1 (open-shared-home): the task card, success criteria, expected path, what to watch for and what the sessions showed.
event_date: 2026-11-30
related: [docs/research/usability-test-script/overview.md, docs/research/usability-findings-tracker.md]
---

# 사용성 테스트 과제 T1: 공유된 집 열기

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

## 과제 카드 (그대로 읽는다)
> Your flatmate keeps track of your shared things in this app. She gave you this code so you can see the same things on your phone. Open your shared home.

한국어로 옮기면: 플랫메이트가 이 앱으로 공용 물건을 관리한다. 같은 것을 내 폰에서 보라고 코드를 줬다. 공유된 집을 열어라. (집 ID 카드를 건넴)

## 성공 기준
시험용 물품 6개가 있는 홈이 보임

## 예상 경로 (기록자용, 참여자에게 보여 주지 않음)
첫 화면 → "집 ID가 있나요?" 칸 → 열기

## 지켜볼 것
온보딩을 읽는가 건너뛰는가. 어떤 로그인을 먼저 시도하는가. "집 ID"를 이해하는가

## 과제를 이렇게 쓴 이유
대본의 원칙: 단계가 아니라 **목표**를 준다. 화면에 나오는 낱말을 쓰지 않는다. 이 과제 문장에도 버튼 이름이 없습니다. 준비된 시험용 집에서 시작하므로 앞 과제가 실패해도 이 과제는 따로 할 수 있습니다.

## 세션에서 확인되는 것
파일럿(11/30): 도움 없이 성공. 2회차 결과 글에는 이 과제의 문제가 적혀 있지 않습니다.

채팅에 공유된 결과 글에서 이 과제와 대응되는 내용만 옮겼습니다. 과제별 성공 여부, 시간, SEQ 점수는 `docs/research/2026-12-12_team_usability-session-2-results.md`(2회차)와 `docs/research/2026-12-12_team_pilot-usability-results.md`(파일럿)에 있습니다 (2026-12-13 수정).

## 관련 코드
`join_household`, 첫 화면의 집 ID 양식. 12/3 `feat(ui): simplify sign-in and explain home IDs`가 "집 ID란?" 설명을 넣음

## 이 과제의 조사 근거
P-03의 "공용 물건을 룸메이트와 반씩 맡는다"

## 과제 뒤
SEQ 카드("이 과제는 전체적으로 얼마나 어렵거나 쉬웠나? 1 매우 어려움 ~ 7 매우 쉬움")를 보여 주고 "왜 그 숫자인가"를 묻습니다. 실패한 과제 뒤에도 묻습니다.
