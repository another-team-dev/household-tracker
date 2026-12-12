---
title: 커밋 d1377e2: docs(team): interviews, test script, findings, per-commit and per-scre
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit d1377e2 (2026-12-12): docs(team): interviews, test script, findings, per-commit and per-screen records, CLAUDE.md
event_date: 2026-12-12
related: [docs/commits/README.md, docs/pull-requests/pr-26.md]
---

# 커밋 d1377e2: docs(team): interviews, test script, findings, per-commit and per-scre

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `d1377e2` (98번째 / 전체 98개) |
| 날짜 | 2026-12-12 |
| 작성자 | Namheon Kim |
| 종류 | `docs`, 범위 `team` |
| 크기 | 파일 302개, +14759줄 / -7줄 |
| 들어간 PR | #26 |

## 커밋 메시지 (원문)
```
docs(team): interviews, test script, findings, per-commit and per-screen records, CLAUDE.md

- research: interview guide by block, anonymised participants, card sorting, synthesis;
  usability test script by task; one document per usability finding
- plans: the 29 Nov setup document item by item, with outcomes
- implementation: redesign, web push, onboarding and the first app version reconstructed
  from the commit history (facts and assumptions kept apart, to be checked by the authors)
- generated fact sheets: commits, pull requests, screens, client API methods,
  prototype operations, migrations (scripts/gen_history_docs.py, scripts/gen_code_docs.py)
- CLAUDE.md for the current layout, scripts/count_docs.py
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `CLAUDE.md` | 새 파일 | 78 | 0 |
| `docs/README.md` | 수정 | 18 | 2 |
| `docs/api/client/README.md` | 새 파일 | 40 | 0 |
| `docs/api/client/ask-assistant.md` | 새 파일 | 47 | 0 |
| `docs/api/client/households.md` | 새 파일 | 40 | 0 |
| `docs/api/client/insert-items.md` | 새 파일 | 37 | 0 |
| `docs/api/client/insert.md` | 새 파일 | 37 | 0 |
| `docs/api/client/remove-pending-shopping.md` | 새 파일 | 39 | 0 |
| `docs/api/client/remove-push-subscription.md` | 새 파일 | 37 | 0 |
| `docs/api/client/remove.md` | 새 파일 | 37 | 0 |
| `docs/api/client/rpc.md` | 새 파일 | 37 | 0 |
| `docs/api/client/save-push-subscription.md` | 새 파일 | 37 | 0 |
| `docs/api/client/save-settings.md` | 새 파일 | 37 | 0 |
| `docs/api/client/select.md` | 새 파일 | 37 | 0 |
| `docs/api/client/settings.md` | 새 파일 | 37 | 0 |
| `docs/api/client/sign-in-guest.md` | 새 파일 | 37 | 0 |
| `docs/api/client/sign-out.md` | 새 파일 | 37 | 0 |
| `docs/api/client/update-pending-shopping.md` | 새 파일 | 41 | 0 |
| `docs/api/client/update.md` | 새 파일 | 37 | 0 |
| `docs/api/client/user.md` | 새 파일 | 37 | 0 |
| `docs/architecture/client-storage.md` | 수정 | 3 | 1 |
| `docs/commits/2026-11-25_08041d2_show-undo-on-an-assistant-answer-straight-away.md` | 새 파일 | 45 | 0 |
| `docs/commits/2026-11-25_2bef5b8_add-the-new-app-installable-web-app-on-supabase.md` | 새 파일 | 95 | 0 |
| `docs/commits/2026-11-25_3917725_archive-reminder-defaults-with-scope-assistant-d.md` | 새 파일 | 84 | 0 |
| `docs/commits/2026-11-25_4da5442_add-supabase-core-schema-and-audit-of-the-protot.md` | 새 파일 | 52 | 0 |
| `docs/commits/2026-11-25_622fa19_add-end-to-end-test-for-the-app.md` | 새 파일 | 41 | 0 |
| `docs/commits/2026-11-25_7a534a1_split-the-zero-quantity-clean-up-into-its-own-mi.md` | 새 파일 | 44 | 0 |
| `docs/commits/2026-11-25_7ea19b3_import-apps-script-prototype-v1-3-3-as-baseline.md` | 새 파일 | 46 | 0 |
| `docs/commits/2026-11-25_e5726f6_add-live-test-results-to-the-prototype-audit.md` | 새 파일 | 44 | 0 |
| `docs/commits/2026-11-25_fb427a2_field-hints-live-checks-date-formats-snooze-simp.md` | 새 파일 | 88 | 0 |
| `docs/commits/2026-11-29_82ca8cc_3c-review-language-switch-snooze-times-consisten.md` | 새 파일 | 88 | 0 |
| `docs/commits/2026-11-30_0e232cc_first-screen-sign-in-options-marked-coming-soon.md` | 새 파일 | 71 | 0 |
| `docs/commits/2026-11-30_1bab8c7_more-show-the-home-id-itself-with-how-to-use-it.md` | 새 파일 | 55 | 0 |
| `docs/commits/2026-11-30_1cd29f9_e2e-wait-for-the-first-screen-to-settle-after-si.md` | 새 파일 | 42 | 0 |
| `docs/commits/2026-12-02_f51c9bf_docs-add-team-guide-v2.md` | 새 파일 | 42 | 0 |
| `docs/commits/2026-12-03_0601d48_feat-ui-unify-tab-selection-and-expose-settings.md` | 새 파일 | 59 | 0 |
| `docs/commits/2026-12-03_139232b_fix-ui-keep-navigation-labels-inside-small-scree.md` | 새 파일 | 44 | 0 |
| `docs/commits/2026-12-03_14371b4_feat-api-ai-connect-the-assistant-to-a-real-ai-s.md` | 새 파일 | 88 | 0 |
| `docs/commits/2026-12-03_16d44f1_docs-explain-app-deployment-and-local-checks.md` | 새 파일 | 43 | 0 |
| `docs/commits/2026-12-03_1cd8c04_fix-shopping-preserve-and-confirm-quantity-from.md` | 새 파일 | 52 | 0 |

그 밖에 262개 파일. 전체 목록은 `git show --stat d1377e2`로 볼 수 있습니다.

## 살펴볼 점
- 문서가 함께 들어갔습니다: `CLAUDE.md`, `docs/README.md`, `docs/api/client/README.md`, `docs/api/client/ask-assistant.md`, `docs/api/client/households.md`, `docs/api/client/insert-items.md` 등

## 앞뒤 커밋
- 이전: `afdec72` docs(team): backfill the project record from the team chat, commit history and code
