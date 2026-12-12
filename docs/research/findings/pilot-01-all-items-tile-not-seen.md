---
title: 발견: "전체 물품" 타일이 목록으로 가는 길로 보이지 않음
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Usability finding from pilot number 1: observation, severity as reported, what was done about it and what it teaches.
event_date: 2026-11-30
related: [docs/research/2026-11-30_team_pilot-usability-test.md, docs/research/usability-findings-tracker.md, docs/research/findings/README.md]
---

# 발견: "전체 물품" 타일이 목록으로 가는 길로 보이지 않음

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 출처
11/30 파일럿 사용성 테스트 (1명), 1번. 진행과 기록: Antonina.

## 관찰
참여자가 타일을 상태 요약으로 읽고, 한 분류 안에서만 찾다가 이미 있는 물품을 놓쳤다.

## 결과 글에서의 분류
중요

## 처리 상태 (2026-12-12)
**처리**

근거: 12/3 `feat(navigation): expose shopping and full inventory links`, `fix(ui): emphasize the full inventory action on Home`

"처리"는 main에 병합된 변경이 있다는 뜻이고, 다음 테스트에서 문제가 사라졌는지 확인했다는 뜻은 아닙니다.

## 여기서 배울 것
정보가 "숫자가 적힌 카드"로 보이면 누를 수 있다고 생각하지 않는다. 3C 리뷰 C1(누를 수 있는 줄에 표시가 없다)과 같은 종류.

## 관련 테스트 과제
T5의 "어디를 먼저 보는가"

## 다음에 확인할 것
- 수정 뒤의 판으로 같은 과제를 다시 했을 때 문제가 사라졌는가
- 대상 밖 사용자(12/2 교수님 피드백)에게도 같은 문제가 나오는가
