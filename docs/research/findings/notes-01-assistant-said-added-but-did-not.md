---
title: 발견: 도우미가 장보기에 넣었다고 답했지만 안 들어감
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Usability finding from notes number 1: observation, severity as reported, what was done about it and what it teaches.
event_date: 2026-12-07
related: [docs/research/2026-12-07_team_usability-notes.md, docs/research/usability-findings-tracker.md, docs/research/findings/README.md]
---

# 발견: 도우미가 장보기에 넣었다고 답했지만 안 들어감

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 출처
12/7 ~ 12/8 사용성 메모, 1번. 진행과 기록: Antonina.

## 관찰
Antonina의 표현: "It lies." 이름을 쓴 그대로 해 달라고 하니 장보기가 아니라 물품으로 추가됨.

## 결과 글에서의 분류
중요

## 처리 상태 (2026-12-12)
**처리**

근거: PR #10 `fix/ai-shopping-and-chat`. 현재 시스템 프롬프트에는 "reply는 add, update, shop에 있는 것만 설명하라"는 지시가 있음

"처리"는 main에 병합된 변경이 있다는 뜻이고, 다음 테스트에서 문제가 사라졌는지 확인했다는 뜻은 아닙니다.

## 여기서 배울 것
AI의 말과 실제 변경이 어긋나면 "바로 저장" 방식의 신뢰가 무너진다. 서버가 답을 검사하는 이유.

## 관련 테스트 과제
T10의 "추가된 것을 확인하는가"

## 다음에 확인할 것
- 수정 뒤의 판으로 같은 과제를 다시 했을 때 문제가 사라졌는가
- 대상 밖 사용자(12/2 교수님 피드백)에게도 같은 문제가 나오는가
