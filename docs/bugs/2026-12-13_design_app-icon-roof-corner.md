---
title: App icon — the roof was cut at the left corner
date: 2026-12-13
author: Antonina Chibisova
area: design
type: bug
status: final
summary_en: The PNG icons were rendered with a tool that drew the closing corner of the house outline wrongly, so the roof looked shifted at the upper left. The PNG files were rendered again from icon.svg in a browser; the vector source was correct and is unchanged.
related: [app/icons/icon.svg, app/icons/icon-512.png, app/icons/icon-192.png, android/twa-manifest.json]
---

# App icon — the roof was cut at the left corner

**한국어 요약:** 앱 아이콘의 집 지붕이 왼쪽 위 모서리에서 어긋나 보였습니다. 원본 `icon.svg`는 정상이고, PNG로 변환할 때 선이 닫히는 모서리가 잘못 그려진 것이 원인입니다. 브라우저로 PNG 두 개(512, 192)를 다시 만들었습니다. Android 앱(APK)의 아이콘은 APK를 다시 빌드해야 바뀝니다.

- **Symptom.** On the phone's app screen the house outline had a notch where the roof meets the left wall (seen 13 Dec on the installed Android app).
- **Cause (confirmed by looking at the files).** `icon.svg` draws one closed outline with round joins. In `icon-512.png` and `icon-192.png` the point where the outline closes was drawn without the join.
- **Fix.** Both PNG files rendered again from `icon.svg` with Chromium (Playwright). Service worker cache raised to v37 so installed web apps fetch the new files.
- **Checked.** The new 512 px file was looked at: the corner is round like the other three.
- **Not fixed by this.** The launcher icon of the Android app is packed inside the APK. It changes only when the APK is built again from the new `icon-512.png`.
