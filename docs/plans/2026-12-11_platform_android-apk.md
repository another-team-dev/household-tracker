---
title: Plan: an Android APK of the app
date: 2026-12-11
author: Antonina Chibisova
area: platform
type: plan
status: draft
summary_en: How to wrap the existing web app into an installable Android APK with PWABuilder, what the team must set up (an organization Pages repository for assetlinks.json, a signing key kept out of the repository), and what it does and does not give us.
related: [app/manifest.webmanifest, app/sw.js, docs/web-push.md]
---

# Plan: an Android APK of the app

**한국어 요약:** 지금의 웹앱(PWA)을 PWABuilder로 감싸 Android APK를 만드는 계획이다. 주소창 없이 열리려면 조직 Pages 저장소(`another-team-dev.github.io`)에 `assetlinks.json` 을 올려야 하고, 서명 키는 저장소에 넣지 않는다. 아직 만들지 않았다.

Status (updated 2026-12-11, evening): **build automated, release not made.** The APK is now built in GitHub Actions instead of on the PWABuilder site (step 2 below); see `docs/implementation/2026-12-11_platform_android-apk-build.md` and `docs/guides/2026-12-11_platform_android-apk-release-steps.md`. The steps about the key, `assetlinks.json` and the phone checks still apply.

Earlier status: not started. Nothing in the app changes for this plan. The APK could not be built in the Claude Code session that wrote this, because that session cannot download the Android build tools.

## Problem
Participants open the app as a web page from a link. In usability session 2 (2026-12-09) the camera and notifications behaved differently in Chrome and in Samsung Internet on Android, so "which browser did you open it in" became part of every test. Antonina asked whether an APK can be made: one file to send to testers, and an icon like any other app.

## What we already have without an APK
The app has a manifest, icons and a service worker, so Chrome and Samsung Internet on Android should offer **Install app / Add to Home screen** for it today (**TO VERIFY on a phone**). That gives an icon, a full-screen window and notifications. For the usability tests this may be enough; check it first.

## What an APK adds, and what it does not
- Adds: a file that can be sent in a chat and installed without opening the browser first; the same package can later go to Google Play.
- Does not add: new features. The APK is a thin shell (Trusted Web Activity) that shows the same web app through Chrome. Camera, voice and notifications behave as in Chrome. Updates of the web app arrive without a new APK.
- iPhone: not covered. There is no APK for iOS; "Add to Home Screen" stays the way.

## Scope
In: one signed APK for testers, installed by hand. Out: Google Play (needs a developer account, 25 USD once, and a review), an iOS app.

## Steps
1. **Owner, on github.com (5 min):** create a public repository named exactly `another-team-dev.github.io` in the organization, with an empty file `.nojekyll` in its root, and turn on Pages for it. This is the only place that can serve `https://another-team-dev.github.io/.well-known/…`; our app repository only serves `/household-tracker/…`.
2. **On a computer (10 min):** open pwabuilder.com, enter `https://another-team-dev.github.io/household-tracker/app/`, choose **Package for stores → Android**. Options: package id for example `dev.anotherteam.householdtracker`; signing key **New**; turn notification delegation on if the dialog offers it (**TO VERIFY**: option names are from memory, not from a fresh look at the site). Download the zip. It holds the signed `.apk`, an `.aab` for Google Play, `assetlinks.json`, and the signing key with its passwords.
3. **Keep the signing key safe (2 min):** store the key file and passwords in the team's private place (not in this repository, not in a chat with outsiders). Whoever loses it cannot publish an update of the same app; whoever gets it can sign an app that looks like ours.
4. **Publish the proof of ownership (5 min):** put the downloaded `assetlinks.json` into the new repository as `.well-known/assetlinks.json`, commit, wait a minute, and open `https://another-team-dev.github.io/.well-known/assetlinks.json` in a browser. It must show the JSON, not a 404.
5. **Install on a phone (5 min):** send the `.apk` to the phone, open it, allow "install unknown apps" for that one time. Android may warn that the app is not from Google Play.
6. **Check:** the app opens **without** an address bar. Sign in with a home ID, turn on phone notifications, take a photo in the assistant.

## Risks
- **Address bar visible:** `assetlinks.json` is missing, not reachable, or has another key's fingerprint. The app still works, but looks like a browser tab. Fix step 4.
- **Notifications:** inside the shell they come through Chrome's permission. **TO VERIFY on a phone**; this is the least certain part.
- **Phone without Chrome** (or a very old one): the shell falls back to another browser or a plain web view; behaviour may differ.
- **Testers' trust:** installing a file from a chat needs a setting most people have off. For the course tests, "Install app" from Chrome may be simpler to explain.
- **The package id cannot be changed later** without becoming a different app.

## Definition of done
- [ ] `https://another-team-dev.github.io/.well-known/assetlinks.json` shows the file.
- [ ] The APK installs on two different Android phones and opens without an address bar.
- [ ] Notifications, camera and voice work in it as in Chrome.
- [ ] The signing key is stored where at least two team members can reach it, and nowhere public.
- [ ] A short "how to install" note for testers exists (three steps, with a screenshot of the Android warning).

## Sources (opened 2026-12-11)
- Chrome for Developers, "Android Concepts (for Web Developers)": https://developer.chrome.com/docs/android/trusted-web-activity/android-for-web-devs (the app opens as a Custom Tab with the browser bar when `assetlinks.json` does not match the signing key; the file goes to `.well-known/assetlinks.json` relative to the site root).
- PWABuilder, next steps for Android packages: https://github.com/pwa-builder/CloudAPK/blob/master/Next-steps-unsigned.md (skipping `assetlinks.json` shows the address bar).
- GitHub Blog, "Bypassing Jekyll on GitHub Pages": https://github.blog/news-insights/the-library/bypassing-jekyll-on-github-pages/ (`.nojekyll`).
Search results only, not the full pages.
