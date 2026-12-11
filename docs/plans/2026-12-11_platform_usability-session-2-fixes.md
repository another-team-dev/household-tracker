---
title: Plan: eight independent draft branches for the session 2 fixes
date: 2026-12-11
author: Antonina Chibisova
area: platform
type: plan
status: draft
summary_en: One branch and one draft pull request per fix, all cut from the same main, written so that any subset merges without conflicts; server-side changes are prepared but not deployed.
related: [docs/prompts/2026-12-11_platform_usability-session-2-fixes.md, docs/sessions/2026-12-11_platform_usability-session-2-fixes.md]
---

# Plan: eight independent draft branches for the session 2 fixes

**한국어 요약:** 수정 하나에 브랜치 하나, draft PR 하나. 모두 같은 `main` 에서 시작하고, 어떤 조합으로 병합해도 충돌이 없게 만든다. 서버 쪽 변경은 준비만 하고 배포하지 않는다.

> Note: Antonina approved this plan in the chat before any code was written ("do it as you suggest").

## Problem
Usability session 2 (2026-12-09) showed problems that can be fixed before the presentation, but it is not known who will have time to do it.

## Scope
- In: the eight items of the request, each as code + tests + documents on its own branch, each with a draft pull request.
- Out: merging, deploying the app, deploying Supabase functions, onboarding (the team has it), the push delivery problem on one participant's phone (not reproduced, may be that phone).

## Steps
1. Read the current `main` and run its tests as the baseline.
2. For each item: branch from `origin/main` → change → `tests/e2e.py`, `tests/pilot_e2e.py`, and the unit tests that apply → documents → push → draft pull request.
3. Order, by how much each hurt in the session: camera in Chrome → voice input → push state on the reminder screens → assistant entry on the form → app guide for the assistant → several photos → notification buttons → APK plan.
4. Keep the branches mergeable in any combination: touch different lines, add new files rather than editing shared long lines, bump the service worker cache to the same value (`v24`) everywhere.
5. At the end, merge all branches together locally (not pushed) and run every test on the result.

## Risks
- **Two branches edit the same long line of `app.js`** (the composer template). Handled by moving two changes out of the template; checked by the trial merge.
- **Not testable in the session:** real phones, real speech, the real AI model, real push. Each branch has a checklist for a person; nothing is claimed as verified there.
- **Server changes** (app guide, several photos, notification buttons) do nothing until a function is deployed; each note says which function and in which order.
- **Design decisions** belong to the design lead: the two changes that touch wording and layout are marked as proposals.

## Definition of done
- [x] Eight draft pull requests, none merged.
- [x] Each branch passes the test suites on its own.
- [x] All eight merged together locally: no conflicts, all tests pass.
- [ ] A person has gone through the checklists on real devices (not done).
