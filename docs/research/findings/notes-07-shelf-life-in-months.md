---
title: 발견: "유통기한: 24개월"을 넣을 방법이 없음
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Usability finding from notes number 7: observation, severity as reported, what was done about it and what it teaches.
event_date: 2026-12-07
related: [docs/research/2026-12-07_team_usability-notes.md, docs/research/usability-findings-tracker.md, docs/research/findings/README.md]
---

# 발견: "유통기한: 24개월"을 넣을 방법이 없음

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 출처
12/7 ~ 12/8 사용성 메모, 7번. 진행과 기록: Antonina.

## 관찰
두 번 받은 의견. "품질유지기한" 선택지는 있지만 "24개월"을 넣을 곳이 없다.

## 결과 글에서의 분류
중요

## 처리 상태 (2026-12-12)
**보류 (추가 조사)**

근거: DB에 제조일(`manufactured_on`)은 있으나 "제조 후 N개월" 열은 없음. 일지형 테스트에서도 두 참여자가 같은 문제를 말함. 추가 조사 대상 (Antonina, 2026-12-12)

"처리"는 main에 병합된 변경이 있다는 뜻이고, 다음 테스트에서 문제가 사라졌는지 확인했다는 뜻은 아닙니다.

## 여기서 배울 것
포장의 표기 방식이 나라와 제품마다 다르다. 화장품과 일부 식품은 날짜가 아니라 기간으로 표시한다. 인터뷰 P-03도 제조일을 본다고 했다.

## 관련 테스트 과제
T3의 변형

## 다음에 확인할 것
- 수정 뒤의 판으로 같은 과제를 다시 했을 때 문제가 사라졌는가
- 대상 밖 사용자(12/2 교수님 피드백)에게도 같은 문제가 나오는가
