---
title: 공개 앱에서 사진 요청이 "(provider)" 로 실패 (POSTECH 429)
date: 2026-12-06
author: Jihan Im
area: api-ai
type: bug
status: draft
summary_en: After going live, photo requests failed because POSTECH answered 429 "Credit rate limit exceeded"; the app now explains this instead of showing "(provider)".
related: [supabase/functions/assistant/logic.js, supabase/functions/assistant/index.ts, app/js/app.js, docs/decisions/2026-12-06_api-ai_turn-on-assistant-for-usability-tests.md]
---

# POSTECH 429: Credit rate limit exceeded

## 증상
공개 앱(휴대폰)에서 서울우유 사진과 서류 사진을 보내자 두 번 모두 "도우미가 답하지 못했어요. (provider)". 2026-12-06 21:44, 10초 간격.

## 근본 원인
- 확인됨: Supabase 함수 로그 `AI service answered 429: {"code":"00014","data":null,"message":"Credit rate limit exceeded"}`. 로그인·집 확인·우리 하루 한도는 통과, POSTECH 이 거절.
- 확인됨: POSTECH 크레딧 화면은 주간 324.6 / 15,000 사용 → 총량 소진은 아님.
- 추정 (TO VERIFY): 짧은 시간 단위의 크레딧 사용 속도 제한. 사진 요청은 글보다 크레딧을 많이 씀. 제한 값과 단위(분/시간)는 POSTECH 문서·설정에서 확인 필요.

## 해결 (앱 쪽)
- `logic.js`: AI 서비스 상태(429, 시간 초과)를 오류에 보존 (`providerStatus`)
- `index.ts`: Supabase 모드 오류를 `provider_limit` / `provider_timeout` / `provider_key` / `provider` 로 구분 (자세한 원인은 로그에만)
- 앱: "AI 서비스 사용량 한도에 걸렸어요. 잠시 후 다시 시도하거나 직접 추가해 주세요." / "응답이 너무 늦어요" (한·영·러)

## 검증
- 단위 테스트 18개 (429 → providerStatus 429, 시간 초과 → 'timeout'), `deno check` 통과
- E2E: 429 응답 시 "reached its usage limit" 표시, `pilot_e2e.py` 통과
- 남은 확인: 함수 재배포 후 공개 앱에서 같은 상황의 문구, POSTECH 속도 제한 값
