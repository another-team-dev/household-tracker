---
title: 같은 이름의 물품: 기존 것 열기 또는 따로 추가
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Reconstruction from commits 854879e of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-03
related: [docs/commits/2026-12-03_854879e_fix-inventory-clarify-duplicate-item-choices.md]
---

# 같은 이름의 물품: 기존 것 열기 또는 따로 추가

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`854879e`](../commits/2026-12-03_854879e_fix-inventory-clarify-duplicate-item-choices.md) | fix(inventory): clarify duplicate item choices | 2 files changed, 14 insertions(+), 7 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `fix(inventory): clarify duplicate item choices` (파일 2개, +14/-7)
- 새 문구: "“{name}” is already in your inventory", "Open an existing item, or add a separate one…", "Open existing · {category} · {quantity}", "Add as a separate item"

## 왜 그랬을까 (추정, 근거와 함께)
- 근거가 세 곳에서 겹침: (1) 11/29 문서 "인터뷰한 14명 중 6명이 이미 가진 것을 샀다", (2) 11/25 Antonina의 질문 "같은 우유 두 개의 기한이 다르면?" (3) 11/30 파일럿에서 참여자가 정수 필터를 두 번 만듦
- 메시지가 "fix … clarify"인 것으로 보아 중복 확인 자체는 그전에도 있었고, 이 커밋은 **선택지를 분명히** 한 것. 막지 않고 "따로 추가"를 허용한 것은 프로토타입 감사 I4("같은 이름이면 날짜가 달라도 무조건 중복")를 피한 설계로 읽힘

## 작성자에게 물을 것
- 이름 비교의 기준(대소문자, 공백, 분류). `normalizeName` 함수가 있음
- 도우미가 추가할 때도 같은 확인을 하는가. 사용성 대본 T10의 "진통제가 이미 있다는 것을 알아채는가"와 관련

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
