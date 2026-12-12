---
title: 팀 구성과 역할
date: 2026-12-12
author: Namheon Kim
area: team
type: guide
status: final
summary_en: Who is on the team and what each person did, with the evidence for each claim.
related: [docs/decisions/2026-11-30_team_final-sprint-roles-and-timeline.md, docs/decisions/2026-11-21_team_four-work-areas.md]
---

# 팀 구성과 역할

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

네 명이 한 팀입니다. 아래 내용은 채팅 기록과 Git 커밋에서 확인되는 것만 적었습니다.

## 팀원
| 이름 | GitHub 커밋 이름 | 주로 한 일 |
|---|---|---|
| Antonina Chibisova (Toni) | `anthony-chibis`, `Antonina` | 주제 제안, 인터뷰 가이드·설문·카드 소팅, 보고서 초안, 프로토타입 감사, Supabase 앱 첫 버전, 사용성 테스트 전체, 12/11 수정 PR |
| Beomsoon Park (박범순) | `pbeomsoon` | Apps Script 프로토타입, 재디자인, 웹 푸시, 온보딩, 교수님 공지 정리 |
| Jihan Im (임지한) | `dlafk` (세션 커밋은 `Claude`) | 회의실 예약·Zoom, 실제 AI 연결(사진·음성·글), POSTECH GenAI 연동 |
| Namheon Kim (김남헌) | `Namheon Kim`, `hanazi8282-maker` | 투표 진행, 프로토타입 권한 오류 분석, 4개 작업 영역 제안, 문서화 가이드, 문서 보완, Google 로그인 |

## 11/30 회의에서 정한 마지막 분담
1. Namheon: README와 agent용 md 파일, Park 교수님께 MVP 설명, Google 로그인
2. Beomsoon: 앱 UI 디자인(재고 구조), 첫 사용자 온보딩
3. Jihan: AI API로 사진 → 글, 음성 → 글
4. Antonina: 사용성 테스트와 자료 정리, 최종 발표 자료

## 커밋 수로 본 기여 (main, 2026-12-11 기준 130개)
- `anthony-chibis` + `Antonina`: 66
- `pbeomsoon` + `Park, Beom Soon`: 46
- `Claude` (Claude Code 세션이 직접 남긴 커밋): 14. 그중 13개는 12/03 ~ 12/07의 `api-ai` 작업(Jihan 담당 영역), 1개는 11/25 프로토타입 가져오기
- `dlafk`: 4

Namheon의 11월 작업은 프로토타입 시기(Apps Script 편집기 안)와 문서 가이드라서 위 숫자에 잡히지 않습니다. 12/12의 문서 정리는 PR #26(커밋 2개 + 병합 커밋)으로 main에 들어갔습니다. 12/02의 `docs: add team guide v2` 커밋은 Namheon이 채팅에 공유한 파일을 Beomsoon 계정으로 올린 것입니다(`TO VERIFY`: 누가 올렸는지).

## 문서 작성자 표기
문서 머리말의 `author:`는 그 문서를 쓴 사람입니다. 이 묶음(2026-12-12)은 Namheon이 팀 전체의 과정을 소급 정리한 것이므로 `author: Namheon Kim`이지만, 본문에서 **누가 실제로 그 일을 했는지** 따로 밝힙니다.
