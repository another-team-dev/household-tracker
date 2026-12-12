---
title: 클라이언트 API: api.households()
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The api.households() method of app/js/api.js: purpose, callers, Supabase implementation and mock counterpart.
related: [docs/architecture/data-access-layer.md, docs/api/client/README.md]
---

# 클라이언트 API: api.households()

> **기록 방식:** `main` 브랜치(커밋 `c765534`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 하는 일
내가 구성원인 집 목록을 역할과 함께, 최근 참여 순으로 돌려줍니다.

## 부르는 법
`api.households()`

## 주로 쓰이는 곳
`enter()`가 첫 번째 집을 엽니다. `app/js/app.js`에서 `api.households(`이 1번 나옵니다.

## Supabase 구현 (코드 그대로)
```js
async households() {
  return ok(await sb.from('household_members').select('role, joined_at, households(*)').eq('user_id', (await this.user())?.id).order('joined_at', { ascending: false }))
    .filter((m) => m.households).map((m) => ({ ...m.households, role: m.role }));
},
```

## mock 구현
`?mock` 모드에도 같은 이름의 메서드가 있어 DB 없이 동작합니다.

## 실패할 때
Supabase가 오류를 돌려주면 그 메시지로 `Error`를 던집니다. 화면에서는 `run()`과 `friendly()`가 사용자 문장으로 바꿉니다.

## 권한
브라우저의 공개 키로 부르므로 DB의 행 수준 보안이 그대로 적용됩니다. 자기 집(또는 자기 자신)의 행만 읽고 쓸 수 있습니다.
