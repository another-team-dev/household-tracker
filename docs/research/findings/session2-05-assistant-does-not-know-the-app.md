---
title: 발견: 도우미가 앱을 모름
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Usability finding from session2 number 5: observation, severity as reported, what was done about it and what it teaches.
event_date: 2026-12-10
related: [docs/research/2026-12-10_team_usability-session-2.md, docs/research/usability-findings-tracker.md, docs/research/findings/README.md]
---

# 발견: 도우미가 앱을 모름

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 출처
12/10 사용성 테스트 2회차, 5번. 진행과 기록: Antonina.

## 관찰
"○○는 어디 있나"에 답을 못 하는데 사용자는 당연히 기대한다. 최소 2명이 그것이 도우미의 용도라고 말했다.

## 결과 글에서의 분류
중요

## 처리 상태 (2026-12-12)
**처리**

근거: PR #15: 시스템 프롬프트에 앱 가이드, 버튼 이름이 번역 파일과 같은지 단위 테스트

"처리"는 main에 병합된 변경이 있다는 뜻이고, 다음 테스트에서 문제가 사라졌는지 확인했다는 뜻은 아닙니다.

## 여기서 배울 것
도우미를 넣으면 사용자는 **도움말**로도 쓴다. 만든 쪽이 생각한 용도(입력)와 다르다.

## 관련 테스트 과제
없음

## 다음에 확인할 것
- 수정 뒤의 판으로 같은 과제를 다시 했을 때 문제가 사라졌는가
- 대상 밖 사용자(12/2 교수님 피드백)에게도 같은 문제가 나오는가
