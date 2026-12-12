---
title: 서비스 워커: 오프라인 껍데기와 버전
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: What app/sw.js caches, why it is network-first, and the cache-version rule when releasing.
related: [docs/architecture/push-delivery-flow.md]
---

# 서비스 워커: 오프라인 껍데기와 버전

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

`app/sw.js`(57줄)는 두 가지 일을 합니다: 앱 껍데기를 오프라인에서도 열리게 하는 것, 푸시 알림을 보여 주는 것. 여기서는 앞의 것을 다룹니다.

## 캐시하는 것 (`SHELL`)
`index.html`, `styles.css`, `js/` 아래 6개 파일, `manifest.webmanifest`, 아이콘, Google 로고, 데모용 우유 사진. **자료 요청(Supabase)은 절대 캐시하지 않습니다.** 다른 출처로 가는 요청과 GET이 아닌 요청은 손대지 않습니다.

## 네트워크 먼저
1. 항상 서버에 먼저 물어봄 (`cache: 'no-cache'`)
2. 성공하면 그 응답을 캐시에 넣고 돌려줌
3. 실패(오프라인)하면 캐시에서 꺼냄. 화면 이동 요청이면 `index.html`로 대신함

주석의 이유: "호스트(GitHub Pages)가 브라우저에게 파일을 10분간 보관하게 하는데, 릴리스 직후 새 파일과 옛 파일이 섞였다." 그래서 브라우저의 보관본을 믿지 않고 매번 서버에 확인합니다.

## 버전
`const CACHE = 'ht-shell-v29'`. 새 워커가 켜지면 이름이 다른 옛 캐시를 모두 지웁니다.
- 2026-12-12 기준 **v29**. 그 뒤 PR마다 올라갑니다. 지금 값은 `app/sw.js`에서 확인하세요 (2026-12-13: v31, `js/` 아래 파일은 `version.js`가 더해져 7개).
- 설치되면 기다리지 않고 바로 교체하고(`skipWaiting`), 열려 있는 창도 바로 맡습니다(`clients.claim`).

## 릴리스할 때 지킬 것 (코드 구조에서 나오는 권장 사항)
- 껍데기 파일을 바꾼 PR은 캐시 버전을 올립니다.
- 새 파일을 추가했으면 `SHELL` 목록에도 넣습니다. 빠지면 오프라인에서 그 파일이 없습니다.
- 여러 브랜치가 동시에 버전을 올리면 충돌합니다. 12/11에 실제로 맞춘 기록: 커밋 `chore(api-ai): use the same service worker cache version as the other open branch (v26)`.

## 관련 문제
- 12/3 `fix(pwa): limit offline fallbacks to app navigation`: 화면 이동이 아닌 요청에까지 `index.html`을 돌려주던 것을 고침
- 12/11 PR #22 "fresh files after a release": 위의 "섞임" 문제에 대한 수정
- 12/3 `fix(dev): serve local previews with fresh assets`: 로컬 미리보기도 같은 종류의 문제

## 오프라인에서 되는 것과 안 되는 것
앱 화면은 열리지만 자료는 없습니다. 화면 위에 오프라인 표시(`#offline`)가 나옵니다. 오프라인에서 입력해 두었다가 나중에 올리는 기능은 없습니다.
