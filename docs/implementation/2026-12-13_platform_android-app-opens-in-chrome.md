---
title: The Android app opens in Chrome when Chrome is installed
date: 2026-12-13
author: Antonina Chibisova
area: platform
type: implementation
status: final
summary_en: The Android shell now asks for Chrome when it is installed and turned on, and otherwise uses the phone's default browser as before. Reason — Samsung Internet 31 did not keep the notification permission on a test phone while Chrome did. Android app version 1.0.2 (code 3). Released and published on the download page on 13 Dec.
related: [android/generate.mjs, android/twa-manifest.json, .github/workflows/android-apk.yml, docs/bugs/2026-12-13_platform_push-in-android-app-and-samsung-internet.md, docs/guides/2026-12-11_platform_android-apk-release-steps.md]
---

# The Android app opens in Chrome when Chrome is installed

**한국어 요약:** Android 앱(APK)은 웹 앱을 브라우저 안에서 보여 주는 껍데기입니다. 지금까지는 휴대폰의 기본 브라우저를 썼는데, 테스트 휴대폰의 Samsung Internet 31이 알림 권한을 저장하지 않았습니다. 이제 Chrome이 설치되어 있으면 Chrome으로 열고, 없으면 이전처럼 기본 브라우저로 엽니다. Android 앱 버전 1.0.2. 12월 13일 서명된 정식 빌드를 만들어 내려받기 페이지에 올렸습니다.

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

## Release, 13 Dec

- The four `ANDROID_*` repository secrets were added by the key holder.
- Actions → Android APK made a release build: package `dev.anotherteam.householdtracker`, version 1.0.2 (code 3), names "My home" and "집기록".
- The certificate fingerprint of the signed file is the one in the published `assetlinks.json`, so the app installs over 1.0.0 and opens without an address bar.
- The build tools now word the fingerprint line differently ("V3.0 Signer: certificate SHA-256 digest"); the workflow reads either wording, falls back to the key, stops when it finds none, and says in its summary whether the fingerprint matches the published file.
- The APK (1,001,518 bytes) was published as `My-home.apk` in the organization's site repository; the download page shows version 1.0.2.

## To do

- [x] Add the four `ANDROID_*` repository secrets.
- [x] Release build from the workflow.
- [x] Publish the APK on the download page.
- [x] On a Samsung phone with Chrome (13 Dec, one phone, reported by Antonina): the app opens in Chrome and reminders arrive. The status-bar icon was a white square; fixed in 1.0.3 (`docs/bugs/2026-12-13_design_notification-icon-white-square.md`).
