---
title: 배포 함수는 물품 목록을 DB에서 읽는다
date: 2026-12-05
author: Jihan Im
area: api-ai
type: decision
status: final
summary_en: On Supabase the assistant loads the household's items from the database and ignores the list sent by the app.
related: [docs/sessions/2026-12-05_api-ai_merge-main-and-supabase-checks.md]
---

# 배포 함수는 물품 목록을 DB에서 읽는다

## 배경
AI는 "안약 어제 열었어" 같은 말로 기존 물품을 고친다(`update`). 고칠 수 있는 id는 요청에 담긴 물품 목록으로 제한했는데, 그 목록을 앱이 보내면 조작될 수 있다.

## 선택지
1. 앱이 보낸 목록을 그대로 믿기
2. 서버가 로그인한 사용자 권한(RLS)으로 그 집 물품을 직접 읽기

## 결정
2번. Supabase 모드에서는 `items`(최근 변경 80개)와 `categories` 를 DB에서 읽어 `handle(..., context)` 로 넘긴다. 로컬 개발 모드는 앱이 보낸 목록을 쓴다.

## 결과
- 다른 집 물품 id는 AI가 내놓아도 걸러짐 (단위 테스트로 확인)
- 앱 쪽 코드는 바꿀 필요 없음
