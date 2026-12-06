---
title: deno check: handle() 의 context 타입 오류
date: 2026-12-05
author: Jihan Im
area: api-ai
type: bug
status: final
summary_en: deno check failed because handle() in logic.js had no type for its new context parameter.
related: [docs/sessions/2026-12-05_api-ai_merge-main-and-supabase-checks.md]
---

# deno check: handle() 의 context 타입 오류

## 증상
`deno check supabase/functions/assistant/index.ts` 에서 TS2345: `{ categories, items }` 를 `null | undefined` 자리에 넘길 수 없다.

## 근본 원인 (확인됨)
`logic.js` 는 순수 JavaScript라 `context = null` 기본값에서 타입이 `null` 로 추론됐다. 이어서 `categories` 가 `unknown[]` 이라 `string[]` 과 맞지 않았다.

## 해결
`handle` 에 JSDoc 타입(`{ items: object[], categories: string[] } | null`)을 달고, `index.ts` 에서 카테고리 이름을 `String(c.name)` 으로 변환.

## 검증
`deno check` 통과, 단위 테스트 17개 통과.
