---
title: Prompt: move Household Tracker from Apps Script to GitHub and Supabase
date: 2026-12-13
author: Antonina Chibisova
area: platform
type: prompt
status: draft
summary_en: The opening request of 25 Nov that started the new app, as it was written, and the same request restructured by the rules of Trees, Maps, and Theorems that the course uses for prompts.
event_date: 2026-11-25
related: [docs/implementation/2026-11-25_platform_new-app-first-version.md, docs/decisions/2026-11-25_platform_move-to-github-and-supabase.md, docs/audit-v1.3.3.md]
---

# Prompt: move Household Tracker from Apps Script to GitHub and Supabase

**한국어 요약:** 새 앱을 시작한 2026-11-25의 첫 요청입니다. 원문 그대로와, 수업에서 배운 방식(Jean-luc Doumont의 *Trees, Maps, and Theorems*: 결론 먼저, 뜻이 있는 제목, 5 ± 2 묶음, 한 줄 문장, 같은 모양의 항목)으로 다시 짠 판을 함께 둡니다. 12/13에 소급해 정리했습니다.

> Written after the fact, on 13 Dec 2026, from the saved conversation of the Claude Code session and the project's handoff note. Nothing here is recalled from memory alone.

## The request asks for one thing: the same app on a free, real back end
Move Household Tracker from Google Apps Script to GitHub Pages and Supabase, keep it free, and fix bugs on the way.

## The prompt as it was written (25 Nov 2026, English)
> We're moving our Household Tracker app from Google Apps Script to GitHub
> (PWA on GitHub Pages + Supabase back end, must stay free), fixing bugs on the way.
>
> Read the project doc "claude/household-tracker-handoff.md" first. It has
> everything done and decided so far.
>
> The repo is another-team-dev/household-tracker. Attach it with push access.

The handoff note it points to replaced an earlier chat that was deleted. It held the goal, what was done, the plan in five steps, the limits of "free" and the open items.

## Before the prompt: three messages that led to the decision (same day, Russian)
> я говорю про household app как раз. если перенести его из гугл аппс на хитхаб

> я уже думаю о доработке из прототипа нормального приложения. как будто фулл гитхаб версия звучит лучше, как думаешь?

> а возможно чтобы это работало как ты описываешь и при этом продолжало быть бесплатным для разработчиков?

## The same prompt, structured
The content is the prompt above plus the handoff note. Only the structure is new, except the last section: the original did not say what the answer should look like.

### Goal: one app, two parts, no cost
- Move Household Tracker off Google Apps Script.
- Publish the front end as an installable web app on GitHub Pages.
- Keep data, sign-in, AI calls and reminders in Supabase.
- Keep everything free for the developers.
- Fix bugs in the step that touches their code.

### Context: read these before you start
- The handoff note `claude/household-tracker-handoff.md` holds every decision so far.
- The repository is `another-team-dev/household-tracker`.
- The prototype v1.3.3 is in `apps-script/` and stays as the baseline.
- The bug list comes from Antonina; obvious bugs are fixed too.

### Steps: five, and the app works after each
1. Create the database and the accounts.
2. Move items and categories; publish the front end.
3. Move the AI chat to a server function.
4. Send reminders on a schedule, with push.
5. Turn off the Apps Script version.

### Rules: three, all from the handoff note
- Never put a secret key or a database password into the repository or the chat.
- Keep the repository public: free GitHub Pages needs it.
- Keep every account shared by the team, not under one person.

### Answer: start with the state, then the next step
- Start with what is done and what is blocked.
- Name the one step you will take next.
- List what you need from Antonina, at most three items.

## What the structured version changes, and why
| Principle from the book | In the prompt as written | In the structured version |
|---|---|---|
| Message first | The goal is in the first sentence. Kept. | The goal is also the first heading. |
| Headings carry meaning | No headings. | Each heading says what its section establishes. |
| Groups of 5 ± 2 | One sentence carries four requirements in brackets. | Five goals, four context items, five steps, three rules, three answer rules. |
| One sentence, one line | The first sentence runs over two lines. | Every item fits one line. |
| Parallel items | Requirements are mixed into a clause. | Every list uses the same form: imperatives. |
| One name for one thing | "Back end" and "Supabase" both name the server side. | "Supabase" for the service, "front end" for the web app. |
| Say what the answer should look like | Not stated. | Added as the last section (new content, not in the original). |

## Not recorded
- The later requests of 25 Nov (the bug list, the first try of the preview) are in the same session and were not copied here.
- Whether the prototype's data was moved: no script for it is in the repository, and Antonina remembers the database starting empty.
