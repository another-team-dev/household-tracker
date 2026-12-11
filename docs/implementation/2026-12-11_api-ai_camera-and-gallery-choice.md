---
title: Photo button: camera or gallery
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: implementation
status: draft
summary_en: The assistant's photo button now opens a short choice, Take a photo or Choose from gallery, each backed by its own file input.
related: [app/js/app.js, app/js/i18n.js, app/js/i18n-ru.js, app/sw.js, tests/e2e.py, docs/bugs/2026-12-11_api-ai_chrome-camera-gallery-only.md]
---

# Photo button: camera or gallery

**한국어 요약:** 도우미의 사진 버튼을 누르면 "사진 찍기 / 갤러리에서 선택" 시트가 뜬다. 카메라용 입력(`capture="environment"`)을 따로 두었다.

## What
Tapping the camera button in the assistant (the round button in the composer, or the "Add by photo" row on the empty chat) opens the app's usual bottom sheet with two choices: **Take a photo** and **Choose from gallery**.

## Files touched
- `app/js/app.js`
  - `cameraInput()`: a second hidden input, `#camera-in`, with `accept="image/*" capture="environment"`, created the first time it is needed and kept in `<body>`. `#photo-in` (gallery) and the composer markup are unchanged, so this does not collide with other work on the composer.
  - action `aiPhoto`: shows `choose()` and clicks the chosen input right after the tap, so the browser still treats it as the user's own action.
  - `#camera-in` has its own `change` listener that calls `attachPhoto`, the same function the gallery input uses.
- `app/js/i18n.js`, `app/js/i18n-ru.js`: `takePhoto`, `fromGallery` (English, Korean, Russian).
- `app/sw.js`: cache `v24`.
- `tests/e2e.py`: three checks.

## How it works
- On a phone, `capture="environment"` asks for the back camera. On a computer the attribute is ignored and both choices open the file dialog.
- Everything after the photo is chosen is unchanged: the photo is shrunk, shown above the text box, and sent only when the user presses Send.

## How to test
`python3 scripts/serve-local.py`, then `python3 tests/e2e.py`. By hand: open `/preview/?mock&ai=local`, Assistant, tap the camera button.
