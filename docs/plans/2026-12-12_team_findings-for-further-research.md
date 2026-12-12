---
title: Findings kept for further research (not changed now)
date: 2026-12-12
author: Antonina Chibisova
area: team
type: plan
status: draft
summary_en: Usability findings that rest on one participant or one remark and were deliberately not turned into changes; each needs a check with more users first.
related: [docs/research/usability-findings-tracker.md, docs/research/2026-12-12_team_diary-study-results.md, docs/research/2026-12-12_team_usability-session-2-results.md]
---

# Findings kept for further research (not changed now)

**한국어 요약:** 한 사람의 말이나 한 번의 관찰에만 근거한 발견은 바로 고치지 않고, 더 많은 사용자로 확인한 뒤 결정합니다. 그런 항목과 확인 방법을 적었습니다. 최종 발표의 "앞으로의 개선 방향" 후보입니다.

## Rule (Antonina, 2026-12-12)
A change is not made on the word of one person. A finding seen once is written down here and checked with more users first. Findings that were plainly defects (something did not work) or were seen with several people were fixed on 11 Dec and are in `docs/research/usability-findings-tracker.md`.

## Not changed, to be studied
Checked against the code on `main` (2026-12-12): none of these was changed.

| # | Finding | Seen | Where | What to find out |
|---|---|---|---|---|
| 1 | The (i) help next to a field is not noticed | 1 participant | Session 2, no. 9 | Do others miss it too? Would text under the field, or an example inside it, work better? |
| 2 | "Used one" and "Used up" look the same when the quantity is 1 | 1 participant | Session 2, no. 10 | Is it a wording problem, or should one button be hidden at quantity 1? |
| 3 | "Change reminders" has no Save button; unsure whether it was saved | 1 participant | Session 2, no. 11 | Is a "Saved" message enough, or is a button expected? |
| 4 | Package gives a production date and "good for 24 months" | D-03 (message on 7 Dec; entered the production date and got "expired") and D-05 (diary). The notes of 7 Dec mention the remark twice that day; one of the two may be D-03's | Notes of 7 Dec; diary no. 12 | How common is this on the things people track? Is a "made on + shelf life" entry worth a field? |
| 5 | "After opening" only in days | 2 participants (one named it twice; the other met "48 hours after opening") | Diary no. 10 | Which units do packages use (hours, months, the 12M sign)? |
| 6 | "Date on the package" not understood at first (Russian) | 1 participant | Diary no. 11 | Test the label in all three languages |
| 7 | Date with month and year only | 1 participant | Diary no. 9 | Check what the form does today; how often packages print no day |
| 8 | A notification cannot be marked as read | 1 participant | Diary no. 7 | What do people expect the dot to mean? |
| 9 | Home screen: fixed pair of buttons, add button in the bottom bar, assistant card cannot be removed | 1 participant | Diary no. 19 | Part of a wider look at the home screen |
| 10 | Category icons; clearer blocks on Home | 1 participant | Diary no. 20 | Design question |
| 11 | Custom instructions for how the assistant names items | 1 participant | Diary no. 17 | How often are printed names unclear? |
| 12 | No difference seen between assistant text and adding by hand | 1 participant | Diary no. 15 | What do people think the assistant is for? (Compare session 2, no. 5) |
| 13 | Opening was entered by typing dates; "Opened today" not found | 1 participant | Diary no. 13 | Is the button visible enough on the item screen? |
| 14 | A photo taken inside the app did not send; a gallery photo did | 1 participant | Diary no. 14 | Reproduce on that phone; compare with the AI service limit at that time |
| 15 | Voice input does not work in Firefox-based browsers | 1 participant | Diary no. 18 | Which browsers do users have? Is a hint to type instead enough? |
| 16 | The assistant chose a category the user did not expect (a cream not in cosmetics) | 1 participant | Diary no. 22 | How do people expect categories to be chosen? Is moving to another category found? |
| 17 | The Google button looks active although sign-in is not ready | 1 remark | Notes of 7 Dec, no. 5 | Only a "coming soon" line was added. No longer applies once Google sign-in exists |
| 18 | Home ID instead of an account | 1 participant | Diary no. 16 | Google sign-in is planned; the home ID stays as a second way in |
| 19 | A phone notification did not arrive on one Android phone | 1 participant, and the researcher's own phone on 13 Dec | Told to the researcher | Test notifications on several phones, browsers and the Android app |

## Seen with more than one person, still open
| Finding | Seen | Note |
|---|---|---|
| Daily limit of the assistant; the user learns it only after sending | 2 diary participants | Depends on the AI service budget; at least warn before sending |
| High SUS but low "would keep using" | Final forms: mean 3.0 of 5 | The forms do not say why. Short follow-up interviews with the two who answered 1 and 2 |
| Opening an item, the period after opening and the expiry date feel like separate steps | Session 2 (T4), 1 diary participant | The largest design question; needs its own study |

## How to check
1. Add the single-person findings as things to watch in the next moderated sessions (the script planned five; one was run).
2. Count how many of the next participants meet each one, then decide.
3. Design questions (Home, icons, the opening flow) go to the design lead with this evidence, not as ready-made solutions.

## Also to do (added 13 Dec)
- The 3C review (Consistency, Clarity, Control) was done on 29 Nov, before the redesign of 3 Dec. It has not been repeated on the current screens and should be.
  - **Done on 13 Dec:** `docs/implementation/2026-12-13_design_three-c-review-round-2.md`. Four things fixed (F1–F4); eleven findings (T1–T12 without T5) wait for the team's decision.
