---
title: 발견: 음성 입력이 쉼에서 끊기고 녹음 표시가 없음
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Usability finding from session2 number 8: observation, severity as reported, what was done about it and what it teaches.
event_date: 2026-12-10
related: [docs/research/2026-12-10_team_usability-session-2.md, docs/research/usability-findings-tracker.md, docs/research/findings/README.md]
---

# 발견: 음성 입력이 쉼에서 끊기고 녹음 표시가 없음

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 출처
12/10 사용성 테스트 2회차, 8번. 진행과 기록: Antonina.

## 관찰
잠깐 쉬면 문장 중간에 전송됐다. 녹음이 시작됐는지도 분명하지 않았다.

## 결과 글에서의 분류
중요

## 처리 상태 (2026-12-12)
**처리**

근거: PR #12 `fix/voice-longer`: 4초까지 기다림, 녹음 띠와 멈춤 버튼. PR #25

"처리"는 main에 병합된 변경이 있다는 뜻이고, 다음 테스트에서 문제가 사라졌는지 확인했다는 뜻은 아닙니다.

## 여기서 배울 것
브라우저 음성 인식을 택한 결정(11/30)의 대가. 영어가 모국어가 아닌 참여자는 낱말을 찾느라 자주 멈춘다(인터뷰 녹취에서도 같음).

## 관련 테스트 과제
T10

## 다음에 확인할 것
- 수정 뒤의 판으로 같은 과제를 다시 했을 때 문제가 사라졌는가
- 대상 밖 사용자(12/2 교수님 피드백)에게도 같은 문제가 나오는가
