---
title: 커밋 afdec72: docs(team): backfill the project record from the team chat, commit his
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit afdec72 (2026-12-12): docs(team): backfill the project record from the team chat, commit history and code
event_date: 2026-12-12
related: [docs/commits/README.md, docs/pull-requests/pr-26.md]
---

# 커밋 afdec72: docs(team): backfill the project record from the team chat, commit his

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `afdec72` (97번째 / 전체 98개) |
| 날짜 | 2026-12-12 |
| 작성자 | Namheon Kim |
| 종류 | `docs`, 범위 `team` |
| 크기 | 파일 96개, +4632줄 / -0줄 |
| 들어간 PR | #26 |

## 커밋 메시지 (원문)
```
docs(team): backfill the project record from the team chat, commit history and code

Overview, research, meetings, retrospective decisions, data model, architecture,
API, prototype, guides, the Google sign-in plan and Namheon's session records.
Every retrospective document states its sources and marks open points TO VERIFY.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `docs/00-overview/README.md` | 새 파일 | 26 | 0 |
| `docs/00-overview/architecture.md` | 새 파일 | 49 | 0 |
| `docs/00-overview/glossary.md` | 새 파일 | 36 | 0 |
| `docs/00-overview/project-overview.md` | 새 파일 | 44 | 0 |
| `docs/00-overview/repository-map.md` | 새 파일 | 63 | 0 |
| `docs/00-overview/team-and-roles.md` | 새 파일 | 41 | 0 |
| `docs/00-overview/timeline.md` | 새 파일 | 58 | 0 |
| `docs/README.md` | 새 파일 | 46 | 0 |
| `docs/api/README.md` | 새 파일 | 36 | 0 |
| `docs/api/rpc-claim-push-reminders.md` | 새 파일 | 61 | 0 |
| `docs/api/rpc-create-household.md` | 새 파일 | 41 | 0 |
| `docs/api/rpc-join-household.md` | 새 파일 | 48 | 0 |
| `docs/api/rpc-reserve-assistant-request.md` | 새 파일 | 44 | 0 |
| `docs/api/rpc-rotate-join-code.md` | 새 파일 | 43 | 0 |
| `docs/api/send-reminders.md` | 새 파일 | 63 | 0 |
| `docs/architecture/README.md` | 새 파일 | 29 | 0 |
| `docs/architecture/assistant-request-flow.md` | 새 파일 | 67 | 0 |
| `docs/architecture/client-storage.md` | 새 파일 | 48 | 0 |
| `docs/architecture/configuration-and-secrets.md` | 새 파일 | 57 | 0 |
| `docs/architecture/data-access-layer.md` | 새 파일 | 66 | 0 |
| `docs/architecture/frontend-structure.md` | 새 파일 | 57 | 0 |
| `docs/architecture/push-delivery-flow.md` | 새 파일 | 70 | 0 |
| `docs/architecture/run-modes.md` | 새 파일 | 57 | 0 |
| `docs/architecture/screens-and-routes.md` | 새 파일 | 62 | 0 |
| `docs/architecture/service-worker.md` | 새 파일 | 44 | 0 |
| `docs/architecture/testing.md` | 새 파일 | 65 | 0 |
| `docs/bugs/2026-11-21_platform_apps-script-sheets-authorization.md` | 새 파일 | 55 | 0 |
| `docs/bugs/2026-11-25_inventory_items-missing-on-presentation-day.md` | 새 파일 | 40 | 0 |
| `docs/data-model/README.md` | 새 파일 | 55 | 0 |
| `docs/data-model/activity-log.md` | 새 파일 | 44 | 0 |
| `docs/data-model/assistant-request-counts.md` | 새 파일 | 47 | 0 |
| `docs/data-model/categories.md` | 새 파일 | 41 | 0 |
| `docs/data-model/due-date-rule.md` | 새 파일 | 49 | 0 |
| `docs/data-model/household-members.md` | 새 파일 | 41 | 0 |
| `docs/data-model/households.md` | 새 파일 | 42 | 0 |
| `docs/data-model/integrity-triggers.md` | 새 파일 | 55 | 0 |
| `docs/data-model/items.md` | 새 파일 | 61 | 0 |
| `docs/data-model/migrations-history.md` | 새 파일 | 49 | 0 |
| `docs/data-model/notifications.md` | 새 파일 | 43 | 0 |
| `docs/data-model/push-deliveries.md` | 새 파일 | 47 | 0 |

그 밖에 56개 파일. 전체 목록은 `git show --stat afdec72`로 볼 수 있습니다.

## 살펴볼 점
- 문서가 함께 들어갔습니다: `docs/00-overview/README.md`, `docs/00-overview/architecture.md`, `docs/00-overview/glossary.md`, `docs/00-overview/project-overview.md`, `docs/00-overview/repository-map.md`, `docs/00-overview/team-and-roles.md` 등

## 앞뒤 커밋
- 이전: `cac4cfa` fix(api-ai): assistant text box grows, keyboard stays away from the answer on phones, recording can be cancelled and is no longer red, chat opens at its end
- 다음: `d1377e2` docs(team): interviews, test script, findings, per-commit and per-screen records, CLAUDE.md
