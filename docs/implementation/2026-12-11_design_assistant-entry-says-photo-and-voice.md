---
title: New item form and Home say that the assistant adds items from a photo or by voice
date: 2026-12-11
author: Antonina Chibisova
area: design
type: implementation
status: draft
summary_en: The assistant entry on the new item form and the Assistant card on Home now name photo and voice, because a participant typed everything by hand while wishing for a scan feature that already exists.
related: [app/js/app.js, app/styles.css, app/js/i18n.js, app/js/i18n-ru.js, app/sw.js, tests/e2e.py]
---

# New item form and Home say that the assistant adds items from a photo or by voice

**한국어 요약:** 새 물품 화면의 "도우미로 추가" 버튼에 "포장이나 영수증을 찍거나 말로 알려 주세요"라는 설명을 붙였고, 홈의 도우미 카드 문구도 사진·음성을 말하도록 바꿨다. 디자인 담당자가 검토할 제안이다.

## Why
Usability session 2 (2026-12-09), while adding an item by hand (transcript 05:23–05:50): "If I scan it and then it will automatically register all the information, I think that would be nice. But for me to type myself … it would be a bit inconvenient." The assistant already does this, but nothing on the form or on Home said so. "Add with Assistant" names the tool, not what it does.

## What
- **New item form:** the grey "Add with Assistant" button becomes a card with a camera icon, the same title, and one line: "Take a photo of the package or a receipt, or just say it. The assistant fills in the details for you." Tapping it does what the button did (`itemToAssistant`: the form is handed to the chat).
- **Edit item form:** unchanged ("Edit with Assistant" button).
- **Home, Assistant card:** "Tell the assistant what you bought or used" → "Add things with a photo, your voice or a short text".

## Files touched
- `app/js/app.js`: `vEdit()`, the assistant entry for a new item (`.assist-entry`).
- `app/styles.css`: `.assist-entry`.
- `app/js/i18n.js`, `app/js/i18n-ru.js`: new `addWithAssistantSub`; `assistCard` reworded (EN, KO, RU).
- `app/sw.js`: cache `v25`. `tests/e2e.py`: two checks.

## Notes for the design lead
This is wording and one card, made as a proposal. Alternatives that were not built: two separate shortcuts (Photo, Voice) on the form that open the camera or start recording directly; a second button next to "Add item by hand" on Home. Both change the layout more and are the design lead's call.

## How to test
`python3 tests/e2e.py`, `python3 tests/pilot_e2e.py` (layouts at 320–1280 px in three languages). By hand: `/preview/?mock&ai=local` → Home → "Add item by hand".
