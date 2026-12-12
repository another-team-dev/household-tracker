---
title: Raise the assistant's daily limits to 30 per user and 600 for the project
date: 2026-12-13
author: Antonina Chibisova
area: api-ai
type: decision
status: final
summary_en: Before the class of 14 Dec the daily budget of the assistant was raised from 12 to 30 requests per user and from 100 to 600 for the whole project, in the live database and in a new migration file.
related: [docs/data-model/assistant-request-counts.md, supabase/migrations/20261212171500_assistant_request_budget_30_600.sql, docs/assistant-setup.md]
---

# Raise the assistant's daily limits to 30 per user and 600 for the project

**한국어 요약:** 12/14 발표 수업에서 여러 명이 15분 동안 함께 써 보기 때문에, 도우미의 하루 한도를 사용자 12회 → 30회, 전체 100회 → 600회로 올렸습니다. 실제 DB에는 SQL 편집기로 적용했고, 저장소에는 새 마이그레이션 파일을 더했습니다. POSTECH 쪽 한도는 그대로입니다.

## Why
On 14 Dec the class tries the app for 15 minutes at the same time. With 100 requests a day for the whole project, about ten active people would use up the budget, and the rest would see "limit reached". The diary study also showed single users reaching 12 a day.

## What was decided
| Limit | Before | Now |
|---|---|---|
| One user, per day | 12 | 30 |
| Whole project, per day | 100 | 600 |

The day still changes at 00:00 UTC, which is 09:00 in Korea. The rest of the function is the same: the user's count is raised first, old rows are removed after 7 days, only the server may call it.

## Why these numbers
- 30 per user covers a 15-minute trial with photos and follow-up questions, and still stops one guest from using everything.
- 600 for the project is 20 people at the full 30, or 40 people at 15.
- The cost is free for the team: the requests go to the university's service. By 6 Dec the project had used about 325 of 15,000 weekly credits.

## What this does not change
The university's service has its own short-term limit, which the team cannot see or change. On 6 Dec it answered "too many requests" while the team's own budget was not used up. If many people send at the same second, some may still have to try again.

## How it was applied
1. The function was replaced in the live database through the Supabase SQL editor on 13 Dec 2026 (KST), and read back: the two numbers are 30 and 600.
2. The same statement is in `supabase/migrations/20261212171500_assistant_request_budget_30_600.sql`. The migration history of the live database is out of step with the repository, so `supabase db push` is not used.

## To check
- [ ] In class on 14 Dec: nobody sees the daily limit message.
- [ ] After class: the highest count of one user and of `global` for that day.
