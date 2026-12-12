---
title: "나중에 알림"과 구매 알림을 나누고 눈에 띄게
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Reconstruction from commits 8c8a97a, b27a92a of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-03
related: [docs/commits/2026-12-03_8c8a97a_feat-reminders-separate-expiry-snooze-from-repur.md, docs/commits/2026-12-03_b27a92a_feat-reminders-surface-snooze-and-repurchase-act.md]
---

# "나중에 알림"과 구매 알림을 나누고 눈에 띄게

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`8c8a97a`](../commits/2026-12-03_8c8a97a_feat-reminders-separate-expiry-snooze-from-repur.md) | feat(reminders): separate expiry snooze from repurchase reminders | 1 file changed, 5 insertions(+) |
| [`b27a92a`](../commits/2026-12-03_b27a92a_feat-reminders-surface-snooze-and-repurchase-act.md) | feat(reminders): surface snooze and repurchase actions | 3 files changed, 60 insertions(+), 9 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `feat(reminders): separate expiry snooze from repurchase reminders`: 마이그레이션 한 개(5줄), `shopping_entries.purchase_remind_at`
- `feat(reminders): surface snooze and repurchase actions` (+60/-9)
- 새 문구: "Shopping reminders", "Upcoming shopping reminders", "Buy at {d}", "Shopping reminder saved.", "Remind me to buy tomorrow at 09:00"

## 왜 그랬을까 (추정, 근거와 함께)
- 11/30 파일럿 3번과 직접 대응: 참여자가 "내일 사라고 알려 줘"를 원했는데 "나중에 알림"을 못 찾고 약을 "다 씀"으로 처리해 알림을 잃음. "Remind me to buy tomorrow at 09:00"이 그 요구의 문장 그대로
- 기한 알림을 미루는 것과 사라고 알리는 것을 **다른 것으로 나눈** 것이 핵심. SQL 주석: "일회성 알림은 재고가 아니라 장보기 항목에 속한다". 다 써서 보관함으로 간 물품에는 기한 알림을 걸 수 없기 때문으로 읽힘

## 작성자에게 물을 것
- 2회차에서 "나중에 알림"을 **또** 못 찾음. 이 수정으로 무엇이 나아졌고 무엇이 그대로였는가
- Antonina가 제안한 "다 쓰면 장보기에 추가할지 묻는 팝업"이 이 구현인가

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
