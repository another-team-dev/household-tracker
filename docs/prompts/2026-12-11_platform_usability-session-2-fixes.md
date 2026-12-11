---
title: Request: fixes after usability session 2, as separate optional branches
date: 2026-12-11
author: Antonina Chibisova
area: platform
type: prompt
status: draft
summary_en: Antonina asked for eight fixes from usability session 2 to be prepared as independent draft branches that the developers can take in full, in part, or not at all, with nothing deployed.
related: [docs/plans/2026-12-11_platform_usability-session-2-fixes.md, docs/sessions/2026-12-11_platform_usability-session-2-fixes.md]
---

# Request: fixes after usability session 2, as separate optional branches

**한국어 요약:** 사용성 테스트 2회차에서 나온 문제 8가지를, 개발 담당자가 전부·일부만 가져가거나 버릴 수 있도록 서로 독립된 draft 브랜치로 준비해 달라는 요청이다. 배포는 하지 않는다.

## The request
The first version was a voice note in Russian, on 2026-12-11. Antonina then confirmed this list in English (her wording, numbered by her):

> 1. Voice input: wait longer, don't stop at the first pause
> 2. Clear animation showing that recording is on
> 3. Allow several photos instead of one
> 4. Bug: in Chrome only the gallery opens, the camera should too
> 5. Make an APK
> 6. In Change reminders, add a button to the notification settings so push can be turned on
> 7. Teach the AI assistant about the app: where things are and how they work
> 8. Make it obvious that items can be added through the AI (for example, in the add item form)

Added later the same day: from a notification it should be possible to say "send me this notification again in 5 minutes", plus what was planned earlier for notifications (the quick actions of use case UC-02). Onboarding was on the first list and was taken off, because the team is already working on it.

## Goal
Have every fix ready before the final presentation (2026-12-14), without getting in the developers' way:
- if the developers have no time, the fixes can be merged quickly;
- if they do it themselves, the branches can be ignored;
- if they do a part, the rest can still be merged.

## Constraints
- Nothing is merged into `main` and nothing is deployed. Draft pull requests only.
- One fix per branch; the branches must not depend on each other.
- Follow the repository's conventions (`TEAM_GUIDE_v2.md`): branch and commit names, documents in `docs/` with the header.
- Commits under Antonina's GitHub account.
- No secrets in any file.
