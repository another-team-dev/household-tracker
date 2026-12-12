---
title: 사용성 테스트 과제 T7: 다 마신 우유 처리하기
date: 2026-12-12
author: Namheon Kim
area: team
type: test
status: final
summary_en: Usability test task T7 (finish-an-item): the task card, success criteria, expected path, what to watch for and what the sessions showed.
event_date: 2026-11-30
related: [docs/research/usability-test-script/overview.md, docs/research/usability-findings-tracker.md]
---

# 사용성 테스트 과제 T7: 다 마신 우유 처리하기

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

## 과제 카드 (그대로 읽는다)
> You finished the milk this morning. Update the app.

한국어로 옮기면: 오늘 아침 우유를 다 마셨다. 앱을 고쳐라.

## 성공 기준
우유가 목록에서 사라짐 (다 씀 또는 수량 0)

## 예상 경로 (기록자용, 참여자에게 보여 주지 않음)
우유 → 다 씀

## 지켜볼 것
"삭제"를 찾는가. 되돌리기와 장보기 목록을 알아채는가

## 과제를 이렇게 쓴 이유
대본의 원칙: 단계가 아니라 **목표**를 준다. 화면에 나오는 낱말을 쓰지 않는다. 이 과제 문장에도 버튼 이름이 없습니다. 준비된 시험용 집에서 시작하므로 앞 과제가 실패해도 이 과제는 따로 할 수 있습니다.

## 세션에서 확인되는 것
파일럿: 도움 없이 성공. 2회차 10번: 수량이 1일 때 "1개 사용"과 "다 씀"의 차이가 불분명.

채팅에 공유된 결과 글에서 이 과제와 대응되는 내용만 옮겼습니다. 과제별 성공 여부, 시간, SEQ 점수는 `docs/research/2026-12-12_team_usability-session-2-results.md`(2회차)와 `docs/research/2026-12-12_team_pilot-usability-results.md`(파일럿)에 있습니다 (2026-12-13 수정).

## 관련 코드
`archiveItem`, 보관함(`archived_at`, 사유 `used`), 되돌리기

## 이 과제의 조사 근거
P-01의 버리지 못한 수세미: 끝내는 동작이 가벼워야 함

## 과제 뒤
SEQ 카드("이 과제는 전체적으로 얼마나 어렵거나 쉬웠나? 1 매우 어려움 ~ 7 매우 쉬움")를 보여 주고 "왜 그 숫자인가"를 묻습니다. 실패한 과제 뒤에도 묻습니다.
