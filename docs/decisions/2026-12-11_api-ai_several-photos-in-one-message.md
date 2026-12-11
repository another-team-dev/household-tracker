---
title: Several photos in one message: up to four, sent together
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: decision
status: draft
summary_en: Up to four photos can be attached to one assistant message; the request carries them in a new images field and repeats the first one in image so the app and the function can be deployed in either order.
related: [app/js/app.js, supabase/functions/assistant/logic.js, docs/api/assistant.md]
---

# Several photos in one message: up to four, sent together

**한국어 요약:** 도우미 메시지 하나에 사진을 4장까지 붙일 수 있다. 요청에 `images` 배열을 새로 넣고, 첫 사진은 `image` 에도 넣어서 앱과 서버 함수를 어느 순서로 배포해도 동작한다.

## Context
One message could carry one photo. A package often needs two (the name on the front, the date on the back), and after shopping there are several products. Choosing a second photo replaced the first one.

## Options
1. **Several photos in one request, read together by the model.** Chosen.
2. Send the photos one after another as separate messages. No server change, but the model cannot connect the front and the back of the same package, each photo uses one request of the daily budget (12 per user), and the user gets several answers.
3. Join the photos into one picture in the browser. No server change, but each photo gets smaller and small printed dates become unreadable.

## Decision
- Up to **4** photos per message (`MAX_PHOTOS` in the app, `MAX_IMAGES` in the function). More are refused with a message.
- New request field `images` (list of data URLs). `image` stays and holds the first photo.
  - New app + old function: the function reads `image` only, so it answers about the first photo. Nothing breaks, but the other photos are ignored, so **deploy the function first**.
  - Old app + new function: `images` is absent, `image` is used. Works as before.
- The size limit (about 8 MB of text) now counts all photos of a message together. Four photos from the app are about 2 MB.
- The prompt gets rules for the same item on two photos: save it once, combine what the photos say.
- One message with four photos counts as one request in the daily budget.

## Consequences
- **TO VERIFY with the real model (POSTECH GenAI):** that it accepts several `image_url` parts in one message, how long four photos take (the function waits 45 s), and how well it joins front and back.
- More photos per request cost more on the AI side for the same daily request count.
- The saved chat keeps no photos, as before; after reopening, a message with photos shows the "Photo" tag.
