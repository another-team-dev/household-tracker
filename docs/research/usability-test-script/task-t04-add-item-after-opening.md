---
title: 사용성 테스트 과제 T4: 개봉 후 4주인 안약 넣기
date: 2026-12-12
author: Namheon Kim
area: team
type: test
status: final
summary_en: Usability test task T4 (add-item-after-opening): the task card, success criteria, expected path, what to watch for and what the sessions showed.
event_date: 2026-11-30
related: [docs/research/usability-test-script/overview.md, docs/research/usability-findings-tracker.md]
---

# 사용성 테스트 과제 T4: 개봉 후 4주인 안약 넣기

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

## 과제 카드 (그대로 읽는다)
> You just opened a new bottle of eye drops. They are not in the app yet. The box says to throw them away 4 weeks after opening. Add them so the app warns you in time.

한국어로 옮기면: 방금 새 안약을 열었다. 아직 앱에 없다. 상자에 개봉 후 4주 뒤 버리라고 적혀 있다. 제때 알려 주도록 넣어라.

## 성공 기준
안약이 저장됨, 개봉 후 28일, 오늘 개봉

## 예상 경로 (기록자용, 참여자에게 보여 주지 않음)
물품 추가 → 자세히 → 개봉 후 28일 → 오늘 개봉

## 지켜볼 것
"개봉 후" 칸을 찾는가. 주를 일로 바꾸는가

## 과제를 이렇게 쓴 이유
대본의 원칙: 단계가 아니라 **목표**를 준다. 화면에 나오는 낱말을 쓰지 않는다. 이 과제 문장에도 버튼 이름이 없습니다. 준비된 시험용 집에서 시작하므로 앞 과제가 실패해도 이 과제는 따로 할 수 있습니다.

## 세션에서 확인되는 것
2회차 6번: 날짜 칸이 헷갈림. "개봉 후 사용 기간"과 "교체 주기"를 같은 것으로 보고 잘못 씀. 개봉일을 넣으면 예상 기한이 바로 보이기를 기대 → PR #22에서 "오늘 개봉" 뒤 실제 기한 표시. 칸 이름 혼동은 미확인.

채팅에 공유된 결과 글에서 이 과제와 대응되는 내용만 옮겼습니다. 과제별 성공 여부, 시간, SEQ 점수는 `docs/research/2026-12-12_team_usability-session-2-results.md`(2회차)와 `docs/research/2026-12-12_team_pilot-usability-results.md`(파일럿)에 있습니다 (2026-12-13 수정).

## 관련 코드
`after_opening_days`, `opened_on`, "자세히" 접기

## 이 과제의 조사 근거
P-03 "미개봉 기한과 개봉 후 기한을 구분한다", 포장의 개봉일 칸

## 과제 뒤
SEQ 카드("이 과제는 전체적으로 얼마나 어렵거나 쉬웠나? 1 매우 어려움 ~ 7 매우 쉬움")를 보여 주고 "왜 그 숫자인가"를 묻습니다. 실패한 과제 뒤에도 묻습니다.
