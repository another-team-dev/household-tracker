---
title: App guide for the assistant
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: implementation
status: draft
summary_en: New app_guide.js holds the label table and the guide text; systemPrompt() includes it before the user's data; two unit tests cover names and placement.
related: [supabase/functions/assistant/app_guide.js, supabase/functions/assistant/logic.js, tests/assistant_logic.test.mjs, docs/decisions/2026-12-11_api-ai_app-guide-in-system-prompt.md, docs/assistant-setup.md]
---

# App guide for the assistant

**한국어 요약:** `app_guide.js`에 버튼 이름 표(`APP_LABELS`)와 안내문(`appGuide(lang)`)이 있고, `systemPrompt()`가 사용자 데이터 앞에 이를 넣는다. 서버 함수만 바뀌며, 배포 전에는 실제 앱에 영향이 없다.

## What
The assistant can now explain where things are and what they mean:
- phone notifications (where the switch is, the iPhone Home Screen step, what "blocked" means)
- the home ID (where to copy it, how to open the home on another device, who to share it with)
- adding and fixing items; "After opening, use within" versus "Replace every … days"; the date types
- "Used one" / "Used up" / "Threw away"; archive and delete
- reminders of one item, default reminders, "Remind me later"
- shopping list, search, categories, language, date format, sign out

## Files touched
- `supabase/functions/assistant/app_guide.js` (new): `APP_LABELS` (42 names × 3 languages) and `appGuide(lang)`.
- `supabase/functions/assistant/logic.js`: imports `appGuide` and puts it into `systemPrompt()` right before "Existing categories". No other line changed.
- `tests/assistant_logic.test.mjs`: two tests (names match the i18n files; names follow the screen language and the guide is in the prompt).

No app file changes, so no service worker bump.

## How it works
`lang` in the request is the language of the user's screen. The guide is in English (like the rest of the prompt) and quotes the names from that language's column, for example `"설정" → "집과 가족" → "집 ID" → "복사"`. The reply language still follows the user's last message.

## How to test
`node --test tests/assistant_logic.test.mjs` (24 pass). The real model's answers can only be checked after deploying the function or with the local assistant server (`docs/assistant-setup.md`); see the checklist.

## Deploy (not done)
After merging: `supabase functions deploy assistant`, by someone with access to the Supabase project.
