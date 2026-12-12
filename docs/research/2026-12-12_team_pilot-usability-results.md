---
title: Pilot usability session (30 Nov): results per task
date: 2026-12-12
author: Antonina Chibisova
area: team
type: research
status: draft
summary_en: Per-task results of the pilot usability session of 30 Nov, from the recording (7 of 9 tasks done without help); no SEQ or SUS was collected in the pilot.
event_date: 2026-11-30
related: [docs/research/2026-11-30_team_pilot-usability-test.md, docs/research/2026-12-12_team_usability-session-2-results.md, docs/research/usability-test-script/changes-after-pilot.md]
---

# Pilot usability session (30 Nov): results per task

**한국어 요약:** 11/30 파일럿 세션(참여자 1명, 약 26분)의 과제별 결과를 녹취록에서 정리했습니다. 도우미를 뺀 9개 과제 중 7개는 도움 없이 성공, 1개는 이미 있는 물품을 못 찾아 새로 만들어서 처리, 1개("내일 아침에 다시 알림")는 하지 못했습니다. 파일럿에서는 SEQ와 SUS를 받지 않았습니다. 문제 목록은 `2026-11-30_team_pilot-usability-test.md`에 있습니다.

> **How this was written:** on 2026-12-12 from the transcript of the recording (about 26 minutes, with time stamps). Times include the moderator giving the task and the participant thinking aloud. The participant is `UT-01`. Nothing that identifies the participant is copied here. The list of problems from this session is already in `docs/research/2026-11-30_team_pilot-usability-test.md`; this document adds the per-task record.

## Session
| | |
|---|---|
| Date | 30 Nov 2026, in person |
| Participant | UT-01, first use of the app; used the Korean interface |
| Device | Own phone; the screen was recorded |
| App | The build of 30 Nov with a prepared test home. The assistant was a scripted demo; the real AI and phone notifications were not connected yet |
| Moderator | Antonina |
| Script | The first version; it was revised after this session (`docs/research/usability-test-script/changes-after-pilot.md`) |
| Purpose | To test the script and the set-up, not to measure the app |

## Results per task
| Task | What was asked | Outcome | Time | What happened |
|---|---|---|---|---|
| Open the shared home | Open the flatmate's home with the code | Done, no help | 0:45 | Recognised the field as the home ID and opened it |
| What needs attention | (Not asked separately) | Done, no help | – | Read out the milk (1 day) and the pain reliever (5 days) at once |
| Add an item | Add something just bought (own hand cream) | Done, no help | 1:30 | Filled name, category, quantity and date; chose to skip "More details". The saved item showed about ten thousand days left, which suggests a mistyped year; nobody noticed during the session (`TO VERIFY`) |
| Item with a period after opening | Eye drops opened today, use within four weeks | Done, no help | 1:00 | First searched for existing eye drops, because the task was worded as if they were already there (about 1:50). Once the task was clear: entered 28 days after opening |
| Reminders on an existing item | Water filter: warn a week and a day before | Done, but on a duplicate | 3:00 | Did not find the water filter that was already in the home and added a second one. Wanted the period to start on a future installation day, which was not possible. Then set the reminders |
| Check stock in a shop | Do we have AA batteries? | Done, no help | 0:50 | Found them through the category; then raised the quantity after "buying" more |
| Finish an item | The milk is finished | Done, no help | 0:20 | Marked it used up |
| Put a reminder off | Remind me tomorrow morning (pain reliever) | Not done | 1:50 | Marked the medicine as thrown away instead and planned to add a new one after buying; the reminder was lost. Did not look for "Remind me later" |
| Move to a second device | Use the same home on a laptop | Done, no help | 1:05 | Found "copy home ID" in Settings and would send it to herself |
| Add with the assistant | Add a purchase by photo or voice | Not measurable | 2:30 | Demo only: it added milk that was not asked for; the participant acted out a voice message |

Tasks that could be judged (the assistant left out): 7 of 9 done without help and as intended, 1 done on a duplicate item, 1 not done.

## After the tasks
- Free look around (about 2 minutes): tried to rename the home and could not (a member who joined with the ID cannot rename); added the pain reliever to the shopping list.
- Asked why she had not used the "All items" tile when searching: she read it as a status ("three things are due soon"), not as a way to the full list, and thought search covered only the open category.
- Her idea: reminders should have "snooze" (5 minutes, 15 minutes, 3 days later), not only delete.
- Closing remark: the assistant "is going to be very useful", but nothing in it worked yet.

## Measures
- **No SEQ and no SUS** were collected. The script had them; the recording ends with one question "evaluate this from 1 to 10" answered "three", and it is not clear from the recording what was rated (`TO VERIFY`).
- Because of this, numbers can be compared with session 2 only for task outcome and time.

## What the pilot changed in the script
See `docs/research/usability-test-script/changes-after-pilot.md`. From this record: the eye-drops task has to say plainly that the item is not in the app yet; the "remind me tomorrow" task was understood as "what will you do about the medicine", not as "use the notification".

## Limits
- One participant; a pilot of the method.
- The moderator explained or reworded several tasks while they were running.
- The assistant and push notifications could not be tested in this build.
