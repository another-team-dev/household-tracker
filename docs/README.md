---
title: 문서 지도: docs 폴더 읽는 법
date: 2026-12-12
author: Namheon Kim
area: team
type: guide
status: final
summary_en: Index of the docs folder: what each subfolder holds and a suggested reading order.
related: [docs/00-overview/README.md, TEAM_GUIDE_v2.md]
---

# 문서 지도: docs 폴더 읽는 법

## 처음 읽는 순서
1. `00-overview/project-overview.md` → 무엇을 만들었나
2. `00-overview/timeline.md` → 어떤 순서로 진행했나
3. `research/` → 사용자를 어떻게 조사했고 무엇을 배웠나
4. `decisions/` → 왜 이렇게 만들었나
5. `data-model/`, `architecture/`, `api/` → 어떻게 만들어져 있나
6. `sessions/`, `prompts/` → AI(Claude)와 어떻게 일했나

## 폴더
| 폴더 | 내용 | 파일 이름 |
|---|---|---|
| `00-overview/` | 프로젝트 전체 설명 | 주제 이름 |
| `research/` | 인터뷰, 페르소나, 사용성 테스트, 교수님 피드백 | 날짜_영역_주제 |
| `meetings/` | 회의 기록 | 날짜_영역_주제 |
| `decisions/` | 결정과 그 이유 | 날짜_영역_주제 |
| `plans/` | 만들기 전 계획 | 날짜_영역_주제 |
| `prompts/` | Claude에게 한 요청 원문 | 날짜_영역_주제 |
| `sessions/` | Claude 세션 기록 | 날짜_영역_주제 |
| `implementation/` | 기능·수정이 어떻게 만들어졌나 | 날짜_영역_주제 |
| `bugs/` | 오류와 해결 | 날짜_영역_주제 |
| `tests/` | 사람이 확인할 체크리스트 | 날짜_영역_주제 |
| `api/` | 서버 함수와 DB 함수 설명 | 함수 이름 |
| `data-model/` | 테이블별 설명 | 테이블 이름 |
| `architecture/` | 부품별 동작 설명 | 주제 이름 |
| `prototype/` | Apps Script 프로토타입 기록 | 주제 이름 |
| `guides/` | 팀원용 안내 | 주제 이름 |
| `members/<이름>/` | 개인 일일 로그 | 날짜_daily-log |

## 영역(area) 값
`platform`, `inventory`, `api-ai`, `design` 네 가지는 2026-11-21에 정한 작업 영역입니다. 조사·회의처럼 팀 전체에 걸친 문서는 `team`으로 적었습니다(2026-12-12 추가).

## 소급 문서 표시
2026-12-12에 한꺼번에 정리한 문서는 머리말에 `date: 2026-12-12`(쓴 날)와 `event_date`(실제 일이 있었던 날)를 따로 적고, 본문 첫머리에 근거를 밝혔습니다.
