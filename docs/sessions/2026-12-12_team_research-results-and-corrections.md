---
title: Session: research results and corrections (12 Dec, evening)
date: 2026-12-12
author: Antonina Chibisova
area: team
type: session
status: draft
summary_en: What was read, written, checked and left open while putting the diary-study and usability-session results into the repository on 12 Dec.
related: [docs/prompts/2026-12-12_team_research-results-and-corrections.md, docs/research/2026-12-12_team_diary-study-results.md, docs/research/2026-12-12_team_usability-session-2-results.md, docs/plans/2026-12-12_team_findings-for-further-research.md]
---

# Session: research results and corrections (12 Dec, evening)

**한국어 요약:** 12/12 저녁 Antonina와 Claude의 세션 기록입니다. 일지형 테스트 중간 결과, 2회차 사용성 테스트의 과제별 결과, 추가 조사 목록을 새로 쓰고, 기존 문서 여섯 개의 날짜와 "확인 필요" 항목을 고쳤습니다. 앱과 서버 코드는 바꾸지 않았습니다.

## Read
- `main` at `3dbe4a1` (after PR #26): `CLAUDE.md`, the review checklist, the findings tracker, the diary-study plan, the usability-test-script folder.
- The three Google Forms of the diary study (8 start, 36 daily, 7 final answers at 22:30 KST; 39 daily and 8 final at 23:45 KST, after the last participant's forms arrived).
- The transcript of usability session 2 (9 Dec) and the end of the pilot transcript (30 Nov).
- `app/js/app.js`, to check whether session-2 findings 9, 10, 11 and the "24 months" note had been changed. They had not.

## Written
| File | What |
|---|---|
| `docs/research/2026-12-12_team_diary-study-results.md` | Interim results of the diary study |
| `docs/research/2026-12-12_team_usability-session-2-results.md` | Per-task outcome, time, SEQ; SUS answers and score |
| `docs/research/2026-12-12_team_pilot-usability-results.md` | Per-task record of the pilot session (added later the same evening) |
| `docs/plans/2026-12-12_team_findings-for-further-research.md` | Findings not changed because they rest on one person |
| `docs/prompts/…`, this file, the daily log | Record of the task |

## Corrected in existing documents
- Diary study: start 7 Dec, not 8 (plan document, timeline).
- Final presentation: 14 Dec confirmed (timeline).
- Checklist: four items ticked with the answer and where it is written.
- Tracker: four "unverified" rows now say "kept for further research", with the reason.
- Usability-test-script overview and measures: point to the new results.

## Checked
- Arithmetic (SUS scores, SEQ averages, counts of forms) computed by script, not by hand.
- Task times in session 2 taken from the transcript time stamps.
- No nickname, home ID, e-mail or link in the new files (searched).
- `python3 scripts/count_docs.py` run; result in the pull request.

## Not checked, open
- D-07's daily ratings do not agree with the "easily" answers; recorded as given.
- The daily tasks of the diary study are not copied into the repository.
- Interview numbering P-01 … P-06 and the material of the other October interviews (checklist item for Antonina): not done in this session.
- A participant's report that a photo taken inside the app would not send: the code path after choosing a photo is the same for camera and gallery; the cause was not found and not reproduced.
