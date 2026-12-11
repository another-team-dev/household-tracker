---
title: Checklist: fixes from the live test
date: 2026-12-11
author: Antonina Chibisova
area: platform
type: test
status: draft
summary_en: Manual checks for the four small fixes, including the one that can only be seen on the live site after a release.
related: [docs/bugs/2026-12-11_inventory_live-test-small-bugs.md]
---

# Checklist: fixes from the live test

**한국어 요약:** 실제 사이트 테스트에서 고친 네 가지 항목의 수동 확인 목록. 4번(배포 직후 파일 섞임)은 실제 사이트에서만 확인할 수 있다.

| # | Step | Expected | Automated | Checked by hand |
|---|---|---|---|---|
| 1 | Item with a printed date in 2 days and "7 days after opening" → Opened today | Message names the printed date, not today + 7 | yes | not yet on the live site |
| 2 | Same item, before opening | Hint "If you open it today…" names the printed date | yes | not yet |
| 3 | Items list right after opening | "opened today" (EN/KO/RU) | EN only | not yet |
| 4 | Only due item → Remind me later → Home | "Nothing right now. 1 reminder put off until later." and a link to Reminders | yes | not yet |
| 5 | New item, package date last year | Amber note with the number of days; Save still works | yes | not yet |
| 6 | Change the date to a future one | Note disappears | yes | not yet |
| 7 | Edit an old item whose date is already past, without touching the date | No note | no | not yet |
| 8 | After the next release: open the app once, reload | All texts present, no internal names such as `pushIsOff` on screen | no (live site only) | not yet |
