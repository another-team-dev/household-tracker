---
title: Checklist: assistant entry on the new item form
date: 2026-12-11
author: Antonina Chibisova
area: design
type: test
status: draft
summary_en: What to look at for the reworded assistant entry: the card on the new item form, the Home card, three languages, narrow screens.
related: [docs/implementation/2026-12-11_design_assistant-entry-says-photo-and-voice.md]
---

# Checklist: assistant entry on the new item form

**한국어 요약:** 새 물품 화면의 도우미 카드와 홈 카드 문구를 세 언어와 좁은 화면에서 확인한다.

Automated: `tests/e2e.py` 112/112 and `tests/pilot_e2e.py` (including the 320/390/768/1280 px layouts in three languages) pass on this branch.

## By hand
- [ ] New item form: the card with the camera icon is the first thing on the form and its text is fully readable on a small phone (320 px wide).
- [ ] Tapping the card opens the assistant with "Add an item to my inventory." in the text box, as before.
- [ ] Fill in a name first, then tap the card: the name is carried into the chat text, as before.
- [ ] Edit item form: still shows the "Edit with Assistant" button, unchanged.
- [ ] Home: the Assistant card reads "Add things with a photo, your voice or a short text".
- [ ] Korean and Russian: the new texts read naturally (**not checked by a native Korean speaker**).
- [ ] With the assistant switched off (`LIVE_ASSISTANT = false`): the form shows no assistant card at all.

## With people (next usability session)
- [ ] Does a first-time user notice the card before starting to type?
