---
title: 장보기 목록: 항목 수정, 수량 조절, 재고와의 연결
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Reconstruction from commits 1cd8c04, f024418, 35960f6, 8c6622d of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-03
related: [docs/commits/2026-12-03_1cd8c04_fix-shopping-preserve-and-confirm-quantity-from.md, docs/commits/2026-12-03_f024418_feat-shopping-edit-pending-shopping-items.md, docs/commits/2026-12-03_35960f6_fix-shopping-keep-purchases-linked-to-matching-s.md, docs/commits/2026-12-04_8c6622d_feat-shopping-add-inline-quantity-controls.md]
---

# 장보기 목록: 항목 수정, 수량 조절, 재고와의 연결

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`1cd8c04`](../commits/2026-12-03_1cd8c04_fix-shopping-preserve-and-confirm-quantity-from.md) | fix(shopping): preserve and confirm quantity from inventory | 2 files changed, 42 insertions(+), 3 deletions(-) |
| [`f024418`](../commits/2026-12-03_f024418_feat-shopping-edit-pending-shopping-items.md) | feat(shopping): edit pending shopping items | 5 files changed, 41 insertions(+), 9 deletions(-) |
| [`35960f6`](../commits/2026-12-03_35960f6_fix-shopping-keep-purchases-linked-to-matching-s.md) | fix(shopping): keep purchases linked to matching stock | 2 files changed, 18 insertions(+), 8 deletions(-) |
| [`8c6622d`](../commits/2026-12-04_8c6622d_feat-shopping-add-inline-quantity-controls.md) | feat(shopping): add inline quantity controls | 7 files changed, 118 insertions(+), 11 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `fix(shopping): preserve and confirm quantity from inventory`: 물품에서 장보기로 넘길 때 수량을 유지하고 확인. 새 문구 "Edit shopping item", "Use up to two decimal places."
- `feat(shopping): edit pending shopping items`: 안 산 항목 수정. 새 문구 "Uncheck a purchase before editing it."
- `fix(shopping): keep purchases linked to matching stock`: 산 것이 맞는 재고 물품과 이어지게
- `feat(shopping): add inline quantity controls` (12/4, +118): 목록에서 바로 수량 +/-. 새 문구 "The shopping list changed. Try adjusting…"
- `api.js`의 `updatePendingShopping`, `removePendingShopping`이 이 묶음에서 쓰임

## 왜 그랬을까 (추정, 근거와 함께)
- "The shopping list changed" 문구와 `updatePendingShopping`의 "수량이 예상과 같을 때만" 조건은 가족이 동시에 고치는 경우를 염두에 둔 것으로 읽힘. 집 단위 공유(P-03의 룸메이트 사례)의 결과
- 소수 둘째 자리 제한은 DB의 `numeric(9,2)`와 맞춘 것
- 산 것만 수정을 막는 규칙("먼저 체크를 풀라")은 이미 재고에 반영된 구매를 뒤늦게 바꾸지 못하게 하려는 것으로 보임

## 작성자에게 물을 것
- 동시 수정 충돌을 실제로 겪어서 넣었는가, 미리 대비한 것인가
- 산 것으로 체크하면 재고 수량이 어떻게 변하는지의 정확한 규칙

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
