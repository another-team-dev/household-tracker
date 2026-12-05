---
title: feat/ai-api 에 최신 main 병합 계획
date: 2026-12-05
author: Jihan Im
area: api-ai
type: plan
status: final
summary_en: Plan for merging the redesigned main into feat/ai-api while keeping POSTECH, save-with-undo and the assistant switched off in public.
related: [docs/prompts/2026-12-05_api-ai_merge-main-team-decisions.md, docs/implementation/2026-12-05_api-ai_assistant-function-merge.md]
---

# 계획: main 병합

> 참고: 팀 결정 4가지를 계획의 근거로 삼아 바로 진행했다. 별도 계획 승인 단계는 없었다.

## 문제
- 브랜치가 디자인 개편(#6), 웹 푸시(#5) 이전 main을 기준으로 함. 시험 병합에서 7개 파일 충돌
- main에도 `supabase/functions/assistant/index.ts` 가 따로 생김 (Gemini, 글만, 확인 후 저장)

## 범위
- 포함: 서버 함수 통합, `config.js` 스위치, `app.js` 채팅 화면, `api.js`, i18n(한/영/러), 스타일, 테스트, 문서
- 제외: 공개 앱 AI 켜기, PR 생성, Supabase 배포(사용자 몫)

## 단계
1. `git merge origin/main` 후 충돌 파일별 해결
2. 서버 함수: main의 로그인·구성원·사용량 검사 + `logic.js`(POSTECH, 사진) + 로컬 `PORT` 모드
3. `LIVE_ASSISTANT = false` 유지, localhost 전용 `?ai=local` / `?ai=supabase`
4. 새 디자인에 사진 미리보기·말풍선 사진·"들린 그대로"·되돌리기 재적용
5. 단위·E2E·pilot·push 테스트, `deno check`, 스크린샷 확인 후 push

## 위험
- main의 시연·테스트를 깨뜨릴 수 있음 → AI 꺼짐일 때 시연을 그대로 유지
- 배포 함수가 다른 집 물품을 고칠 위험 → 물품을 DB에서 읽기

## 완료 기준
- 모든 테스트 통과, 콘솔 오류 0, 공개 앱 동작 변화 없음, `feat/ai-api` push
