---
title: 내 PC 폴더에서 git pull 불가 (not a git repository)
date: 2026-12-05
author: Jihan Im
area: api-ai
type: bug
status: final
summary_en: The local household-tracker folder had no .git, so the branch was cloned into a new folder and .env copied over.
related: [docs/sessions/2026-12-05_api-ai_merge-main-and-supabase-checks.md]
---

# 내 PC 폴더에서 git pull 불가 (not a git repository)

## 증상
`git fetch origin` 실행 시 `fatal: not a git repository (or any of the parent directories): .git`.

## 근본 원인 (확인됨)
예전에 git 기록 없이 파일만 받아 만든 폴더였다.

## 해결
- `git clone -b feat/ai-api https://github.com/another-team-dev/household-tracker.git household-tracker-ai`
- 기존 `.env` 를 새 폴더로 복사 (`.env` 는 git이 무시하므로 다시 만들거나 복사해야 함)
- 이후 작업은 `household-tracker-ai` 폴더에서

## 검증
새 폴더에서 `npx supabase functions deploy assistant` 성공으로 저장소·브랜치가 정상임을 확인.
