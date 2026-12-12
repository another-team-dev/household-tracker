---
title: 30 Nov meeting: what we decided (Antonina's record)
date: 2026-12-12
author: Antonina Chibisova
area: team
type: meeting
status: draft
summary_en: Scope, roles and timeline agreed at the 30 Nov planning meeting, written by Antonina from her own recording of it.
event_date: 2026-11-30
related: [docs/meetings/2026-11-30_team_final-sprint-planning.md, docs/decisions/2026-11-30_team_final-sprint-roles-and-timeline.md, docs/decisions/2026-11-30_api-ai_voice-with-web-speech-api.md]
---

# 30 Nov meeting: what we decided (Antonina's record)

**한국어 요약:** 11/30 계획 회의에서 정한 범위, 역할, 일정을 Antonina가 자신의 회의 녹음을 바탕으로 정리했습니다. 범위: 실제 AI(사진·음성), Google 로그인, 온보딩, 디자인, 사용성 테스트. 역할: 1 Namheon, 2 Beomsoon, 3 Jihan, 4 Antonina. 최종 발표는 12/14.

> **Source:** Antonina's own audio recording of the meeting (about 45 min; she joined a few minutes after the start) and her memory of it; written on 2026-12-12. It adds to `docs/meetings/2026-11-30_team_final-sprint-planning.md`. The basis of the meeting was the set-up document Antonina had sent beforehand (`docs/plans/2026-11-29_platform_setup-overview.md`).

## Scope
| Item | Decision |
|---|---|
| AI | Connect a real AI for photos and voice. Try the university's AI service first |
| Voice | Antonina proposed the phone's own speech-to-text instead of sending audio to the AI (works on a poor connection, costs no tokens). To be checked whether a web app can use it |
| Sign-in | Google only. Kakao is dropped (approval takes about a week and may be refused). E-mail and password is postponed: Antonina pointed out that sending e-mails is either paid or limited to a couple per hour |
| Onboarding | Added, after Prof. Park's question at the progress presentation |
| Design | Added as its own part: the overall look and the structure of the inventory screens |
| User testing | Antonina: test with at least one user first, to learn where people struggle; then a small report |
| Presentation | Everyone presents; one person prepares the first version of the slides. Antonina proposed a video of the working app instead of screenshots only |

## Roles
| # | Who | Part |
|---|---|---|
| 1 | Namheon | Documents for the repository (README, guide for AI agents, conventions), explaining the MVP to Prof. Park, Google sign-in (to be built two or three days before the presentation) |
| 2 | Beomsoon | App design and the structure of the inventory screens |
| 3 | Jihan | Real AI for photo and voice |
| 4 | Antonina | Usability testing and the final presentation material. She also asked for onboarding |

Each part has one lead; others help.

## Timeline and working rules
- Development of the functions: by the end of that week.
- Antonina runs a quick user test on the current version at once and reports anything urgent.
- Before each later test the developers tell her what has changed.
- Whoever connects the AI writes down its limits (requests per day), asked by Antonina.
- Prompts and AI conversations are kept as markdown files in the repository; Namheon writes a short guide.
- **Final presentation: 14 December.** One teammate said 15; Antonina corrected it at the end of the meeting. Everything is due the day before.
