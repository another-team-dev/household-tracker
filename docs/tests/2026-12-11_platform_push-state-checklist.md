---
title: Checklist: phone notification state on the reminder screens
date: 2026-12-11
author: Antonina Chibisova
area: platform
type: test
status: draft
summary_en: Device checks for the four real push states (off, on, blocked, unsupported) on the reminder screens; only the local-preview state is covered by automated tests.
related: [docs/implementation/2026-12-11_platform_push-state-on-reminder-screens.md]
---

# Checklist: phone notification state on the reminder screens

**한국어 요약:** 꺼짐, 켜짐, 차단됨, 지원 안 됨 네 가지 상태는 실제 브라우저 권한에 달려 있어서 사람이 기기에서 확인해야 한다.

Automated: `tests/e2e.py` 112/112, local-preview state only. The "off" and "blocked" layouts were looked at in a browser with the state forced by hand; the real permission flow below has not been run.

## Android Chrome (published app, not `?mock`)
- [ ] Fresh browser profile → open an item → Change reminders: the block says notifications are off and shows **Turn on**.
- [ ] Tap **Turn on** → the browser asks for permission → Allow → the block now says notifications are on, with a **Settings** link.
- [ ] Settings shows the "Phone notifications" switch as on (same state in both places).
- [ ] Turn the switch off in Settings → Change reminders shows "off" and **Turn on** again.
- [ ] Deny the permission instead → the block shows the "blocked" explanation and the **Settings** link, no **Turn on**.
- [ ] The Reminders tab shows the same block in each of these states.

## iPhone
- [ ] In Safari (not added to the Home Screen): the block explains that the app must be added to the Home Screen.
- [ ] Opened from the Home Screen: **Turn on** appears and works.

## Texts
- [ ] Korean and Russian: the three new texts read naturally (written by Antonina with Claude, not checked by a native Korean speaker).
