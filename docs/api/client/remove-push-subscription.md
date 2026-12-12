---
title: 클라이언트 API: api.removePushSubscription()
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The api.removePushSubscription() method of app/js/api.js: purpose, callers, Supabase implementation and mock counterpart.
related: [docs/architecture/data-access-layer.md, docs/api/client/README.md]
---

# 클라이언트 API: api.removePushSubscription()

> **기록 방식:** `main` 브랜치(커밋 `3dbe4a1`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 하는 일
이 기기의 푸시 구독을 지웁니다.

## 부르는 법
`api.removePushSubscription(userId, endpoint)`

## 주로 쓰이는 곳
`push.js`의 `unsubscribeFromPush()`. `app/js/app.js`에서 `api.removePushSubscription(`이 0번 나옵니다 (다른 파일에서 부름).

## Supabase 구현 (코드 그대로)
```js
async removePushSubscription(userId, endpoint) { ok(await sb.from('push_subscriptions').delete().eq('user_id', userId).eq('endpoint', endpoint)); },
```

## mock 구현
**mock 구현에는 이 메서드가 없습니다.** `?mock` 모드에서 이 기능을 쓰는 화면은 동작하지 않거나 건너뜁니다.

## 실패할 때
Supabase가 오류를 돌려주면 그 메시지로 `Error`를 던집니다. 화면에서는 `run()`과 `friendly()`가 사용자 문장으로 바꿉니다.

## 권한
브라우저의 공개 키로 부르므로 DB의 행 수준 보안이 그대로 적용됩니다. 자기 집(또는 자기 자신)의 행만 읽고 쓸 수 있습니다.
