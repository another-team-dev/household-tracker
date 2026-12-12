---
title: 11/29 준비 문서 1: 실제 AI 도우미
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: plan
status: final
summary_en: Item 1 of the 29 Nov setup document: why a real model is needed before usability tests, the data-use and key-safety blockers, the planned steps and what was actually built.
event_date: 2026-11-29
related: [docs/plans/2026-11-29_platform_setup-overview.md, docs/decisions/2026-12-03_api-ai_postech-openai-compatible.md, docs/decisions/2026-12-03_api-ai_key-on-server-side.md]
---

# 11/29 준비 문서 1: 실제 AI 도우미

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

## 왜
"사용성 테스트 전에 실제 모델이 필요하다. 사진, 음성, 한 문장으로 물품을 넣는 것이 이 앱의 주된 약속이기 때문이다. 지금은 정해진 시연만 돌아간다."

## 막는 것 (11/29 기준 조사)
1. **무료 등급의 데이터 사용.** Gemini API 무료 등급에서는 입력과 답이 제품 개선에 쓰일 수 있고 사람이 볼 수 있다. 약관은 민감·기밀·개인 정보를 무료 등급에 보내지 말라고 한다. "약 상자 사진은 개인 정보의 경계에 있다."
2. **유료 등급이면 해결.** 결제를 켜면 개선에 쓰지 않는다. 대신 카드와 요청당 비용.
3. **사용량 제한.** 키가 아니라 프로젝트 단위. 정확한 숫자는 콘솔에서만 보이고 자주 바뀐다.
4. **키는 비밀이어야 한다.** "우리 앱은 브라우저에서 도는 공개 코드다. 코드에 든 키는 누구나 복사해 다 써 버릴 수 있다. 키를 쥔 작은 서버 함수(Supabase Edge Function)를 거쳐야 한다."

## 계획한 단계
1. 한 명이 AI Studio에서 키 생성
2. 키를 한 사람에게만 **비공개로** 전달 (GitHub에 올리지 않음)
3. Supabase Secrets에 저장
4. Claude가 Edge Function 작성: 글·사진·음성을 받아 모델에 묻고, 물품 변경 목록을 돌려줌. 앱은 시연처럼 되돌리기와 함께 보여 줌
5. 집마다 하루 한도
6. 유료로 가지 않는다면 처방전이나 이름이 적힌 문서를 찍지 말라는 경고

## 팀이 정할 것
무료 등급 + 경고로 시작할지, 처음부터 결제를 켤지.

## 실제로 된 것
| 계획 | 실제 | 근거 |
|---|---|---|
| Gemini API 직접 | **POSTECH GenAI의 OpenAI 호환 API** (모델은 Gemini 계열) | 12/2 Jihan이 학교 API를 받음. 12/5 팀 결정 |
| 키는 서버에만 | 그대로 | `assistant` Edge Function, Secrets |
| 되돌리기와 함께 | 그대로. 바로 저장 + 되돌리기 | 12/5 팀 결정 |
| 집마다 하루 한도 | **사용자마다 12회 + 전체 100회** | `reserve_assistant_request` |
| 개인 문서 경고 | "시험 중" 경고 | 12/5 결정 문서 |
| 음성도 모델에 | 음성은 브라우저에서 글로 바꾼 뒤 전달 | 11/30 Beomsoon의 제안 |

## 학교 API로 바뀌며 달라진 점
무료 등급의 데이터 사용 문제와 결제 문제를 **학교가 제공하는 서비스를 씀으로써** 피했습니다. 대신 학교 쪽 사용 한도가 따로 있고(12/6 한도 오류), 학교 서비스가 Supabase 서버에서 오는 호출을 받는지 확인해야 했습니다(12/5 Jihan의 미확인 항목 → 같은 날 확인).

## 중간 단계
12/3 Beomsoon의 커밋 `feat(assistant): add opt-in Gemini text chat with review`가 이 계획대로의 첫 구현(Gemini 직접, 글만, 확인 후 저장, 로그인·집 확인, 요청 예산)이었고, 12/5에 Jihan의 POSTECH 구현과 합쳐졌습니다.
