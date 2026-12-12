---
title: 마이그레이션: 20261125000004_archive_and_reminder_defaults.sql
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: What the migration 20261125000004_archive_and_reminder_defaults.sql creates and changes, extracted from the SQL.
related: [docs/data-model/migrations-history.md, docs/data-model/README.md]
---

# 마이그레이션: 20261125000004_archive_and_reminder_defaults.sql

> **기록 방식:** `main` 브랜치(커밋 `3dbe4a1`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 목적
보관함, 기본 알림의 연결과 적용 범위.

## 파일
`supabase/migrations/20261125000004_archive_and_reminder_defaults.sql` (20줄)

## 파일 머리의 설명 (원문)
> Archive: an item that is used up, thrown away or removed is kept in an archive, not deleted.
> Deleting for good is a separate, confirmed action in the app.
> Items left at quantity 0 by earlier versions go to the archive. Nothing is deleted.
> Reminder defaults ("templates").
> template_id : on an item's reminder, the home default it is linked to. Editing the reminder

## 하는 일
| 종류 | 대상 |
|---|---|
| 열 추가 | `items.archived_at` |
| 열 추가 | `items.archive_reason` |
| 열 추가 | `reminder_rules.template_id` |
| 열 추가 | `reminder_rules.applies_from` |
| 열 추가 | `user_settings.template_scope` |
| 인덱스 생성 | `items_archived_idx` |
| 인덱스 생성 | `reminder_rules_template_idx` |

행 수준 보안 정책 0개, 권한 부여(`grant`) 0줄, 권한 회수(`revoke`) 0줄.

## 이 파일을 건드린 커밋
| 날짜 | 커밋 | 작성자 | 메시지 |
|---|---|---|---|
| 2026-12-03 | `a4b15cc` | pbeomsoon | feat(ui): redesign welcome, home and inventory navigation |
| 2026-11-25 | `3917725` | anthony-chibis | Archive, reminder defaults with scope, assistant demo |

## 되돌릴 때
되돌리는 스크립트(down migration)는 저장소에 없습니다. 되돌리려면 반대 동작을 하는 새 마이그레이션을 써야 합니다.

## 적용 순서
파일 이름 앞의 숫자 순서대로 적용합니다. 프런트엔드를 올리기 **전에** 먼저 적용합니다 (README).
