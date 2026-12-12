---
title: 발견: 집 ID로 들어온 사람이 집 이름을 못 바꿈
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Usability finding from pilot number 5: observation, severity as reported, what was done about it and what it teaches.
event_date: 2026-11-30
related: [docs/research/2026-11-30_team_pilot-usability-test.md, docs/research/usability-findings-tracker.md, docs/research/findings/README.md]
---

# 발견: 집 ID로 들어온 사람이 집 이름을 못 바꿈

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 출처
11/30 파일럿 사용성 테스트 (1명), 5번. 진행과 기록: Antonina.

## 관찰
바꾸기가 실패했고 이유가 화면에서 분명하지 않았다. 진행자도 처음에는 이유를 몰랐다.

## 결과 글에서의 분류
참고

## 처리 상태 (2026-12-12)
**처리**

근거: 12/3 `fix(household): explain the owner-only rename rule`

"처리"는 main에 병합된 변경이 있다는 뜻이고, 다음 테스트에서 문제가 사라졌는지 확인했다는 뜻은 아닙니다.

## 여기서 배울 것
DB의 owner 규칙은 그대로 두고 화면에서 이유를 설명. 시험용 집을 집 ID로 여는 테스트 방식 때문에 드러난 문제.

## 관련 테스트 과제
T1 뒤의 상태

## 다음에 확인할 것
- 수정 뒤의 판으로 같은 과제를 다시 했을 때 문제가 사라졌는가
- 대상 밖 사용자(12/2 교수님 피드백)에게도 같은 문제가 나오는가
