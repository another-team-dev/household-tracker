---
title: 지금은 설치형 웹 앱(PWA)으로, APK는 뒤로
date: 2026-12-12
author: Namheon Kim
area: platform
type: decision
status: final
summary_en: The 8 Dec exchange about making an Android APK: the team kept the PWA for the MVP and moved the APK to later work.
event_date: 2026-12-08
related: [docs/plans/2026-12-11_platform_android-apk.md]
---

# 지금은 설치형 웹 앱(PWA)으로, APK는 뒤로

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 배경
- 11/25 Supabase로 옮길 때 Antonina가 든 이유 중 하나가 "APK를 만들 수 있다"였습니다.
- 12/8 푸시 알림 이야기를 하다 Antonina가 물었습니다: "APK는 만들 건가?"

## 오간 말 (12/8)
- Beomsoon: 아니, 괜찮을 것. 브라우저로 접속하면 되고, iPhone은 홈 화면에 추가하면 앱처럼 쓸 수 있다.
- Antonina: 대안으로 APK가 있으면 편할 것 같다.
- Beomsoon: **디자인과 분석이 핵심이고, 기능은 MVP만 보여 주면 되지 않나. 좀 무거워질 수 있다.**
- Antonina: 맞다. 간단하면 지금 하고, 손이 많이 가면 "앞으로의 개발"로 넘기자. (Claude 도움으로 예전에 1분 만에 만든 적이 있다고 덧붙임)
- Beomsoon: APK로 만들어 본 적이 없어서 잘 모르겠다.

## 결정
MVP는 **PWA**로 간다. APK는 급하지 않은 일로 둔다.

## 근거
- 교수님 피드백(12/2): 실제 구현을 끝까지 요구하지 않음. 과정을 끝까지 생각하는 것이 중요
- PWA만으로 설치, 오프라인 껍데기, 푸시 알림이 됨 (`manifest.webmanifest`, `sw.js`)
- 남은 시간 6일

## 이후
- 12/11 Antonina가 요청 목록 5번으로 다시 올렸고, 계획 문서를 PR #18로 병합: PWABuilder로 감싸기, `assetlinks.json`을 올릴 조직 Pages 저장소 필요, 서명 키는 저장소 밖에.
- `feat/android-apk` 브랜치에 GitHub Actions 빌드 작업이 있으나 2026-12-12 현재 main에 병합되지 않았습니다.

## 알아 둘 제약
iPhone/iPad에서 푸시를 받으려면 홈 화면에 추가한 뒤 거기서 열어야 합니다. APK는 Android에만 해당하므로 이 제약은 그대로 남습니다.
