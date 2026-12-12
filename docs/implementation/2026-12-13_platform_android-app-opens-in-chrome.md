---
title: The Android app opens in Chrome when Chrome is installed
date: 2026-12-13
author: Antonina Chibisova
area: platform
type: implementation
status: draft
summary_en: The Android shell now asks for Chrome when it is installed and turned on, and otherwise uses the phone's default browser as before. Reason — Samsung Internet 31 did not keep the notification permission on a test phone while Chrome did. Android app version 1.0.2 (code 3). The release build waits for the signing secrets.
related: [android/generate.mjs, android/twa-manifest.json, .github/workflows/android-apk.yml, docs/bugs/2026-12-13_platform_push-in-android-app-and-samsung-internet.md, docs/guides/2026-12-11_platform_android-apk-release-steps.md]
---

# The Android app opens in Chrome when Chrome is installed

**한국어 요약:** Android 앱(APK)은 웹 앱을 브라우저 안에서 보여 주는 껍데기입니다. 지금까지는 휴대폰의 기본 브라우저를 썼는데, 테스트 휴대폰의 Samsung Internet 31이 알림 권한을 저장하지 않았습니다. 이제 Chrome이 설치되어 있으면 Chrome으로 열고, 없으면 이전처럼 기본 브라우저로 엽니다. Android 앱 버전 1.0.2. 정식 빌드는 서명 시크릿 4개가 등록되어야 만들 수 있습니다.

## Why

- The Android app is a Trusted Web Activity: a shell that shows the web app inside a browser on the phone.
- The library picks the phone's default browser. On Samsung phones that is often Samsung Internet.
- On 13 Dec, on one phone, Samsung Internet 31 did not keep the notification permission; Chrome and Opera on the same phone received every reminder (see the bug document).

## What changed

- `android/generate.mjs`, after writing the project, adds two things:
  - in `LauncherActivity.java`, `createTwaLauncher()` returns a launcher for `com.android.chrome` when that package is installed and enabled, and the library's own choice otherwise;
  - in `AndroidManifest.xml`, a `<queries>` entry for `com.android.chrome`, because Android 11 and later hide other apps from an app that does not name them.
- The script stops with an error if the place for the change is not found, so a new version of the generator cannot silently drop it.
- `android/twa-manifest.json`: version 1.0.2, code 3. The build takes the icon from the live site, so it also gets the corrected icon.
- The hook `createTwaLauncher()` exists in the library since 2020 (android-browser-helper; the build uses 2.8.0).

## What a user will notice

- On a phone with Chrome the app opens in Chrome even when another browser is the default.
- Sign-in and data live in the browser. A person who used the app through Samsung Internet sees the Chrome session after the update and opens the same home with the home ID.
- Notification permission is then Chrome's. Notification delegation stays on.

## Checks

- The project was generated locally and the two additions were read in the output files.
- **Not checked here:** compiling (no Android SDK in this environment; the workflow compiles on every push to `android/`), and a real phone.

## To do

- [ ] Add the four `ANDROID_*` repository secrets (step 2 of the release steps guide). Only the key holder can do this.
- [ ] Run Actions → Android APK; the summary must say "release build".
- [ ] Install over the old app on a Samsung phone with Chrome: the app opens without an address bar, in Chrome; turn notifications on; send a test notification.
- [ ] Publish the APK on the download page.
