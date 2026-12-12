---
title: 3C 리뷰와 그 수정: 일관성, 명확성, 통제
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Reconstruction from commits 82ca8cc of what changed and the likely reasons, with open questions for the author.
event_date: 2026-11-29
related: [docs/commits/2026-11-29_82ca8cc_3c-review-language-switch-snooze-times-consisten.md]
---

# 3C 리뷰와 그 수정: 일관성, 명확성, 통제

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Antonina Chibisova** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`82ca8cc`](../commits/2026-11-29_82ca8cc_3c-review-language-switch-snooze-times-consisten.md) | 3C review: language switch, snooze times, consistent controls, Undo everywhere | 6 files changed, 224 insertions(+), 59 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `3C review: language switch, snooze times, consistent controls, Undo everywhere` (11/29)
- `docs/ux-3c-review.md`가 이 커밋에서 생김: 화면 15개를 폰 크기(390 × 844)로 캡처해 점검, 항목마다 "Fixed" 또는 "Kept"와 이유

## 왜 그랬을까 (추정, 근거와 함께)
- 11/30 파일럿 사용성 테스트 **전날**. 사람에게 보여 주기 전에 스스로 걸러낼 수 있는 문제(아이콘의 뜻이 화면마다 다름, 같은 동작에 이름이 넷)를 먼저 없앤 것으로 읽힘. 테스트 시간을 진짜 문제에 쓰기 위한 순서
- "Undo everywhere"는 C7의 규칙: 되살릴 수 있는 것은 바로 실행하고 되돌리기를 준다, 영구적인 것만 확인을 받는다. 이후 도우미의 "바로 저장 + 되돌리기"와 같은 원칙
- 사용성 테스트 대본이 결과를 "3C 리뷰와 같은 형식"으로 내기로 한 것으로 보아, 이 문서가 팀의 문제 기록 형식이 됨

## 작성자에게 물을 것
- 3C라는 틀의 출처 (수업 자료인가)
- 12/3 재디자인 뒤에 3C를 다시 점검했는가

## 작성자의 답 (Antonina, 2026-12-13)
- 3C라는 틀은 당시 참석한 학회에서 알게 된 것이고, UX 디자인에서 널리 쓰이는 방식입니다. 수업 자료는 아닙니다.
- 12/3 재디자인 뒤에는 3C를 다시 점검하지 않았습니다. **다시 점검해야 합니다** (남은 일).

## 이 문서를 고치는 법
Antonina이(가) 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
