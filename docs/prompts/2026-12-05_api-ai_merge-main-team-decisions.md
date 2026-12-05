---
title: main 반영과 팀 결정 4가지
date: 2026-12-05
author: Jihan Im
area: api-ai
type: prompt
status: final
summary_en: The team decisions: keep feat/ai-api, update it with main, use POSTECH, keep save-with-undo, verify on Supabase and keep AI off publicly until checks pass.
related: [docs/plans/2026-12-05_api-ai_merge-main.md, docs/sessions/2026-12-05_api-ai_merge-main-and-supabase-checks.md]
---

# 요청: 최신 main 반영과 공개 전 확인

## 요청 원문
> 1. Let's keep feat/ai-api, bring it up to date with main, and use POSTECH AI service.
> 2. Let's keep the current flow where changes are saved immediately and users can undo them.
> 3. Once the branch is merged into main, could the developer working on the assistant logic verify that it reads dates accurately from real phone photos, saves items to Supabase, and can call POSTECH from Supabase? Let's keep the AI feature off in the public app until these checks pass.
> 4. After those checks, I'll review the photo attachment preview, photos in chat bubbles, and the "Heard as" line on main.

이어서 팀원 의견:
> I'd like the AI to be working during the usability tests next week. we can make a warning like "the assistant is in test mode and may make mistakes" …

사용자 지시: "ai를 켜지는 말고, 경고만 넣어줘"

## 목표
- `feat/ai-api` 에 최신 main 병합, POSTECH 유지, 바로 저장 + 되돌리기 유지
- 공개 앱 AI는 끈 채로, 개발자가 확인할 수 있는 방법 제공
- AI가 켜졌을 때 보일 "시험 중" 경고 추가

## 제약
- main에 직접 push 금지, PR은 요청 시에만
- 키는 `.env` / Supabase Secrets 에만
