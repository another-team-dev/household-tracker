---
title: 프로젝트 개요: Household Tracker (집기록)
date: 2026-12-12
author: Namheon Kim
area: team
type: guide
status: final
summary_en: One-page overview of what Household Tracker is, who it is for and how it was built.
related: [docs/00-overview/timeline.md, docs/00-overview/architecture.md, docs/research/2026-10-17_team_persona-and-insights.md]
---

# 프로젝트 개요: Household Tracker (집기록)

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 한 줄 소개
집 안에서 **기한이 지나거나 주기적으로 교체해야 하는 물건**(식품, 약, 화장품, 필터, 배터리 등)을 한곳에서 관리하고, 사진·음성·글로 AI 도우미에게 말해서 등록할 수 있는 설치형 웹 앱(PWA)입니다.

## 어떤 수업의 프로젝트인가
POSTECH HCD(Human-Centered Design) 수업의 팀 프로젝트입니다. 팀 채팅방 이름은 "HCD Team"이고, 수업은 Ma 교수님(사용자 조사·디자인 과정)과 Park 교수님(AI를 활용한 구현) 두 축으로 진행됐습니다. 수업의 정확한 이름은 **CITE405 Human-Centered Design Studio**입니다. 평가 항목을 정리한 문서는 없습니다. 수업에서 말로 알려 준 것은 세 가지입니다 (Antonina의 수업 노트, 2026-12-13). 12/14 발표에서 다른 학생들이 카드에 적는 피드백을 교수님이 모아 점수에 참고한다. 최종 보고서에서는 "무엇을"보다 "어떻게"를 본다. 올해 프로젝트에는 "AI 시대의 human-centered design이 무엇인가"에 대한 생각이 들어가야 한다. 자세한 내용: [최종 발표와 보고서 요구사항](../plans/2026-12-13_team_final-presentation-and-report-requirements.md).

## 풀려는 문제
2026-10-07 Antonina가 제안한 문제 정의를 그대로 따릅니다.
- 누구나 집에 기한 지난 약이나 잊어버린 필터가 있다.
- 기존 앱은 대부분 한 영역(주로 식품)만 다룬다.
- 사용자가 금방 입력을 그만둔다. **"업데이트가 귀찮다"가 가장 어려운 문제**다.

## 우리가 택한 해결 방향
| 문제 | 앱에서의 답 | 코드 위치 |
|---|---|---|
| 한 영역만 다룸 | 식품·약·화장품·교체품을 한 목록에, 날짜 종류(소비기한/품질유지기한/유통기한/교체 예정일/없음)로 구분 | `items.date_type` |
| 입력이 귀찮음 | AI 도우미: 사진(최대 4장), 음성, 글로 등록·수정 | `supabase/functions/assistant` |
| 잊어버림 | 물품별·집 기본 알림 규칙, 기기 푸시 알림, "나중에 알림" | `reminder_rules`, `send-reminders` |
| 가족과 같이 씀 | 집(household) 단위 공유, 집 ID로 참여 | `households.join_code` |
| 다 쓰면 끝 | 장보기 목록과 보관함(archive) | `shopping_entries`, `items.archived_at` |

## 두 번 만들었다
1. **프로토타입 (2026-11-19 ~ 11-22):** Google Apps Script + Google Sheets. v1.3.3까지. `apps-script/`에 그대로 보관.
2. **현재 앱 (2026-11-25 ~):** GitHub Pages(정적 PWA) + Supabase(DB, Edge Functions). `app/`, `supabase/`.

옮긴 이유는 `docs/decisions/2026-11-25_platform_move-to-github-and-supabase.md`에 있습니다.

## 지원 언어
영어, 한국어, 러시아어 (`app/js/i18n.js`, `app/js/i18n-ru.js`).
