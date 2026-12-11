---
title: Checklist: camera and gallery in the assistant
date: 2026-12-11
author: Antonina Chibisova
area: api-ai
type: test
status: draft
summary_en: What a person must check on real phones for the camera and gallery choice; none of it has been run on a device yet.
related: [docs/implementation/2026-12-11_api-ai_camera-and-gallery-choice.md]
---

# Checklist: camera and gallery in the assistant

**한국어 요약:** 실제 휴대폰에서 사람이 확인해야 할 항목이다. 아직 기기에서 실행해 본 것은 없다.

Automated: `tests/e2e.py` 113/113 on this branch (desktop Chromium only). Nothing below has been run on a device.

## Android, Chrome
- [ ] Assistant → camera button → the sheet shows "Take a photo" and "Choose from gallery".
- [ ] "Take a photo" opens the camera (not the gallery). After taking the picture it appears above the text box.
- [ ] "Choose from gallery" opens the gallery. The chosen picture appears above the text box.
- [ ] Sending the photo adds the item as before.

## Android, Samsung Internet
- [ ] Same four steps. Both choices still work.

## iPhone (Safari, and the app added to the Home Screen)
- [ ] "Take a photo" opens the camera.
- [ ] "Choose from gallery" opens the photo library.

## Computer
- [ ] Both choices open the file dialog; a chosen image is attached.

## Other
- [ ] Cancel (or tapping outside the sheet) closes it and nothing is attached.
- [ ] Korean and Russian screens show translated labels.
