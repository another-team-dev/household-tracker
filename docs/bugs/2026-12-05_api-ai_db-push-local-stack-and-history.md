---
title: supabase db push 가 로컬 Docker를 찾음 / 원격 적용 기록 누락
date: 2026-12-05
author: Jihan Im
area: api-ai
type: bug
status: final
summary_en: supabase db push targeted the local Docker stack, and the remote migration history turned out to be missing entries for tables that exist.
related: [docs/sessions/2026-12-05_api-ai_merge-main-and-supabase-checks.md]
---

# supabase db push 가 로컬 Docker를 찾음 / 원격 적용 기록 누락

## 증상
`npx supabase db push` → `failed to connect to postgres … 127.0.0.1:54322 … Make sure Docker is running`.

## 근본 원인 (확인됨)
- 명령 기본 대상이 내 PC의 로컬 스택이었다. 원격은 `--remote` 필요.
- `migration list --remote` 로 보니 원격 기록에 `20261125000001`~`04`, `20261203072919` 가 비어 있음. 기본 테이블은 실제로 존재하므로 SQL Editor 등으로 직접 넣은 것으로 추정 (확인 필요: 누가 어떻게 적용했는지).

## 해결
`db push` 는 하지 않음. 사용량 마이그레이션만 SQL Editor로 적용 (`docs/decisions/2026-12-05_api-ai_budget-migration-via-sql-editor.md`).

## 검증
`to_regclass('public.assistant_request_counts')` 와 `reserve_assistant_request` 존재 확인. 남은 일: 팀과 상의 후 `migration repair`.
