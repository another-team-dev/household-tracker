---
title: 커밋 083708a: docs(api-ai): add prompt, plan, decision, bug, test, session and daily
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit 083708a (2026-12-05): docs(api-ai): add prompt, plan, decision, bug, test, session and daily logs
event_date: 2026-12-05
related: [docs/commits/README.md, docs/pull-requests/pr-07.md]
---

# 커밋 083708a: docs(api-ai): add prompt, plan, decision, bug, test, session and daily

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `083708a` (57번째 / 전체 98개) |
| 날짜 | 2026-12-05 |
| 작성자 | Claude Code 세션 (커밋 작성자 이름이 Claude로 남음) |
| 종류 | `docs`, 범위 `api-ai` |
| 크기 | 파일 30개, +662줄 / -8줄 |
| 들어간 PR | #7 |

## 커밋 메시지 (원문)
```
docs(api-ai): add prompt, plan, decision, bug, test, session and daily logs
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `docs/api/assistant.md` | 수정 | 1 | 1 |
| `docs/bugs/2026-12-05_api-ai_composer-wraps-when-photo-attached.md` | 새 파일 | 24 | 0 |
| `docs/bugs/2026-12-05_api-ai_db-push-local-stack-and-history.md` | 새 파일 | 25 | 0 |
| `docs/bugs/2026-12-05_api-ai_deno-check-context-type.md` | 새 파일 | 24 | 0 |
| `docs/bugs/2026-12-05_api-ai_heard-as-shows-letter-s.md` | 새 파일 | 24 | 0 |
| `docs/bugs/2026-12-05_api-ai_local-folder-not-a-git-repository.md` | 새 파일 | 26 | 0 |
| `docs/bugs/2026-12-05_api-ai_voice-no-feedback.md` | 새 파일 | 27 | 0 |
| `docs/decisions/2026-12-03_api-ai_key-on-server-side.md` | 수정 | 1 | 1 |
| `docs/decisions/2026-12-03_api-ai_postech-openai-compatible.md` | 수정 | 1 | 1 |
| `docs/decisions/2026-12-05_api-ai_assistant-off-until-checks.md` | 새 파일 | 28 | 0 |
| `docs/decisions/2026-12-05_api-ai_budget-migration-via-sql-editor.md` | 새 파일 | 26 | 0 |
| `docs/decisions/2026-12-05_api-ai_items-from-database.md` | 새 파일 | 26 | 0 |
| `docs/decisions/2026-12-05_api-ai_save-at-once-with-undo.md` | 새 파일 | 27 | 0 |
| `docs/decisions/2026-12-05_api-ai_skip-phone-photo-check.md` | 새 파일 | 27 | 0 |
| `docs/decisions/2026-12-05_api-ai_test-mode-warning-only.md` | 새 파일 | 27 | 0 |
| `docs/guides/2026-12-03_api-ai_local-assistant-setup.md` | 수정 | 1 | 1 |
| `docs/implementation/2026-12-03_api-ai_photo-voice-assistant.md` | 수정 | 1 | 1 |
| `docs/implementation/2026-12-05_api-ai_assistant-function-merge.md` | 새 파일 | 31 | 0 |
| `docs/implementation/2026-12-05_api-ai_chat-screen-on-redesign.md` | 새 파일 | 30 | 0 |
| `docs/implementation/2026-12-05_api-ai_test-mode-warning.md` | 새 파일 | 28 | 0 |
| `docs/members/jihan-im/2026-12-03_daily-log.md` | 새 파일 | 26 | 0 |
| `docs/members/jihan-im/2026-12-05_daily-log.md` | 새 파일 | 29 | 0 |
| `docs/plans/2026-12-05_api-ai_merge-main.md` | 새 파일 | 36 | 0 |
| `docs/prompts/2026-12-03_api-ai_photo-voice-ai-request.md` | 새 파일 | 28 | 0 |
| `docs/prompts/2026-12-05_api-ai_chat-photo-and-voice-fixes.md` | 새 파일 | 28 | 0 |
| `docs/prompts/2026-12-05_api-ai_merge-main-team-decisions.md` | 새 파일 | 32 | 0 |
| `docs/sessions/2026-12-03_api-ai_assistant.md` | 수정 | 2 | 2 |
| `docs/sessions/2026-12-05_api-ai_merge-main-and-supabase-checks.md` | 새 파일 | 42 | 0 |
| `docs/tests/2026-12-03_api-ai_assistant-checklist.md` | 수정 | 1 | 1 |
| `docs/tests/2026-12-05_api-ai_chat-screen-review.md` | 새 파일 | 33 | 0 |

## 살펴볼 점
- 문서가 함께 들어갔습니다: `docs/api/assistant.md`, `docs/bugs/2026-12-05_api-ai_composer-wraps-when-photo-attached.md`, `docs/bugs/2026-12-05_api-ai_db-push-local-stack-and-history.md`, `docs/bugs/2026-12-05_api-ai_deno-check-context-type.md`, `docs/bugs/2026-12-05_api-ai_heard-as-shows-letter-s.md`, `docs/bugs/2026-12-05_api-ai_local-folder-not-a-git-repository.md` 등

## 앞뒤 커밋
- 이전: `cef8385` feat(api-ai): warn that the assistant is in test mode
- 다음: `dcc4989` feat(api-ai): turn on the assistant in the public app
