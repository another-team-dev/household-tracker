---
title: Checklist: message when the assistant is not available
date: 2026-12-28
author: Antonina Chibisova
area: api-ai
type: test
status: draft
summary_en: Human checks for the new "assistant is not available" message and for the assistant after the POSTECH AI maintenance.
related: [docs/bugs/2026-12-28_api-ai_postech-ai-maintenance.md]
---

**한국어 요약:** 새 안내 문구를 휴대폰에서 확인하고, POSTECH AI가 다시 열리면 도우미가 동작하는지 확인한다.

While POSTECH AI is closed:
- [ ] Phone, published app: send a text to the assistant. The new message appears, without a code in brackets.
- [ ] "Send again" is under the message and can be tapped.
- [ ] Send a photo, close the app completely, open it again: the message, the photo, the error and "Send again" are still there.
- [ ] Adding an item by hand works.
- [ ] Korean: the new sentences in `app/js/i18n.js` (`aiDown`, `aiBadRequest`, `errSession` and the lines next to it) read naturally (written with Claude, not checked by a native speaker).

After the maintenance (January 2027):
- [ ] A text and a photo get a normal answer with the old key. If not, a new key is needed in the Supabase secrets.
