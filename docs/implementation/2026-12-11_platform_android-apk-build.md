---
title: Android APK built in GitHub Actions
date: 2026-12-11
author: Antonina Chibisova
area: platform
type: implementation
status: draft
summary_en: The APK (a Trusted Web Activity shell around the live web app) is built by a GitHub Actions workflow from android/twa-manifest.json; a test build works today, a release build needs the team's signing key as repository secrets.
related: [.github/workflows/android-apk.yml, android/twa-manifest.json, android/generate.mjs, docs/plans/2026-12-11_platform_android-apk.md, docs/guides/2026-12-11_platform_android-apk-release-steps.md]
---

# Android APK built in GitHub Actions

**한국어 요약:** Android APK(웹앱을 감싸는 얇은 껍데기, Trusted Web Activity)를 GitHub Actions에서 빌드한다. 설정은 `android/twa-manifest.json` 한 파일에 있다. 서명 키 없이도 테스트용 APK가 지금 만들어지며, 정식 빌드는 팀 서명 키를 저장소 시크릿으로 넣으면 된다. 키는 저장소에 들어가지 않는다.

## Why this way
The plan (`docs/plans/2026-12-11_platform_android-apk.md`) used the PWABuilder website. That needs a person at a computer for every build. The same shell can be built by GitHub's own machines, which already have the Android tools, so anyone on the team can get an APK by pressing a button, and the settings are in the repository where they can be reviewed.

## What was added
| File | What it is |
|---|---|
| `android/twa-manifest.json` | The settings of the shell: package id, names, colours, start address, icons, version, notifications on. |
| `android/generate.mjs` | Writes the Android project from that file with Google's Bubblewrap library (`@bubblewrap/core` 1.28.1). The project itself is not stored in the repository. |
| `.github/workflows/android-apk.yml` | Builds, signs and checks the APK, and offers it as a download ("artifact") on the run's page. |

Nothing in `app/` or `supabase/` changed. The APK contains no copy of the web app: it opens the live site, so the usual release updates it.

## Settings chosen (to be confirmed by the team)
| Setting | Value | Can it change later? |
|---|---|---|
| Package id | `dev.anotherteam.householdtracker` | Only until the first release build is handed out; after that a new id is a different app. |
| Name in Android settings | My home; 집기록 when the phone's language is Korean (`android/names.json`) | Yes |
| Name under the icon | My home; 집기록 when the phone's language is Korean | Yes |
| Opens | `https://another-team-dev.github.io/household-tracker/app/` | Yes |
| Oldest Android | 7.0 (API 24), the lowest the library supports | Yes |
| Notifications handed to the app | on | Yes |
| Version | 1.0.1 (code 2); 1.0.0 (code 1) was the PWABuilder build of 12 Dec | Raise the code by one for every release build |

## Two kinds of build
- **Test build** (no key set up): the workflow makes a key for that one run and throws it away. The APK installs and opens the app, but with the browser's address bar, and a later build cannot be installed over it.
- **Release build** (four `ANDROID_*` repository secrets set): signed with the team's key. The run also produces `assetlinks.json` with the key's fingerprint; once that file is published on the organization's site, the app opens without the address bar.

Steps for the release build: `docs/guides/2026-12-11_platform_android-apk-release-steps.md`.

## How it was verified (state of 11 Dec; see the update below for 12 Dec)
- The workflow ran three times on the branch `feat/android-apk` (2026-12-11) and finished successfully each time: project written, Gradle build successful, APK signed.
- The finished file reports: package `dev.anotherteam.householdtracker`, version 1.0.0 (1), oldest Android 7.0 (API 24), target Android 16 (API 36), label "Household Tracker", launcher label "집기록". The workflow fails if the package id differs from the settings file.
- Writing the project was also run locally (40 files).
- **Not verified:** the APK has not been installed on any phone. The release path (with secrets) has not run, because no key exists yet. Notifications inside the shell are untested.

## Risks and open points
- Whoever can push to the repository can change the workflow, and so could misuse the key stored in the secrets. This is the same trust the team already has in its members.
- The APK download on a run's page needs a GitHub login and is kept for 30 days.
- The icon is the 512 px web icon used for both the normal and the "maskable" shape; on some launchers the edges may be cropped. To check on a phone.

## Update, 2026-12-12
- Decided by Antonina: package id `dev.anotherteam.householdtracker` stays; the app is called "My home", and "집기록" on phones set to Korean.
- `android/names.json` holds the names for other system languages; `generate.mjs` writes them as `values-<language>/strings.xml`, which Android picks by the phone's language. The workflow fails if the finished APK has no Korean name.
- The signing key now exists and the proof of ownership is published (see the release steps). The repository secrets are still to be added by a person; the key was not entered anywhere by Claude.
