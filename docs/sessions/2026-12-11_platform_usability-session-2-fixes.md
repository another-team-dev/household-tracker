---
title: Session: eight draft branches after usability session 2
date: 2026-12-11
author: Antonina Chibisova
area: platform
type: session
status: draft
summary_en: A Claude Code session with Antonina produced eight independent draft pull requests (#11 to #18) for the fixes from usability session 2; nothing was merged or deployed, and device checks are still open.
related: [docs/prompts/2026-12-11_platform_usability-session-2-fixes.md, docs/plans/2026-12-11_platform_usability-session-2-fixes.md]
---

# Session: eight draft branches after usability session 2

**한국어 요약:** Antonina와 Claude Code 세션에서 사용성 테스트 2회차 수정 사항을 서로 독립된 draft PR 8개(#11~#18)로 만들었다. 병합과 배포는 하지 않았고, 실제 기기 확인은 남아 있다.

## Objective
Prepare the fixes from usability session 2 so that the team can take all, some, or none of them.

## Prompts, in order
1. A list of wishes after the session (voice note), with the question how hard each one is → an estimate per item.
2. "Can we start now but be able not to deploy?" → the plan with one branch per fix and draft pull requests.
3. "Do it as you suggest", plus: buttons on the notification ("again in 5 minutes").
4. Follow the repository's conventions and commit under Antonina's account.
5. Question during the work: what does the assistant know now, and can it get access to the repository? → answered in the chat; pull request #15 is the practical form of that.

## What was produced
| PR | Branch | What |
|---|---|---|
| #11 | `fix/camera-chrome` | Photo button asks: camera or gallery |
| #12 | `fix/voice-longer` | Voice input listens through pauses; recording bar and Stop button |
| #13 | `feat/push-shortcut` | Phone notification state and "Turn on" on the reminder screens |
| #14 | `feat/ai-add-entry` | New item form and Home say the assistant adds items by photo or voice |
| #15 | `feat/ai-app-guide` | The assistant can answer questions about the app (server function) |
| #16 | `feat/multi-photo` | Up to four photos in one assistant message (app + server function) |
| #17 | `feat/notification-actions` | "In 5 minutes" / "Tomorrow 09:00" buttons on notifications (app + server function) |
| #18 | `docs/android-apk-plan` | Plan for an Android APK (no code) |

Each branch has its own documents in `docs/bugs`, `docs/decisions`, `docs/implementation` and `docs/tests`.

## Checks that were run
- On every branch: `python3 tests/e2e.py` and `python3 tests/pilot_e2e.py`; where the server logic changed, `node --test tests/assistant_logic.test.mjs` and `node tests/push.mjs`.
- All eight branches merged together locally (not pushed): no conflicts; 130 browser checks, 26 unit tests, the push test and the pilot suite pass.
- **Not run:** `deno check` (Deno is not installed in the session), anything on a real phone, real speech, the real AI model, real push delivery.

## Problems and how they were handled
- **Two branches changed the same line of the composer template** (voice bar, camera input) and a third the line next to it (photo strip). The camera input is now created on demand outside the template, and the recording bar is added by `showListening()`; after that every pair of branches merges.
- **Two branches appended tests at the end of the same file.** One set was moved next to the tests it belongs with.
- **A new browser check broke an older one** that expected to still be on another item's screen. The new checks were moved after it.
- **The Android build tools cannot be downloaded in the session**, so the APK is a plan, not a file.

## Open questions
- Does the POSTECH model accept several images in one message? (#16)
- Is 4 seconds of silence the right wait for voice input? Does Android play a sound at every restart? (#12)
- Do notification buttons show on the testers' phones, and does the push come back after five minutes? (#17)
- Wording on the form and on Home: the design lead's decision. (#14)
- Korean texts in all branches were not checked by a native speaker.
- The documents of these branches are written in English with a short Korean summary, because the author does not write Korean; the team guide asks for Korean bodies. The team can decide whether that is acceptable.

## What happened after this note (added 13 Dec)
Later on 11 Dec Antonina merged pull requests #11 to #23 and #25, and the functions `assistant` and `send-reminders` were deployed the same evening, so the fixes went live that day. The device checklists in `docs/tests/` are still not done.

## Next steps
1. The developers say which pull requests they want.
2. For those: go through the checklist in `docs/tests/` on real phones, then mark the pull request ready and merge.
3. For #15, #16, #17: deploy the Supabase function named in the pull request (for #16, the function before the app).
