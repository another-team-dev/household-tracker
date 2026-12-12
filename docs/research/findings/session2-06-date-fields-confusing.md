---
title: 발견: 날짜 칸이 헷갈림
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Usability finding from session2 number 6: observation, severity as reported, what was done about it and what it teaches.
event_date: 2026-12-10
related: [docs/research/2026-12-10_team_usability-session-2.md, docs/research/usability-findings-tracker.md, docs/research/findings/README.md]
---

# 발견: 날짜 칸이 헷갈림

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 출처
12/10 사용성 테스트 2회차, 6번. 진행과 기록: Antonina.

## 관찰
"개봉 후 사용 기간"과 "교체 주기"를 같은 것으로 보고 잘못 썼다. 개봉일을 넣으면 예상 기한이 바로 보이기를 기대했다.

## 결과 글에서의 분류
중요

## 처리 상태 (2026-12-12)
**일부**

근거: PR #22: "오늘 개봉" 뒤 실제 기한 표시. 칸 이름 혼동은 미확인

"처리"는 main에 병합된 변경이 있다는 뜻이고, 다음 테스트에서 문제가 사라졌는지 확인했다는 뜻은 아닙니다.

## 여기서 배울 것
모델이 풍부할수록(날짜 종류 5가지, 개봉 후 기간, 교체 주기) 양식이 어려워진다. 조사에서 얻은 구분이 화면에서는 부담이 됨.

## 관련 테스트 과제
T4

## 다음에 확인할 것
- 수정 뒤의 판으로 같은 과제를 다시 했을 때 문제가 사라졌는가
- 대상 밖 사용자(12/2 교수님 피드백)에게도 같은 문제가 나오는가
