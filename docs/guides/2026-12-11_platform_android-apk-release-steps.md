---
title: Steps to a release APK
date: 2026-12-11
author: Antonina Chibisova
area: platform
type: guide
status: draft
summary_en: What a person has to do once so that the workflow produces a release APK that opens without the address bar: make the signing key, add four repository secrets, publish assetlinks.json.
related: [.github/workflows/android-apk.yml, docs/implementation/2026-12-11_platform_android-apk-build.md]
---

# Steps to a release APK

**한국어 요약:** 정식 APK를 만들기 위해 사람이 한 번 해야 하는 일: (1) 서명 키 만들기, (2) 저장소 시크릿 4개 추가, (3) 워크플로 실행, (4) `assetlinks.json` 을 조직 Pages 저장소에 올리기, (5) 휴대폰에서 확인. 키 파일과 비밀번호는 저장소나 채팅에 올리지 않는다.

## State on 2026-12-12 (evening)
| Step | State |
|---|---|
| 1. Signing key | **Done.** Made on pwabuilder.com on 12 Dec (alias `household-tracker`). The zip with the key file and its passwords is kept by Antonina, outside the repository. |
| 2. Repository secrets | **Not done.** Until then the workflow makes test builds only. |
| 3. Release build from the workflow | Waits for step 2. The first release APK ("My home", version 1.0.0) came from PWABuilder with the same key and package id, so a later workflow build (1.0.1 or higher) installs over it. |
| 4. Proof of ownership | **Done.** `https://another-team-dev.github.io/.well-known/assetlinks.json` is published from the repository `another-team-dev/another-team-dev.github.io` with the key's public fingerprint. |
| 5. Check on a phone | Not done yet. |

The name: "My home" on every phone, "집기록" when the phone's system language is Korean (`android/names.json`). The PWABuilder build has the one name "My home"; the Korean name needs a workflow build.

A test APK needs none of this: open **Actions → Android APK**, choose the latest run, and download `household-tracker-apk` at the bottom of the page.

## State on 2026-12-13
| Step | State |
|---|---|
| 2. Repository secrets | **Done** on 13 Dec by the key holder. |
| 3. Release build from the workflow | **Done.** Version 1.0.2 (code 3), signed with the team key; fingerprint matches the published `assetlinks.json`. |
| Download page | `My-home.apk` is 1.0.3 since 13 Dec (1.0.2 earlier the same day). 1.0.3 adds the one-colour notification icon. |
| 5. Check on a phone | 1.0.2: installed on one Samsung phone on 13 Dec, opens in Chrome, reminders arrive. 1.0.3: not checked yet. |

From 1.0.2 the app opens in Chrome when Chrome is installed: `docs/implementation/2026-12-13_platform_android-app-opens-in-chrome.md`.

## 1. Make the signing key (once, 5 min)
On a computer with Java (it comes with Android Studio):

```
keytool -genkeypair -v -keystore household-tracker.keystore -storetype PKCS12 -alias household-tracker -keyalg RSA -keysize 2048 -validity 10000
```

It asks for a password and a name. **Keep the file and the password in the team's private place** (for example a password manager two people can open). Never commit it and never paste it into a chat. Without this key no update of the same app can be made; with it, anyone can sign an app that passes as ours.

No Java? pwabuilder.com → enter the app's address → Package for stores → Android → signing key "New" gives a zip with `signing.keystore` and `signing-key-info.txt` (alias and passwords). Use those in step 2.

## 2. Add four repository secrets (5 min)
GitHub → the repository → Settings → Secrets and variables → Actions → New repository secret.

| Name | Value |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | The key file as text. macOS: `base64 -i household-tracker.keystore \| pbcopy`. Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("household-tracker.keystore")) \| Set-Clipboard`. Linux: `base64 -w0 household-tracker.keystore`. |
| `ANDROID_KEYSTORE_PASSWORD` | The password of the file |
| `ANDROID_KEY_ALIAS` | `household-tracker` (or the alias from `signing-key-info.txt`) |
| `ANDROID_KEY_PASSWORD` | The same password (PWABuilder may give a second one; use that) |

## 3. Run the build (3 min)
Actions → Android APK → **Run workflow** (after the workflow is on `main`), or **Re-run all jobs** on the latest run. The run's summary must say "release build" and show the fingerprint. Download the artifact: it holds the APK and `assetlinks.json`.

## 4. Publish the proof of ownership (5 min)
1. Create a public repository named exactly `another-team-dev.github.io` in the organization.
2. Add an empty file `.nojekyll` and the file `.well-known/assetlinks.json` from the artifact.
3. Settings → Pages → deploy from the `main` branch.
4. Open `https://another-team-dev.github.io/.well-known/assetlinks.json`: it must show the JSON, not a 404.

## 5. Check on a phone
- [ ] The APK installs (Android asks once to allow installing from this source).
- [ ] The app opens **without** an address bar. If the bar shows: the file from step 4 is missing or has another key's fingerprint; clearing Chrome's data for the site and reopening can also be needed after the file is first published.
- [ ] Open with a home ID, turn phone notifications on, receive one.
- [ ] Take a photo and use voice in the assistant.

## Later builds
Raise `appVersionCode` by one (and `appVersion` if you like) in `android/twa-manifest.json`; pushing that change starts a build.
