---
title: Request: the app is called My home, and it tells users about updates
date: 2026-12-12
author: Antonina Chibisova
area: platform
type: prompt
status: draft
summary_en: Antonina's request of 12 Dec: name the app My home (집기록 on Korean phones) and show an update notice inside the app like the one in her StudyPath project.
related: [docs/decisions/2026-12-12_platform_app-name-my-home.md, docs/implementation/2026-12-12_platform_update-notice.md]
---

# Request: the app is called My home, and it tells users about updates

**한국어 요약:** 12/12 Antonina의 요청 원문입니다. (1) 앱 이름을 My home으로 하고, 휴대폰 시스템 언어가 한국어이면 지금처럼 집기록으로 보이게 할 것. (2) 본인의 StudyPath 프로젝트처럼, 업데이트가 나오면 앱 안에서 알려 줄 것.

## The request, as written (Russian, 2026-12-12 22:43 KST)
> также посмотри пожалуйста в мой репозиторий studypath, там есть штука что когда у человека установлено приложение, а мы делаем обновление, ему приходит в приложение об этом увед. хочу нам такое же.
>
> приложение назови My home. есть ли возможность сделать двуязычные название в зависимости от телефона? или только один язык для всех? типа если у человека корейский системный в телефоне, то как сейчас корейский, а если нет — то my home.

Asked whether the new name applies to the Android app only or also to the installed web app, she chose: both.

## Goal
1. Name: "My home"; "집기록" when the phone's system language is Korean. In the Android app and in the web app that is installed from the browser.
2. A notice inside the app when a new release is out, with what is new, in the user's language.

## Constraints
- Three languages; service worker cache raised; checks run; branch and draft pull request, no merge by Claude.
- The Android part lives in PR #24 (`feat/android-apk`).
