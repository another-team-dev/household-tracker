---
title: 발견: "나중에 알림"을 찾기 어려움 (파일럿)
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Usability finding from pilot number 3: observation, severity as reported, what was done about it and what it teaches.
event_date: 2026-11-30
related: [docs/research/2026-11-30_team_pilot-usability-test.md, docs/research/usability-findings-tracker.md, docs/research/findings/README.md]
---

# 발견: "나중에 알림"을 찾기 어려움 (파일럿)

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 출처
11/30 파일럿 사용성 테스트 (1명), 3번. 진행과 기록: Antonina.

## 관찰
"내일 사라고 알려 줘"를 원했지만 찾지 못하고 약을 "다 씀"으로 처리해 알림을 잃었다. 진행자 제안: 다 쓰면 장보기에 추가할지 묻기.

## 결과 글에서의 분류
중요

## 처리 상태 (2026-12-12)
**일부**

근거: 12/3 `feat(reminders): surface snooze and repurchase actions`, 구매 알림. 2회차에서 다시 나옴

"처리"는 main에 병합된 변경이 있다는 뜻이고, 다음 테스트에서 문제가 사라졌는지 확인했다는 뜻은 아닙니다.

## 여기서 배울 것
과제를 **끝내기는 했지만 틀린 방법으로** 끝낸 경우. 참여자는 실패했다고 느끼지 않으므로 관찰하지 않으면 드러나지 않는다.

## 관련 테스트 과제
T8

## 다음에 확인할 것
- 수정 뒤의 판으로 같은 과제를 다시 했을 때 문제가 사라졌는가
- 대상 밖 사용자(12/2 교수님 피드백)에게도 같은 문제가 나오는가
