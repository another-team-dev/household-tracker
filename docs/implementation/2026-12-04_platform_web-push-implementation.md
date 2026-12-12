---
title: 웹 푸시: 구독, 예약 전송, 실제 키 적용
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Reconstruction from commits 7467a2c, bb6cec6, 805ffe9, c350dfc, 96c5a9b of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-04
related: [docs/commits/2026-12-03_7467a2c_feat-push-add-device-subscriptions-and-scheduled.md, docs/commits/2026-12-04_bb6cec6_feat-push-integrate-scheduled-device-notificatio.md, docs/commits/2026-12-04_805ffe9_chore-db-align-web-push-migrations-with-supabase.md, docs/commits/2026-12-04_c350dfc_chore-push-activate-the-production-vapid-public.md]
---

# 웹 푸시: 구독, 예약 전송, 실제 키 적용

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`7467a2c`](../commits/2026-12-03_7467a2c_feat-push-add-device-subscriptions-and-scheduled.md) | feat(push): add device subscriptions and scheduled delivery | 11 files changed, 326 insertions(+), 6 deletions(-) |
| [`bb6cec6`](../commits/2026-12-04_bb6cec6_feat-push-integrate-scheduled-device-notificatio.md) | feat(push): integrate scheduled device notifications | 13 files changed, 382 insertions(+), 8 deletions(-) |
| [`805ffe9`](../commits/2026-12-04_805ffe9_chore-db-align-web-push-migrations-with-supabase.md) | chore(db): align web push migrations with Supabase history | 2 files changed, 0 insertions(+), 0 deletions(-) |
| [`c350dfc`](../commits/2026-12-04_c350dfc_chore-push-activate-the-production-vapid-public.md) | chore(push): activate the production VAPID public key | 2 files changed, 4 insertions(+), 3 deletions(-) |
| [`96c5a9b`](../commits/2026-12-04_96c5a9b_chore-push-use-the-production-vapid-public-key.md) | chore(push): use the production VAPID public key | 1 file changed, 1 insertion(+), 1 deletion(-) |

## 무엇이 바뀌었나 (기록 그대로)
- 12/3 `feat(push): add device subscriptions and scheduled delivery`: 파일 11개, +326. `push.js`, `send-reminders`, `_shared/push.mjs`, 마이그레이션, `docs/web-push.md`가 새로 생김
- 12/4 `feat(push): integrate scheduled device notifications` (파일 13개, +382): 재디자인 브랜치와 합치는 커밋으로 보임. PR #5
- `chore(db): align web push migrations with Supabase history`: 마이그레이션 파일 이름(시각 번호)만 바꿈 (0줄 변경)
- `chore(push): activate / use the production VAPID public key`: 공개 키를 `config.js`에

## 왜 그랬을까 (추정, 근거와 함께)
- 11/30 회의 직후 Antonina의 "푸시가 빠졌다"에서 시작. 11/29 준비 문서의 계획(VAPID, Edge Function, 예약 작업, iPhone 안내)을 거의 그대로 따름
- 계획과 다른 점: `notifications` 테이블 대신 `push_deliveries` 장부와 `claim_push_reminders()`. 1분마다 겹쳐 도는 실행이 같은 알림을 두 번 보내지 않게 하려는 것(SQL 주석)
- 마이그레이션 번호를 맞춘 커밋은 Supabase에 먼저 적용한 시각과 파일 이름이 달라서 생긴 정리로 읽힘. 12/4 채팅에서 Supabase Owner 권한을 받은 직후

## 작성자에게 물을 것
- 잠긴 화면의 iPhone, Android에서 실제로 받았는가 (계획 4번)
- 공개 키 커밋이 두 번인 이유
- Cron 등록은 누가 언제 했는가 (저장소에 없음)

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
