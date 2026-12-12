---
title: Prompt: answer the open questions and correct what is out of date
date: 2026-12-13
author: Antonina Chibisova
area: team
type: prompt
status: draft
summary_en: After a full reading of every markdown file, Antonina answered the questions addressed to her and asked for the out-of-date statements to be corrected, including in documents written by Namheon.
related: [docs/tests/2026-12-12_team_docs-backfill-review-checklist.md, docs/prompts/2026-11-25_platform_move-to-github-and-supabase.md, docs/plans/2026-12-12_team_findings-for-further-research.md]
---

# Prompt: answer the open questions and correct what is out of date

**한국어 요약:** 저장소의 모든 md 파일을 읽은 뒤, Antonina가 자신에게 온 질문에 답하고 낡은 내용을 고치도록 요청했습니다. Namheon이 쓴 문서도 포함합니다. 고친 문서에는 "2026-12-13 수정" 또는 "Antonina 확인"을 적었습니다.

## The request (Russian, 13 Dec 2026, in two messages)
First, after the reading: list the questions addressed to her and everything found out of date, so that she can answer all at once. Then her answers, numbered. The parts that decide what changes:

> да, правь.
> по поводу 28 — вообще допиши всё, что сейчас есть в жалобах людей из личных тестирований и в формах как "отложено для дальнейшего исследования" или как там.
> по поводу 29 — кнопка все ещё выглядит живой, просто надпись добавилась.
> по поводу 45 — пока не делай.
> все что не противоречие написанному мной выше — правь от моего имени.

## Goal
1. Her answers are written where the questions were asked.
2. Statements that no longer match `main` are corrected, with the date and who confirmed.
3. Every complaint from the diary forms and the moderated tests that is not fixed is listed as kept for further research.
4. The first prompt of 25 Nov is recorded in the structure the course teaches.

## Constraints
- Documents by another author keep their `author`; a correction is marked with the date and "Antonina".
- Generated folders (`commits`, `pull-requests`, `design/screens`, `api/client`) are not edited by hand and not regenerated in this change.
- Participants by code only.
- No change to the app in this pull request.

## Answered later the same night
- The course is CITE405 Human-Centered Design Studio; grading items were not announced.
- The account table of 29 Nov was never filled in at the meeting. It now holds only what other documents confirm.
- Interviews P-11 and P-12 were moderated by Jihan.
- The assistant's daily limits were raised to 30 per user and 600 for the project (separate pull request).
- The markdown prompts from Prof. Park's part of the course were added under `docs/prompts/course-ai-assignments/`.
