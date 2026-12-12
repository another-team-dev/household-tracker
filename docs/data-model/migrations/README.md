---
title: data-model/migrations 폴더 안내
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: Index of the per-migration documents.
related: [docs/data-model/migrations-history.md]
---

# data-model/migrations 폴더 안내

> **기록 방식:** `main` 브랜치(커밋 `3dbe4a1`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

SQL 파일 하나에 문서 하나입니다. 시간순 이야기는 `docs/data-model/migrations-history.md`에 있습니다.

| 파일 | 목적 |
|---|---|
| [20261125000001_core_schema.sql](20261125000001_core_schema.md) | 새 앱의 바탕. 집, 구성원, 분류, 물품, 알림 규칙, 알림, 푸시 구독, 장보기, 활동 기록과 접근 규칙. |
| [20261125000002_user_settings.sql](20261125000002_user_settings.md) | 사용자별 설정(홈 구성, 언어). |
| [20261125000003_snooze_and_date_format.sql](20261125000003_snooze_and_date_format.md) | "나중에 알림"과 날짜 형식. |
| [20261125000004_archive_and_reminder_defaults.sql](20261125000004_archive_and_reminder_defaults.md) | 보관함, 기본 알림의 연결과 적용 범위. |
| [20261203072919_assistant_request_budget.sql](20261203072919_assistant_request_budget.md) | 도우미 하루 사용량 한도. |
| [20261204083116_shopping_purchase_reminders.sql](20261204083116_shopping_purchase_reminders.md) | 장보기 항목의 구매 알림 시각. |
| [20261204083117_web_push_delivery.sql](20261204083117_web_push_delivery.md) | 웹 푸시 전송 장부와 보낼 알림을 고르는 함수. |
| [20261204130552_planned_item_installation.sql](20261204130552_planned_item_installation.md) | 교체형 물품의 설치 예정일. |
| [20261204130554_russian_interface.sql](20261204130554_russian_interface.md) | 화면 언어에 러시아어 허용. |

## 새 마이그레이션을 쓸 때
- 이미 적용된 파일은 고치지 않고 새 파일을 추가합니다.
- 새 테이블에는 RLS를 켜고 권한을 명시적으로 줍니다 (이 프로젝트는 자동 권한 부여가 꺼져 있음).
- mock 구현(`app/js/api.js`)이 흉내 내는 규칙이면 그쪽도 함께 고칩니다.
