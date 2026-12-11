---
title: Several photos in one assistant message
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: implementation
status: draft
summary_en: The composer keeps a list of waiting photos with a remove button each, the gallery picker allows multiple selection, and the function passes every photo to the model.
related: [app/js/app.js, app/styles.css, app/js/i18n.js, app/js/i18n-ru.js, app/sw.js, supabase/functions/assistant/logic.js, tests/e2e.py, tests/assistant_logic.test.mjs, docs/decisions/2026-12-11_api-ai_several-photos-in-one-message.md, docs/api/assistant.md]
---

# Several photos in one assistant message

**한국어 요약:** 입력창 위에 사진을 여러 장(최대 4장) 모아 두었다가 한 번에 보낸다. 사진마다 빼기 버튼이 있고, 갤러리에서 여러 장을 한꺼번에 고를 수 있다. 서버 함수는 모든 사진을 모델에 전달한다.

## App
- `S.pendingPhoto` (one photo or nothing) became `S.pendingPhotos` (a list).
- `attachPhoto(...files)`: adds photos to the list, up to `MAX_PHOTOS = 4`; if more were chosen, a message says the rest were not attached.
- `aiComposer()`: one thumbnail per photo, each with its own remove button (`dropPhoto` with the photo's position), and "N photos attached".
- `sendChat()`: sends `images` (all photos) and `image` (the first). The chat bubble shows every photo that was sent.
- The gallery input gets `multiple` at the moment the picker opens (a `click` listener in the capture phase), so the composer markup itself did not have to change.
- `app/styles.css`: `.thumb`, `.thumb-x`, `.chat-photos`. `app/js/i18n*.js`: `photosAttached`, `photoN`, `removePhotoN`, `photoLimit`, `photosUser` (EN, KO, RU). `app/sw.js`: cache `v25`.

## Function
- `readRequest()`: `images` (1–4 data URLs, each checked like `image` was; total size limit), falling back to `image`. The cleaned request has `images` only.
- `buildMessages()`: one `image_url` part per photo; the default request text speaks of "these photos" when there are several.
- `systemPrompt()`: "Rules for several photos in one message".

## Tests
- `tests/assistant_logic.test.mjs`: 2 new (24 pass).
- `tests/e2e.py`: 5 new (115 pass): multiple selection, two photos waiting, the limit of four, removing one, three photos sent in one message and shown in the bubble.

## Deploy (not done)
Function first (`supabase functions deploy assistant`), then the app. See the decision for what happens in the other order.
