---
title: 발견: Android Chrome에서 사진 추가가 갤러리만 열고 카메라가 없음
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Usability finding from session2 number 1: observation, severity as reported, what was done about it and what it teaches.
event_date: 2026-12-10
related: [docs/research/2026-12-10_team_usability-session-2.md, docs/research/usability-findings-tracker.md, docs/research/findings/README.md]
---

# 발견: Android Chrome에서 사진 추가가 갤러리만 열고 카메라가 없음

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 출처
12/10 사용성 테스트 2회차, 1번. 진행과 기록: Antonina.

## 관찰
다른 브라우저에서는 됨.

## 결과 글에서의 분류
급함

## 처리 상태 (2026-12-12)
**처리**

근거: PR #11 `fix/camera-chrome`: 카메라와 갤러리를 따로 고르게

"처리"는 main에 병합된 변경이 있다는 뜻이고, 다음 테스트에서 문제가 사라졌는지 확인했다는 뜻은 아닙니다.

## 여기서 배울 것
브라우저마다 다르게 동작하는 부분은 자동 검사로 잡히지 않는다.

## 관련 테스트 과제
T10

## 다음에 확인할 것
- 수정 뒤의 판으로 같은 과제를 다시 했을 때 문제가 사라졌는가
- 대상 밖 사용자(12/2 교수님 피드백)에게도 같은 문제가 나오는가
