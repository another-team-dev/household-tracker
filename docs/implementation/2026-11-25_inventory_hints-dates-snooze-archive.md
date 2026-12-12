---
title: 새 앱 다듬기: 도움말, 날짜 형식, 나중에 알림, 보관함, 기본 알림
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Reconstruction from commits fb427a2, 7a534a1, 3917725, 08041d2 of what changed and the likely reasons, with open questions for the author.
event_date: 2026-11-25
related: [docs/commits/2026-11-25_fb427a2_field-hints-live-checks-date-formats-snooze-simp.md, docs/commits/2026-11-25_7a534a1_split-the-zero-quantity-clean-up-into-its-own-mi.md, docs/commits/2026-11-25_3917725_archive-reminder-defaults-with-scope-assistant-d.md, docs/commits/2026-11-25_08041d2_show-undo-on-an-assistant-answer-straight-away.md]
---

# 새 앱 다듬기: 도움말, 날짜 형식, 나중에 알림, 보관함, 기본 알림

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Antonina Chibisova** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`fb427a2`](../commits/2026-11-25_fb427a2_field-hints-live-checks-date-formats-snooze-simp.md) | Field hints, live checks, date formats, snooze, simpler reminders | 6 files changed, 346 insertions(+), 164 deletions(-) |
| [`7a534a1`](../commits/2026-11-25_7a534a1_split-the-zero-quantity-clean-up-into-its-own-mi.md) | Split the zero-quantity clean-up into its own migration | 2 files changed, 6 insertions(+), 5 deletions(-) |
| [`3917725`](../commits/2026-11-25_3917725_archive-reminder-defaults-with-scope-assistant-d.md) | Archive, reminder defaults with scope, assistant demo | 7 files changed, 241 insertions(+), 59 deletions(-) |
| [`08041d2`](../commits/2026-11-25_08041d2_show-undo-on-an-assistant-answer-straight-away.md) | Show Undo on an assistant answer straight away | 2 files changed, 4 insertions(+), 3 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `Field hints, live checks, date formats, snooze, simpler reminders`: 마이그레이션 `snooze_and_date_format`
- `Split the zero-quantity clean-up into its own migration`
- `Archive, reminder defaults with scope, assistant demo`: 마이그레이션 `archive_and_reminder_defaults`
- `Show Undo on an assistant answer straight away`

## 왜 그랬을까 (추정, 근거와 함께)
- "보관함"은 프로토타입 감사의 삭제 문제(I5 등)와 11/21 본인이 고친 "되돌리기·삭제 뒤 알림이 남는 문제"에서 온 것으로 읽힘. 지우는 대신 옮기고, 완전 삭제는 따로 확인
- 수량 0 정리를 별도 마이그레이션으로 나눈 것은 **자료를 바꾸는 작업과 구조를 바꾸는 작업을 분리**한 것. 주석: "아무것도 지우지 않는다"
- 날짜 형식을 사람마다 고르게 한 것은 팀의 언어 구성(한국어, 러시아어, 영어) 때문. SQL 주석의 예가 한국과 러시아
- "도우미 답에 바로 되돌리기"는 12/5 팀 결정(바로 저장 + 되돌리기)보다 열흘 앞선 같은 방향의 설계

## 작성자에게 물을 것
- "simpler reminders"가 무엇을 단순하게 했는가
- 도우미 시연은 프로토타입의 `chatDemo`를 옮긴 것인가

## 작성자의 답 (Antonina, 2026-12-13)
- "simpler reminders": 커밋 `fb427a2`의 메시지에 있습니다. 물품의 알림을 바로 고칠 수 있게 했고("다르게 설정" 단계를 없앰), 알림마다 "모든 물품의 기본으로 사용"을 두었습니다.
- 도우미 시연은 프로토타입의 `chatDemo`를 옮긴 것이 맞습니다. 화면에 아주 작은 수정만 했습니다.

## 이 문서를 고치는 법
Antonina이(가) 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
