---
title: 클라이언트 API: api.askAssistant()
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The api.askAssistant() method of app/js/api.js: purpose, callers, Supabase implementation and mock counterpart.
related: [docs/architecture/data-access-layer.md, docs/api/client/README.md]
---

# 클라이언트 API: api.askAssistant()

> **기록 방식:** `main` 브랜치(커밋 `3dbe4a1`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 하는 일
도우미에게 요청을 보냅니다. 실행 위치(로컬 서버, Supabase 함수)는 설정에 따라 갈리고, 오류에는 화면이 설명할 코드를 붙입니다.

## 부르는 법
`api.askAssistant(payload)`

## 주로 쓰이는 곳
`askAI()`. `app/js/app.js`에서 `api.askAssistant(`이 1번 나옵니다.

## Supabase 구현 (코드 그대로)
```js
async askAssistant(payload) {
  if (ASSISTANT_TARGET === 'local') return callLocalAssistant(payload);
  if (ASSISTANT_TARGET !== 'supabase') throw Object.assign(new Error('assistant is off'), { code: 'ai_missing' });
  // The deployed function checks the session and household itself; invoke() sends the session token.
  const { data, error } = await sb.functions.invoke('assistant', { body: payload });
  if (!error) return data;
  const status = error.context?.status;
  if (!status) throw Object.assign(new Error(error.message), { code: 'ai_unreachable' });
  const body = await error.context.json?.().catch(() => ({})) ?? {};
  throw Object.assign(new Error(body.error || `assistant answered ${status}`), { code: status === 404 ? 'ai_missing' : 'ai_error', assistantLimit: status === 429 });
},
```

## mock 구현
`?mock` 모드에도 같은 이름의 메서드가 있어 DB 없이 동작합니다.

## 실패할 때
화면이 설명할 수 있도록 오류에 `code`(`ai_unreachable`, `ai_missing`, `ai_error`)와 `assistantLimit`을 붙여 던집니다.

## 권한
브라우저의 공개 키로 부르므로 DB의 행 수준 보안이 그대로 적용됩니다. 자기 집(또는 자기 자신)의 행만 읽고 쓸 수 있습니다.
