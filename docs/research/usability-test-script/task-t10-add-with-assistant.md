---
title: 사용성 테스트 과제 T10: 장 본 것을 도우미로 넣기
date: 2026-12-12
author: Namheon Kim
area: team
type: test
status: final
summary_en: Usability test task T10 (add-with-assistant): the task card, success criteria, expected path, what to watch for and what the sessions showed.
event_date: 2026-11-30
related: [docs/research/usability-test-script/overview.md, docs/research/usability-findings-tracker.md]
---

# 사용성 테스트 과제 T10: 장 본 것을 도우미로 넣기

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

## 과제 카드 (그대로 읽는다)
> You just came back from the shop with milk, eggs and a box of pain reliever. Add them to the app with the assistant, the way you would at home.

한국어로 옮기면: 방금 가게에서 우유, 달걀, 진통제 한 상자를 사 왔다. 집에서 하듯이 도우미로 앱에 넣어라. (물건이나 인쇄한 영수증을 건넴)

## 성공 기준
세 물품이 맞는 이름과 날짜로 들어가 있고, 참여자가 확인했거나 고침

## 예상 경로 (기록자용, 참여자에게 보여 주지 않음)
도우미 → 영수증이나 포장 사진, 음성, 글 → 답 확인 → 고치기 또는 되돌리기

## 지켜볼 것
어떤 입력을 고르는가. 추가된 것을 확인하는가. 틀린 추측을 어떻게 고치는가. **진통제가 이미 집에 있다는 것을 알아채는가.** 자동으로 들어간 것을 믿는가

## 과제를 이렇게 쓴 이유
대본의 원칙: 단계가 아니라 **목표**를 준다. 화면에 나오는 낱말을 쓰지 않는다. 이 과제 문장에도 버튼 이름이 없습니다. 준비된 시험용 집에서 시작하므로 앞 과제가 실패해도 이 과제는 따로 할 수 있습니다.

## 세션에서 확인되는 것
파일럿 때는 실제 AI가 없어 시연용이었고 참여자가 헷갈림(원하지 않은 우유 추가). 2회차: 1번 Chrome에서 카메라 선택 없음(급함), 8번 음성이 쉼에서 끊기고 녹음 표시 없음 → PR #11, #12. 12/8 의견: 물품 추가에서 도우미가 안 보임 → PR #14.

채팅에 공유된 결과 글에서 이 과제와 대응되는 내용만 옮겼습니다. 과제별 성공 여부, 시간, SEQ 점수는 `docs/research/2026-12-12_team_usability-session-2-results.md`(2회차)와 `docs/research/2026-12-12_team_pilot-usability-results.md`(파일럿)에 있습니다 (2026-12-13 수정).

## 관련 코드
`assistant` Edge Function, `askAI`, `shrinkImage`, `toggleVoice`, 바로 저장 + 되돌리기

## 이 과제의 조사 근거
P-01, P-03 "기록을 막는 것은 수고", P-03의 주문 목록 캡처

## 과제 뒤
SEQ 카드("이 과제는 전체적으로 얼마나 어렵거나 쉬웠나? 1 매우 어려움 ~ 7 매우 쉬움")를 보여 주고 "왜 그 숫자인가"를 묻습니다. 실패한 과제 뒤에도 묻습니다.
