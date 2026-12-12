---
title: 발견: Google 로그인이 안 되는데 버튼이 비활성으로 보이지 않음
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Usability finding from notes number 5: observation, severity as reported, what was done about it and what it teaches.
event_date: 2026-12-07
related: [docs/research/2026-12-07_team_usability-notes.md, docs/research/usability-findings-tracker.md, docs/research/findings/README.md]
---

# 발견: Google 로그인이 안 되는데 버튼이 비활성으로 보이지 않음

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 출처
12/7 ~ 12/8 사용성 메모, 5번. 진행과 기록: Antonina.

## 관찰
참여자가 헷갈림.

## 결과 글에서의 분류
작음

## 처리 상태 (2026-12-12)
**일부**

근거: 버튼 아래에 "준비 중" 문구가 추가됐지만 버튼은 여전히 누를 수 있는 것처럼 보임 (Antonina 확인, 2026-12-13). Google 로그인이 들어오면 해당 없음

"처리"는 main에 병합된 변경이 있다는 뜻이고, 다음 테스트에서 문제가 사라졌는지 확인했다는 뜻은 아닙니다.

## 여기서 배울 것
Google 로그인이 구현되면 사라질 문제.

## 관련 테스트 과제
T1의 "어떤 로그인을 먼저 시도하는가"

## 다음에 확인할 것
- 수정 뒤의 판으로 같은 과제를 다시 했을 때 문제가 사라졌는가
- 대상 밖 사용자(12/2 교수님 피드백)에게도 같은 문제가 나오는가
