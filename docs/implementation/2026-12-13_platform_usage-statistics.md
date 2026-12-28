---
title: Usage statistics — eight counts of what works and what fails
date: 2026-12-13
author: Antonina Chibisova
area: platform
type: implementation
status: final
summary_en: The app counts errors, assistant outcomes, undo, early edits, voice and photo steps, first use, reminder steps on the device and versions in use. Counts go to a new table app_events through one function. No item names, typed or spoken words, or photos are sent. Settings have a switch to turn it off. The table was created in production on 13 Dec.
related: [app/js/log.js, app/js/app.js, supabase/migrations/20261212183000_app_events.sql, tests/log.test.mjs, tests/e2e.py, docs/implementation/2026-12-13_platform_notification-log.md]
---

# Usage statistics — eight counts of what works and what fails

**한국어 요약:** 앱이 무엇이 잘 되고 무엇이 실패하는지 횟수로 기록합니다(오류, AI 도우미 결과, 실행 취소, 추가 직후 수정, 음성·사진 단계, 첫 사용, 기기에서의 알림 단계, 사용 중인 버전). 물건 이름, 입력하거나 말한 내용, 사진은 보내지 않습니다. 설정 → 사용 통계에서 끌 수 있습니다. 새 테이블 `app_events`는 12월 13일 운영 DB에 만들었습니다. 버전 1.1.2.

## Why

Until now the team learned about problems only when a participant wrote about them.
The notification problem of 12–13 Dec showed this: the server said "sent", the phone showed nothing, and there was no record in between.
These counts show how often something fails, on which browser and in which app version.

## What is counted

| # | Log | `kind` | Values in `detail` |
|---|---|---|---|
| 1 | App errors | `error`, `action_failed`, `action_refused` | `message` (quoted text cut out, 120 characters at most), `screen` or `act` (internal button name) |
| 2 | Assistant outcomes | `assistant` | `input` (text, voice, photo, photo_and_text), `outcome` (changed, asked_back, answered, daily_limit, service_busy, service_slow, service_down, failed), numbers added / updated / archived, `corrected`, `seconds` |
| 3 | Undo | `undo`, `redo` | `after` (the button whose result was undone, or `assistant`) |
| 4 | Edits soon after adding | `early_edit` (within 15 minutes), `edit` | `fields` (names of the changed fields, never their values), `minutes` |
| 5 | Voice and photo steps | `voice`, `photo` | `step` (started, heard, nothing, error, cancelled, unsupported; opened, picked, removed), `why`, `seconds`, `count` |
| 6 | First use | `start`, `tour`, `first_item`, `item_added` | tour `step` of how many and how it ended; how the first item was added and after how many minutes |
| 7 | Reminders on the device | `push`, `push_switch` | `step` (received, shown, shown_plain, failed, opened, unreadable), `about` (item, shopping, alerts), `listed`, `device_time`; result of the switch |
| 8 | Versions in use | `app_open` | `push_on`, rough number of items (none, 1_to_5, 6_to_20, over_20), role |

Every row also has the app version, language, `app` or `tab`, and the browser name with its main version number.
The server adds the time and the user id. The id is needed for the daily cap and so that rows are removed with the account.

## What is never sent

- Item names, categories, notes, quantities, dates.
- Anything typed or said to the assistant, and its answers.
- Photos.
- The text of a reminder.

`app/js/log.js` accepts only numbers, true/false and short strings, and `tidy()` cuts everything in quotes or brackets out of error texts, because a database error can quote the value that caused it.
`tests/log.test.mjs` and `tests/e2e.py` check that an item name does not appear in what is sent.

## How it works

1. `track(kind, detail)` puts an event in a queue in memory.
2. The queue is sent after 6 seconds without new events, at once when it holds 10, and when the app goes to the background.
3. Sending calls the database function `log_app_events(events)`. If it fails, the events wait for the next try. The user never sees an error from this.
4. The function accepts at most 20 rows per call and 500 per user per day, skips rows that do not fit the rules, and removes rows older than 90 days.
5. Nobody can read `app_events` from the app. The team reads it in the Supabase dashboard.
6. Reminder steps are written by the service worker to the device log first (see the notification log doc). The app adds the new ones to the statistics when it is opened.

Settings → **Usage statistics** turns the counting off on that device. Turning it off is itself counted once, so we know how many people do it.
The demo mode (`?mock=1`) sends nothing; the tests read the events from `window.__htEvents`.

## How to read the numbers

Run in the Supabase SQL editor.

```sql
-- how often each thing happened in the last 7 days, and for how many people
select kind, count(*) as times, count(distinct user_id) as people
from app_events where at > now() - interval '7 days' group by kind order by times desc;

-- assistant: outcomes by kind of input
select detail->>'input' as input, detail->>'outcome' as outcome, count(*)
from app_events where kind = 'assistant' group by 1, 2 order by 1, 3 desc;

-- reminders: which step each browser reaches
select browser, shell, detail->>'step' as step, count(*)
from app_events where kind = 'push' group by 1, 2, 3 order by 1, 2, 4 desc;

-- what gets undone most
select detail->>'after' as after, count(*) from app_events where kind = 'undo' group by 1 order by 2 desc;

-- errors by version
select app_version, browser, detail->>'message' as message, count(*)
from app_events where kind in ('error', 'action_failed') group by 1, 2, 3 order by 4 desc limit 50;

-- first use: how far people get in the tour, and how the first item is added
select detail->>'step' as step, detail->>'ended' as ended, count(distinct user_id) from app_events where kind = 'tour' group by 1, 2 order by 1;
select detail->>'via' as via, count(*), round(avg((detail->>'minutes')::numeric), 1) as avg_minutes from app_events where kind = 'first_item' group by 1;

-- versions in use today
select app_version, shell, count(distinct user_id) from app_events where kind = 'app_open' and at > now() - interval '1 day' group by 1, 2;
```

Server-side reminder facts (sent, accepted by the push service) are already in `push_deliveries`; together with `kind = 'push'` rows they show where a reminder is lost.

## Limits

- The numbers are counts, not explanations. Why something was undone still needs an interview or a test.
- People who turn the statistics off, and devices that are offline when the app is closed, are missing.
- Test accounts of the team are counted too. Filter them by time or user id when reading.
- Research participants agreed to the diary study before this existed. The update notice of version 1.1.2 tells every user about it and where to turn it off.

## Checks

- `node --test tests/log.test.mjs` — 6 pass.
- `python3 tests/e2e.py` — 183 pass (7 new for statistics).
- `python3 tests/pilot_e2e.py`, `node tests/push.mjs`, `node --test tests/assistant_logic.test.mjs` — pass.
- On the real database after applying the SQL (13 Dec): table empty, row level security on, signed-in users may call the function, visitors without a session may not, signed-in users cannot read the table, a call without a user stores nothing.
- Not checked: rows arriving from a real phone.

## Status

- [x] Applied `supabase/migrations/20261212183000_app_events.sql` in the Supabase SQL editor on 13 Dec (not `supabase db push`).
- [x] Merged after the notification log (PR #36, PR #38).
- [ ] Look at the first rows from real phones.
