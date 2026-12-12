---
title: 발견: "물품 추가"를 누르면 도우미로 추가하는 선택지가 없음
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Usability finding from notes number 8: observation, severity as reported, what was done about it and what it teaches.
event_date: 2026-12-07
related: [docs/research/2026-12-07_team_usability-notes.md, docs/research/usability-findings-tracker.md, docs/research/findings/README.md]
---

# 발견: "물품 추가"를 누르면 도우미로 추가하는 선택지가 없음

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 출처
12/7 ~ 12/8 사용성 메모, 8번. 진행과 기록: Antonina.

## 관찰
참여자: "도우미 버튼은 다른 앱의 AI처럼 대화용으로 보인다. 물품을 추가할 수 있다는 것이 직관적이지 않다."

## 결과 글에서의 분류
중요

## 처리 상태 (2026-12-12)
**처리**

근거: 12/9 `feat(assistant): continue item forms in chat`, PR #14

"처리"는 main에 병합된 변경이 있다는 뜻이고, 다음 테스트에서 문제가 사라졌는지 확인했다는 뜻은 아닙니다.

## 여기서 배울 것
앱의 주된 약속(말해서 등록)이 화면에서 보이지 않았다. 온보딩 2단계가 이 점을 다시 다룸.

## 관련 테스트 과제
T10

## 다음에 확인할 것
- 수정 뒤의 판으로 같은 과제를 다시 했을 때 문제가 사라졌는가
- 대상 밖 사용자(12/2 교수님 피드백)에게도 같은 문제가 나오는가
