---
title: Four small faults found in the live test
date: 2026-12-11
author: Antonina Chibisova
area: inventory
type: bug
status: draft
summary_en: Wrong date in the message after Opened today, Home saying nothing is due while reminders are only put off, past package dates accepted silently, and mixed old and new files for up to 10 minutes after a release.
related: [app/js/app.js, app/sw.js, tests/e2e.py, docs/tests/2026-12-11_platform_live-test-fixes-checklist.md]
---

# Four small faults found in the live test

**한국어 요약:** 12월 11일 실제 사이트 테스트에서 찾은 작은 오류 네 가지를 고쳤다. (1) "오늘 개봉" 후 메시지가 실제 기한이 아닌 날짜를 보여 줌, (2) 알림을 미룬 것뿐인데 홈에 "7일 안에 기한 없음"으로 표시, (3) 이미 지난 날짜를 경고 없이 저장, (4) 배포 후 최대 10분간 옛 파일과 새 파일이 섞임.

All four were found on 2026-12-11 while testing the live site in desktop Chrome after merging PRs #11–#21. None was caused by those PRs; they were already in the app.

## 1. The message after "Opened today" names the wrong date
- **Symptom:** an item with a printed date of 13 Dec and "use within 7 days after opening". Tapping "Opened today" showed "Marked as opened. Use by 18 Dec". The item screen itself correctly showed 13 Dec.
- **Cause (confirmed in the code):** the toast, and the hint "If you open it today…", computed opening day + N days and ignored the printed date. The reminder logic already takes the earlier of the two.
- **Fix:** one helper, `useByIfOpened()`, returns the earlier date; the two toasts and the hint use it.

## 2. Home says "Nothing is due in the next 7 days" while a due item is only put off
- **Symptom:** after "Remind me later" on the only due item, Home showed the all-clear text although the item still expires in 2 days.
- **Cause (confirmed):** Home listed pending reminders only, and used the same empty text for "nothing due" and "everything put off".
- **Fix:** when nothing is pending but some due reminders are put off, Home says "Nothing right now. N reminder(s) put off until later." and the "See all" link leads to Reminders.

## 3. A package date in the past is saved without a word
- **Symptom:** typing a year wrong (2025 for 2026) saved the item; it then appeared as expired.
- **Cause:** the form checks only that the date is a real date. Past dates must stay allowed (people do add things that are already past their date).
- **Fix:** an amber note under the field, "This date has already passed (N days ago). Check the year." It does not block Save, and is not shown when editing an item whose saved date is unchanged.

## 4. Old and new files mixed for up to 10 minutes after a release
- **Symptom:** right after the Pages build, the app loaded the new `app.js` with the old `i18n.js`; new buttons showed their internal names instead of text.
- **Cause (confirmed by the response headers):** GitHub Pages lets the browser keep each file for 10 minutes (`max-age=600`). The service worker's own requests were answered from that browser store, so one release could be picked up file by file.
- **Fix:** the service worker asks the server every time (`cache: 'no-cache'` on fetch, `cache: 'reload'` when it installs). Unchanged files still cost almost nothing (the server answers "not modified").

Also changed: an item opened today now says "opened today" instead of "opened 0 days ago".

## How it was verified
- `tests/e2e.py`: 153 of 153 pass (7 new checks for faults 1–3 and the wording), no console errors. `tests/pilot_e2e.py`, `tests/assistant_logic.test.mjs` (29), `tests/push.mjs`: pass.
- Fault 4 cannot be reproduced on the local server (it does not send `max-age`). It is checked on the live site after release; see the checklist.
