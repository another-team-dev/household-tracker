---
title: 11/29 준비 문서 개요: 다음에 갖춰야 할 것 일곱 가지
date: 2026-12-12
author: Namheon Kim
area: platform
type: plan
status: final
summary_en: Overview of the 29 Nov setup document prepared for the 30 Nov meeting: seven items, who must act, and what happened to each.
event_date: 2026-11-29
related: [docs/meetings/2026-11-30_team_final-sprint-planning.md, docs/plans/2026-11-29_platform_setup-decisions-and-outcomes.md]
---

# 11/29 준비 문서 개요: 다음에 갖춰야 할 것 일곱 가지

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

11/30 회의의 안건으로 Antonina가 미리 공유한 Google 문서 "Household Tracker: what we need to set up next"의 내용입니다. 출처를 연 날짜가 11/29로 적혀 있습니다. 새 앱의 뼈대가 생긴 직후, **코드 밖에서 사람이 해야 하는 일**을 정리한 문서입니다.

## 한 줄 요약 (원문)
아래 전부 무료로 가능하지만, 세 가지는 누군가 자기 이름으로 계정을 만들어야 한다: Gemini API 키, Google 로그인용 Google Cloud 프로젝트, Kakao Developers 앱.

## 일곱 가지
| # | 항목 | 왜 필요한가 | 가장 큰 걸림돌 | 누가 |
|---|---|---|---|---|
| 1 | 실제 AI 도우미 | 도우미가 물품을 넣는 주된 방법인데 지금은 정해진 시연 | 무료 등급은 데이터가 제품 개선에 쓰일 수 있음. 키를 앱 코드에 두면 안 됨 | 한 명이 키 생성 |
| 2 | Google 로그인 | 게스트는 브라우저 자료를 지우면 자료를 잃음. 여러 기기에서 한 계정 | Google Cloud 프로젝트와 동의 화면. 브랜드 인증 전에는 우리 이름이 안 보임 | 한 명이 프로젝트 생성 |
| 3 | Kakao 로그인 | 한국 사용자 대부분이 기대 | Kakao 앱, 이메일을 받으려면 비즈 앱 | Kakao 계정이 있는 한국인 팀원 |
| 4 | 이메일 + 비밀번호 | Google, Kakao가 없는 사람 | Supabase 기본 메일은 시간당 2통 | 메일 서비스 계정 필요 |
| 5 | 푸시 알림 | 알림이 잠긴 폰까지 닿아야 함 | 서버의 발신과 일정. iPhone은 홈 화면에 추가해야 | 누구든 / Claude |
| 6 | 집 공유 | 가족과 룸메이트가 한 재고를 공유 | 참여 코드는 있음. 초대 화면이 없음 | 누구든 / Claude |
| 7 | 백엔드 유지 | 무료 Supabase 프로젝트는 7일 미사용 시 일시 중지 | 누군가 쓰거나 주간 핑 | 팀원 누구든 |

## 문서의 구성
항목마다 같은 틀: 왜 필요한가 → 무엇이 막는가 → 정확히 무엇을 해야 하는가. 마지막에 회의에서 정할 것의 체크 목록.

## 이 저장소의 관련 문서
- 항목별: `2026-11-29_platform_setup-ai-assistant.md`, `…setup-google-sign-in.md`, `…setup-kakao-and-email.md`, `…setup-push.md`, `…setup-sharing-and-small-features.md`, `…setup-infrastructure.md`
- 회의에서 정할 것과 그 뒤의 실제: `…setup-decisions-and-outcomes.md`

## 이 문서의 가치
- 기술 선택마다 **공식 문서를 근거로** 달았습니다 (약관, 요금, 제한). 끝에 "검색 요약만 보고 전체 페이지는 보지 않은 것"도 밝혔습니다.
- "누가 해야 하는가"를 항목마다 적어 회의에서 바로 나눌 수 있게 했습니다. 11/30의 분담이 이 표에서 나왔습니다.

## 2주 뒤의 상태 (2026-12-12)
| # | 상태 |
|---|---|
| 1 | 완료. 다만 Gemini가 아니라 POSTECH GenAI |
| 2 | 예정 (Namheon, 12/13 ~) |
| 3, 4 | 하지 않음 |
| 5 | 완료 (12/4) |
| 6 | 참여는 집 ID로 가능. 초대 화면은 없음 |
| 7 | 테스트로 매일 쓰이는 중 |
