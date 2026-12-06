---
title: 공개 앱 AI는 끄고 개발자 스위치 제공
date: 2026-12-05
author: Jihan Im
area: api-ai
type: decision
status: final
summary_en: The public app keeps LIVE_ASSISTANT false; developers enable the real assistant on localhost with fixed ?ai= options.
related: [docs/sessions/2026-12-05_api-ai_merge-main-and-supabase-checks.md]
---

# 공개 앱 AI는 끄고 개발자 스위치 제공

## 배경
팀 결정 3번: 확인(사진 날짜, Supabase 저장, Supabase→POSTECH)이 끝날 때까지 공개 앱의 AI는 끈다. 그런데 확인하려면 어딘가에서 켜야 한다.

## 선택지
1. 별도 배포 사이트 만들기: 관리할 것이 늘어남
2. 주소에 임의 서버 URL을 받기: 악용 위험
3. localhost에서만 정해진 값(`?ai=local`, `?ai=supabase`)으로 켜기

## 결정
3번. `config.js` 의 `ASSISTANT_TARGET` 이 주소·호스트로 대상을 정한다. 공개 사이트는 `LIVE_ASSISTANT` 가 true일 때만 Supabase 함수 사용.

## 결과
- 꺼져 있으면 main의 시연(예시)이 그대로 나옴
- `?mock&assistant` 는 AI 없는 예시 답(테스트용)
- 켜는 일은 `LIVE_ASSISTANT = true` 한 줄
