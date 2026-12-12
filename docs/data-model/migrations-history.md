---
title: 스키마 변경 기록: 마이그레이션 9개
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: What each of the nine SQL migrations added, in order, and which feature or finding it served.
related: [docs/data-model/README.md, docs/bugs/2026-12-05_api-ai_db-push-local-stack-and-history.md]
---

# 스키마 변경 기록: 마이그레이션 9개

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

`supabase/migrations/`의 파일을 시간순으로 정리했습니다.

## 11/25: 새 앱의 바탕 (Antonina)
| 파일 | 내용 |
|---|---|
| `20261125000001_core_schema.sql` (416줄) | 테이블 9개, 트리거, DB 함수 6개, RLS 정책, 권한. 첫 줄: "Apps Script에서 벗어나는 1단계" |
| `…000002_user_settings.sql` | 사용자별 설정(홈 구성, 언어). 알림 기준(`anchor`)의 뜻을 열 설명으로 못박음: "앱과 전송 함수가 같은 뜻으로 쓰도록" |
| `…000003_snooze_and_date_format.sql` | "나중에 알림"(`items.snoozed_until`), 날짜 형식 |
| `…000004_archive_and_reminder_defaults.sql` | 보관함, 기본 알림의 연결(`template_id`)과 적용 시점(`applies_from`). **기존에 수량 0으로 남은 물품을 보관함으로 옮김, 아무것도 지우지 않음** |

## 12/3: 실제 AI (Beomsoon의 Gemini 글 채팅 → Jihan의 POSTECH 연결에서 계속 사용)
| 파일 | 내용 |
|---|---|
| `20261203072919_assistant_request_budget.sql` | 도우미 하루 사용량 테이블과 예약 함수 (1인 12회, 전체 100회) |

## 12/4: 재디자인과 웹 푸시 (Beomsoon)
| 파일 | 내용 | 연결된 발견 |
|---|---|---|
| `20261204083116_shopping_purchase_reminders.sql` | 장보기 항목의 구매 알림 시각 | 파일럿 3번 |
| `20261204083117_web_push_delivery.sql` | 전송 장부, `claim_push_reminders()` | 11/30 "푸시가 빠졌다" |
| `20261204130552_planned_item_installation.sql` | 설치 예정일 | 파일럿 4번 |
| `20261204130554_russian_interface.sql` | 언어에 `ru` 허용 | |

## 적용하면서 있었던 일
- 12/4 커밋 `chore(db): align web push migrations with Supabase history`, `chore(db): align redesign migrations with production`: 파일의 시각 번호를 실제 DB에 적용된 기록과 맞추는 작업
- 12/5 Jihan: `db push`가 로컬 Docker를 찾고 원격 기록이 맞지 않는 문제 → 사용량 테이블은 SQL 편집기로 적용 (기존 문서 `docs/bugs/2026-12-05_api-ai_db-push-local-stack-and-history.md`, `docs/decisions/2026-12-05_api-ai_budget-migration-via-sql-editor.md`)

## 규칙 (README)
SQL 마이그레이션을 Supabase에 먼저 적용한 뒤 프런트엔드를 GitHub Pages에 올립니다. 순서가 바뀌면 새 화면이 없는 열을 찾다 실패합니다.

## 다음 마이그레이션 후보
- Google 로그인 자체는 스키마 변경이 필요 없음 (Supabase Auth 설정)
- 발표 당일을 위한 도우미 전체 한도 조정
- 쓰지 않는 `notifications` 테이블 정리
