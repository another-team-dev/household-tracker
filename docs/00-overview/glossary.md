---
title: 용어집
date: 2026-12-12
author: Namheon Kim
area: team
type: guide
status: final
summary_en: Glossary of terms used across the documents and the code.
related: [docs/data-model/items.md]
---

# 용어집

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

| 용어 | 뜻 | 코드에서 |
|---|---|---|
| 집 (household, home) | 물품 목록을 함께 쓰는 단위. 한 사람은 최대 5개 집에 속할 수 있고, 한 집은 최대 12명 | `households` |
| 집 ID (home ID) | 다른 기기나 가족이 같은 집에 들어올 때 쓰는 18자 코드 | `households.join_code` |
| 게스트 | 계정 없이 시작한 사용자. Supabase 익명 로그인 | `signInAnonymously()` |
| 물품 (item) | 관리 대상 하나 | `items` |
| 날짜 종류 | 소비기한(Use by), 품질유지기한(Best before), 유통기한(Sell by), 교체 예정일(Replace by), 없음 | `items.date_type` |
| 표시 날짜 | 포장에 인쇄된 날짜 또는 계획한 교체일 | `items.printed_date` |
| 개봉 후 사용 기간 | "개봉 후 N일 이내 사용" | `items.after_opening_days` |
| 기한 (due date) | 표시 날짜와 "개봉일 + 개봉 후 기간" 중 이른 날. DB가 자동 계산 | `items.due_date` |
| 알림 규칙 | 언제 알릴지. 물품 전용 또는 집 기본값 | `reminder_rules` |
| 기본 알림 (template) | `item_id`가 비어 있는 집 전체용 규칙 | `reminder_rules.item_id is null` |
| 나중에 알림 (snooze) | 정한 시각까지 알림 목록에서 숨김 | `items.snoozed_until` |
| 보관함 (archive) | 다 쓰거나 버린 물품을 지우지 않고 옮겨 두는 곳 | `items.archived_at` |
| 장보기 목록 | 살 것 목록. 물품과 연결될 수 있음 | `shopping_entries` |
| 도우미 (assistant) | 사진·음성·글을 받아 물품을 추가·수정하는 AI | `supabase/functions/assistant` |
| 되돌리기 (Undo) | 방금 한 변경 취소. 도우미가 저장한 것도 포함 | `app.js`의 toast |
| mock 모드 | 주소에 `?mock`. DB 없이 메모리에서만 동작 | `api.js`의 `mockApi()` |
| 3C 리뷰 | Consistency, Clarity, Control 기준 화면 점검 | `docs/ux-3c-review.md` |
| UT | Usability Test, 사용성 테스트 | `docs/research` |
| PLMS | 과제를 제출하는 학교 시스템 | |
