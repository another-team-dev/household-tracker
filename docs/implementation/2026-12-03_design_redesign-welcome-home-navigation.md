---
title: 재디자인 2: 첫 화면, 홈, 목록으로 가는 길
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Reconstruction from commits a4b15cc, 7e97feb, 7f29446, 139232b of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-03
related: [docs/commits/2026-12-03_a4b15cc_feat-ui-redesign-welcome-home-and-inventory-navi.md, docs/commits/2026-12-03_7e97feb_feat-navigation-expose-shopping-and-full-invento.md, docs/commits/2026-12-03_7f29446_fix-ui-emphasize-the-full-inventory-action-on-ho.md, docs/commits/2026-12-03_139232b_fix-ui-keep-navigation-labels-inside-small-scree.md]
---

# 재디자인 2: 첫 화면, 홈, 목록으로 가는 길

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`a4b15cc`](../commits/2026-12-03_a4b15cc_feat-ui-redesign-welcome-home-and-inventory-navi.md) | feat(ui): redesign welcome, home and inventory navigation | 3 files changed, 95 insertions(+), 27 deletions(-) |
| [`7e97feb`](../commits/2026-12-03_7e97feb_feat-navigation-expose-shopping-and-full-invento.md) | feat(navigation): expose shopping and full inventory links | 4 files changed, 14 insertions(+), 8 deletions(-) |
| [`7f29446`](../commits/2026-12-03_7f29446_fix-ui-emphasize-the-full-inventory-action-on-ho.md) | fix(ui): emphasize the full inventory action on Home | 2 files changed, 3 insertions(+), 3 deletions(-) |
| [`139232b`](../commits/2026-12-03_139232b_fix-ui-keep-navigation-labels-inside-small-scree.md) | fix(ui): keep navigation labels inside small-screen buttons | 2 files changed, 12 insertions(+) |

## 무엇이 바뀌었나 (기록 그대로)
- `feat(ui): redesign welcome, home and inventory navigation` (+95/-27)
- `feat(navigation): expose shopping and full inventory links`: 새 문구 "View all items", "View full list", "+{n} more"
- `fix(ui): emphasize the full inventory action on Home` (3줄)
- `fix(ui): keep navigation labels inside small-screen buttons`: 작은 화면에서 탭 이름이 버튼 밖으로 나가지 않게
- mock 모드 안내 문구 "Preview data resets when you reload." 추가

## 왜 그랬을까 (추정, 근거와 함께)
- 11/30 파일럿 1번 발견과 직접 대응: 참여자가 "전체 물품" 타일을 목록으로 가는 길로 보지 않고 요약으로 읽어, 이미 있는 물품을 놓쳤음. "View all items" 링크 추가와 그 뒤의 "강조" 수정이 같은 문제를 두 번에 걸쳐 다룸
- "+{n} more"는 홈의 구역이 일부만 보여 준다는 것을 알리는 문구. 프로토타입 감사 R1(홈에 위 5개만 보여 물품이 사라진 것처럼 보임)과 같은 종류의 문제에 대한 답으로 읽힘

## 작성자에게 물을 것
- 홈에 구역마다 몇 개를 보여 주는가의 기준
- 2회차 테스트에서 이 문제가 다시 나오지 않았는지 (결과 글에는 없음)

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
