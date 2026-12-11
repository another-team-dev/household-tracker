---
title: Chrome on Android: Add by photo opens only the gallery
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: bug
status: draft
summary_en: In Chrome on Android the photo button opened only the gallery, so a package could not be photographed on the spot; the button now offers the camera and the gallery separately.
related: [app/js/app.js, docs/implementation/2026-12-11_api-ai_camera-and-gallery-choice.md]
---

# Chrome on Android: "Add by photo" opens only the gallery

**한국어 요약:** Android Chrome에서 "사진으로 추가"를 누르면 갤러리만 열리고 카메라가 열리지 않았다. 이제 버튼을 누르면 "사진 찍기"와 "갤러리에서 선택" 중에서 고른다.

## Symptom
- Usability session 2 (2026-12-09, participant's own Android phone, Chrome): tapping **Add by photo** in the assistant opened the photo gallery only. There was no way to take a picture of a package.
- On the moderator's Android phone with Samsung Internet the same button offered the camera.
- Transcript, 07:40–08:01: "We can use camera, but it's from gallery." / "So for now, it cannot use camera."

## Root cause
- **Confirmed in the code:** the assistant had one file input, `<input type="file" accept="image/*">`, with no `capture` attribute. What opens for such an input is decided by the browser.
- **Suspected (TO VERIFY on a real phone):** recent Chrome on Android hands a plain image input to the Android photo picker, which has no camera entry. Samsung Internet still shows its own chooser with a camera.

## Fix
A second input with `capture="environment"` opens the camera directly. The photo button first asks "Take a photo" or "Choose from gallery". See the implementation note.

## How it was verified
- `tests/e2e.py`: three new checks (the two choices exist; only the camera choice carries `capture`; a photo from the camera input is attached like a gallery photo). 113 of 113 checks pass on this branch.
- **Not verified on a real Android phone with Chrome.** This is the first item of the test checklist.
