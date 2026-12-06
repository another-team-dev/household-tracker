---
title: AI 키는 브라우저가 아니라 서버 함수에 둔다
date: 2026-12-03
author: Jihan Im
area: api-ai
type: decision
status: final
summary_en: The AI key lives only in a server-side function (local Deno server now, Supabase Edge Function later), never in browser code.
related: [docs/api/assistant.md, docs/guides/2026-12-03_api-ai_local-assistant-setup.md]
---

# AI 키는 브라우저가 아니라 서버 함수에 둔다

## 배경
처음 계획은 "`.env` 에 API 키를 넣고 코드에서 AI를 호출"이었다. 그런데 이 앱은 GitHub Pages에 올라가는 **정적 웹앱**이라 서버가 없다. 브라우저에서 실행되는 코드에 들어간 값은 `.env` 를 거쳐도 누구나 개발자 도구로 볼 수 있다.

## 선택지
1. 브라우저 코드에 키 포함: 구현은 가장 쉽지만 키가 공개되어 남이 우리 사용량으로 AI를 호출할 수 있음. ❌
2. **서버 함수 하나가 키를 갖고 AI를 대신 호출.** 로컬에서는 Deno 서버, 배포 시에는 같은 파일을 Supabase Edge Function으로. ✅
3. 별도 백엔드 서버(Node 등) 운영: 가능하지만 이미 Supabase를 쓰므로 운영할 것만 늘어남.

## 결정
2번. `supabase/functions/assistant/index.ts` 가 `AI_API_KEY` 를 환경 변수에서 읽는다.
- 로컬: 키는 저장소 루트의 `.env` (`.gitignore` 에 등록). 서버는 `127.0.0.1` 에서만 열림.
- 배포(다음 단계): Supabase Edge Functions → Secrets 에 같은 이름으로 저장. 로그인한 사용자(익명 포함)의 토큰이 있어야 호출 가능.

## 결과
- 키는 PC(또는 Supabase) 밖으로 나가지 않는다. 앱 코드(`app/`)에는 키 자리가 없고, 도우미 주소만 있다 (`app/js/config.js` 의 `ASSISTANT_URL`).
- 로컬 시험은 PC가 켜져 있을 때만 된다. 휴대폰에서 배포 사이트로 쓰려면 Edge Function 배포가 필요하다.
- 이번 작업 중 GitHub에는 아무것도 올리지 않기로 했다(사용자 지시). 공유는 사용자가 지시할 때.
