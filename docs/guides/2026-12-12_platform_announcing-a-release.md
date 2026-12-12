---
title: How to announce a release to users
date: 2026-12-12
author: Antonina Chibisova
area: platform
type: guide
status: draft
summary_en: The three places to change so that users are told about a release: version.js, version.json with notes in three languages, and the service worker cache name.
related: [app/js/version.js, app/version.json, app/sw.js, docs/implementation/2026-12-12_platform_update-notice.md]
---

# How to announce a release to users

**한국어 요약:** 사용자에게 업데이트를 알리려면 세 곳을 함께 고칩니다: `app/js/version.js`, `app/version.json`(세 언어의 변경 내용), `app/sw.js`의 캐시 버전. 버전을 올리지 않은 배포는 알림 없이 조용히 적용됩니다.

## When
Only for a release users should hear about (a new feature, a fix they asked for). Small fixes can go out without a new version: they still reach everyone, silently.

## Steps
1. Choose the number, x.y.z: y for new features, z for fixes.
2. `app/js/version.js`: set `APP_VERSION`.
3. `app/version.json`: set `version` and `date`, and add a new entry **at the top** of `log`:
   ```json
   { "version": "1.2.0", "date": "2026-12-20",
     "en": ["Sign in with Google"],
     "ko": ["Google 계정으로 로그인"],
     "ru": ["Вход через Google"] }
   ```
   One short line per change, written for users, not for developers. At most eight lines are shown.
4. `app/sw.js`: raise the cache name (`v30` → `v31`).
5. Run `python3 tests/e2e.py`: it fails when `version.js` and `version.json` disagree or a language is missing.

## What users see
- App open during the release: within ten minutes of coming back to it, "Version 1.2.0 is ready" with the notes and **Update now**.
- App opened after the release: once, "The app was updated to version 1.2.0" with the notes.

## Android app
The Android app shows the same website, so these steps cover it too. A new APK is needed only when the shell itself changes (name, icon, package settings); see `docs/guides/2026-12-11_platform_android-apk-release-steps.md`.
