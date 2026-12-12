---
title: 발견: 미래의 시작일을 넣을 수 없음
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Usability finding from pilot number 4: observation, severity as reported, what was done about it and what it teaches.
event_date: 2026-11-30
related: [docs/research/2026-11-30_team_pilot-usability-test.md, docs/research/usability-findings-tracker.md, docs/research/findings/README.md]
---

# 발견: 미래의 시작일을 넣을 수 없음

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 출처
11/30 파일럿 사용성 테스트 (1명), 4번. 진행과 기록: Antonina.

## 관찰
"필터는 다음 달에 설치할 때부터 시작"인데 개봉일은 미래가 될 수 없었다. 알림의 "반복"으로 할 수 있다는 것은 알아채지 못했다.

## 결과 글에서의 분류
참고

## 처리 상태 (2026-12-12)
**처리**

근거: 12/3 `feat(inventory): schedule replacement from planned installation`, `items.planned_install_on`

"처리"는 main에 병합된 변경이 있다는 뜻이고, 다음 테스트에서 문제가 사라졌는지 확인했다는 뜻은 아닙니다.

## 여기서 배울 것
기능이 있어도(반복 설정) 사용자가 떠올리는 낱말("설치일")과 다르면 없는 것과 같다.

## 관련 테스트 과제
없음

## 다음에 확인할 것
- 수정 뒤의 판으로 같은 과제를 다시 했을 때 문제가 사라졌는가
- 대상 밖 사용자(12/2 교수님 피드백)에게도 같은 문제가 나오는가
