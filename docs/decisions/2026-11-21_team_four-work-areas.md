---
title: 작업 영역 네 가지로 나누기
date: 2026-12-12
author: Namheon Kim
area: team
type: decision
status: final
summary_en: Namheon's 21 Nov proposal to split the work into four areas (platform, inventory, api-ai, design), which became the area field of every document.
event_date: 2026-11-21
related: [docs/prompts/2026-11-21_platform_apps-script-permission-error.md, docs/00-overview/team-and-roles.md, TEAM_GUIDE_v2.md]
---

# 작업 영역 네 가지로 나누기

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 배경
11/21 Beomsoon이 "보고서 파트를 어떻게 나눌지 이야기해야 한다"고 했고, 프로토타입 코드는 한 파일(`Code.gs`)에 모든 것이 들어 있어 네 명이 동시에 손대기 어려웠습니다.

## 제안 (Namheon, 11/21 17:18)
| # | 영역 | 범위 | 첫 과제 |
|---|---|---|---|
| 1 | Platform, Deployment & Security | Apps Script 설정, 배포, OAuth 범위, Script Properties, 저장 계층, 트리거, 접근 제어, 할당량 | 권한 오류를 고치고 안정적인 `/exec` 주소 공개 |
| 2 | Inventory Core Logic | 물품, 분류, 장보기 목록, 활동 기록, 날짜·기한 계산, 알림 생성, 되돌리기, 검증, 사용·낭비 통계 | 중복 처리, 날짜 로직의 예외, 통계 정확도 |
| 3 | API & AI Integration | 프런트와 백엔드 사이의 `api(operation, args)` 약속, 오류 처리, Gemini 프롬프트와 스키마, 사진·음성 입력, 대화 흐름, 하루 사용 한도 | 모든 API 동작 문서화, 인식 정확도와 비용 한도 |
| 4 | Design & Frontend (UI/UX) | 모든 화면, 시각 디자인, 한국어·영어 문구, 접근성, 모바일 배치, 알림 UI, 온보딩, QA | 주요 흐름 사용성 검토, 릴리스별 QA 체크리스트 |

### 함께 제안한 규칙
- 배포와 OAuth 범위는 1번 담당만 바꾼다 (범위가 바뀌면 모두 다시 승인해야 하므로).
- `api()` 약속이나 상태 구조를 바꾸려면 3번이 4번과 먼저 합의한다.

## 제안이 만들어진 과정
Namheon이 Claude에게 "네 파트로 역할 분담을 하려면 어떻게 나누면 좋을까"를 물었고, Claude의 첫 안은 ③ AI·채팅, ④ 화면·알림·품질이었습니다. Namheon이 **API를 ③에 넣고 ④를 디자인 중심으로** 바꿔 위 구성이 됐습니다 (`docs/prompts/2026-11-21_platform_apps-script-permission-error.md`).

## 논의
- Beomsoon: 개발 분담용으로 보이고 Park 교수님 과제에 맞는 듯하다. 지금 보고서에도 쓸까?
- Namheon: 최종 프로젝트용이다. 이번 과제는 마감 전 마지막 버전을 쓰면 된다.

## 결과
- 사람별 담당으로는 11/30 회의에서 다른 분담(기능 단위)이 정해졌습니다.
- 그러나 **네 영역의 이름은 문서 체계로 남았습니다.** `TEAM_GUIDE_v2.md`의 `area: platform | inventory | api-ai | design`, 파일 이름의 `날짜_영역_주제`, 커밋 메시지의 `feat(api-ai): …`가 모두 여기서 나왔습니다.
- 2026-12-11 기준 기존 문서의 영역 분포: api-ai 53, platform 11, inventory 3, design 2.

## 한계
범위 설명은 Apps Script 구조(`Code.gs`의 함수 이름) 기준으로 쓴 것이라, Supabase로 옮긴 뒤의 파일 구조와는 일대일로 맞지 않습니다.
