---
title: The notification icon in the status bar was a white square
date: 2026-12-13
author: Antonina Chibisova
area: design
type: bug
status: final
summary_en: Android draws the small notification icon from the shape of a picture only. The app gave it the full square app icon, so the status bar showed a white square. A one-colour house on a transparent background is now given as the notification badge and as the monochrome icon; the Android app needs one more build to use it.
related: [app/icons/badge.svg, app/icons/badge-96.png, app/icons/monochrome-512.png, app/sw.js, app/js/app.js, app/manifest.webmanifest, app/manifest.ko.webmanifest, android/twa-manifest.json]
---

# The notification icon in the status bar was a white square

**한국어 요약:** Android 상태 표시줄의 작은 알림 아이콘은 그림의 모양(투명도)만 사용합니다. 앱이 네모난 전체 아이콘을 넘겨서 흰 사각형으로 보였습니다. 투명 배경의 단색 집 모양을 알림 배지와 monochrome 아이콘으로 추가했습니다. Android 앱(APK)에서는 한 번 더 빌드해야 적용됩니다.

- **Symptom.** With the Android app 1.0.2, a reminder shows a plain white square in the status bar. On a white screen it cannot be seen at all. Reported 13 Dec from one phone.
- **Cause.** Android uses only the transparency of the small icon and paints it in one colour. The icon had no transparent part (a white house on a blue square), so the whole square was painted.
  - In a browser the small icon comes from the notification's `badge`. The app set none.
  - In the Android app the notifications are handed to the app (notification delegation), and the app uses the icon packed into the APK. The build had no one-colour icon and used the square app icon.
- **Fix.**
  - `app/icons/badge.svg`: the same house outline, white on transparent, drawn larger. Rendered to `badge-96.png` and `monochrome-512.png`.
  - `app/sw.js` and the test notification in `app/js/app.js` pass `badge`.
  - Both web manifests list the `monochrome` icon.
  - `android/twa-manifest.json` has `monochromeIconUrl` and version 1.0.3 (code 4), added in a second pull request after the icon was live, because the build fetches it from the site. The project generated locally has `ic_notification_icon.png` with a transparent background.
- **Checked.** The picture was looked at on a dark background. `tests/push.mjs` and `tests/e2e.py` (185) pass.
- **Not checked.** A real phone: the status bar in Chrome, and in the Android app after the 1.0.3 build.
- **Released.** Android app 1.0.3 (code 4) was built by the workflow on `main`, signed with the team key (fingerprint as in the published `assetlinks.json`) and published as `My-home.apk` on the download page on 13 Dec. In the published file the five notification icon sizes (24 to 96 px) are the house on a transparent background; the largest was looked at.
- **Still to check on a phone:** the icon in the status bar after installing 1.0.3.
