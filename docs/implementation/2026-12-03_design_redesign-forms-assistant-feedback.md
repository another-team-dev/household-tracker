---
title: 재디자인 3: 양식, 도우미, 알림 띠
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Reconstruction from commits 8f8b356 of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-03
related: [docs/commits/2026-12-03_8f8b356_feat-ui-restyle-forms-assistant-and-feedback.md]
---

# 재디자인 3: 양식, 도우미, 알림 띠

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`8f8b356`](../commits/2026-12-03_8f8b356_feat-ui-restyle-forms-assistant-and-feedback.md) | feat(ui): restyle forms, assistant and feedback | 3 files changed, 164 insertions(+), 47 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `feat(ui): restyle forms, assistant and feedback` (파일 3개, +164/-47)
- 새 문구 "Inventory overview"
- 양식, 도우미 화면, 피드백(알림 띠·대화 상자)의 스타일을 한 번에 바꿈

## 왜 그랬을까 (추정, 근거와 함께)
- 재디자인의 세 번째 큰 덩어리. 공통 바탕 → 첫 화면·홈 → 양식·도우미 순서로 바깥에서 안으로 들어간 것으로 보임
- 프로토타입 감사 R4("물품 양식이 15개 칸을 한꺼번에 보여 준다")에 대한 답은 11/25의 새 앱에서 이미 "자세히" 접기로 들어가 있었고, 이 커밋은 모양을 다듬은 것으로 읽힘

## 작성자에게 물을 것
- 양식의 칸 순서나 필수 여부가 바뀌었는가 (11/29 문서: "필수 칸은 사용성 테스트 뒤 팀 결정")
- 2회차 6번(날짜 칸 혼동), 9번((i) 도움말이 안 보임)과 이 스타일의 관계

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
