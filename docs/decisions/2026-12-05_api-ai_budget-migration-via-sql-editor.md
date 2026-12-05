---
title: 사용량 테이블은 SQL Editor로 한 파일만 적용
date: 2026-12-05
author: Jihan Im
area: api-ai
type: decision
status: final
summary_en: Only the assistant request-budget migration was applied by hand in the SQL Editor instead of running supabase db push.
related: [docs/sessions/2026-12-05_api-ai_merge-main-and-supabase-checks.md]
---

# 사용량 테이블은 SQL Editor로 한 파일만 적용

## 배경
배포 함수는 `reserve_assistant_request` 함수와 `assistant_request_counts` 테이블이 필요하다. `supabase migration list --remote` 결과, 원격 적용 기록에 기본 스키마 4개와 사용량 마이그레이션이 비어 있었다. 기본 테이블은 실제로는 존재한다.

## 선택지
1. `supabase db push --remote`: 기본 스키마를 다시 만들려 해서 실패하거나 꼬일 위험
2. SQL Editor에서 사용량 마이그레이션 파일 하나만 실행

## 결정
2번. 먼저 `to_regclass`·`pg_proc` 조회로 테이블·함수가 없음을 확인하고 파일 내용을 실행했다.

## 결과
- 테이블·함수 생성 확인, 실제 요청 후 카운트 기록 확인
- 적용 기록은 여전히 비어 있음 → 팀과 상의 후 `supabase migration repair --status applied … --remote`
