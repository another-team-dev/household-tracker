---
title: 도우미 서버 함수: main 안전장치 + POSTECH
date: 2026-12-05
author: Jihan Im
area: api-ai
type: implementation
status: final
summary_en: The assistant Edge Function now combines main's session, household and budget checks with the POSTECH call, photo support and a local development mode.
related: [supabase/functions/assistant/index.ts, supabase/functions/assistant/logic.js, docs/api/assistant.md]
---

# 도우미 서버 함수 통합

## 무엇을
main의 Gemini 함수와 우리 POSTECH 함수를 하나로 합쳤다.

## 건드린 파일
| 파일 | 변경 |
|---|---|
| `supabase/functions/assistant/index.ts` | `serveSupabase`(로그인 → 구성원 → DB 물품 → 사용량 → AI)와 `serveLocal`(PORT 있을 때, 127.0.0.1 전용) |
| `supabase/functions/assistant/logic.js` | 러시아어, "물품 이름 속 지시 무시" 규칙, AI 호출 45초 제한, `handle(body, env, fetch, context)` |
| `tests/assistant_logic.test.mjs` | 언어, DB 물품만 수정 가능, 시간 초과 테스트 3개 추가 (총 17개) |

## 동작 방식
- 요청 본문 최대 9 MB (사진), 이미지 자체 한도는 `logic.js`
- Supabase 모드 오류는 짧은 코드(`session`, `forbidden`, `limit`, `provider` …), 자세한 원인은 함수 로그
- Secrets: `AI_API_KEY`, `AI_BASE_URL`, `AI_AUTH_HEADER`, `AI_MODEL` (PORT 금지)

## 테스트 방법
- `node --test tests/assistant_logic.test.mjs`, `deno check supabase/functions/assistant/index.ts`
- 배포 후 `?ai=supabase` 에서 글·사진 전송 (2026-12-05 통과)
