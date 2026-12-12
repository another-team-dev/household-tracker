---
title: 도우미: 일부만 저장됐을 때의 되돌리기, 확실하지 않은 날짜 붙잡기
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Reconstruction from commits 8b82c79 of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-06
related: [docs/commits/2026-12-06_8b82c79_fix-assistant-keep-undo-on-partial-saves-and-hol.md]
---

# 도우미: 일부만 저장됐을 때의 되돌리기, 확실하지 않은 날짜 붙잡기

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`8b82c79`](../commits/2026-12-06_8b82c79_fix-assistant-keep-undo-on-partial-saves-and-hol.md) | fix(assistant): keep undo on partial saves and hold uncertain dates | 5 files changed, 159 insertions(+), 42 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `fix(assistant): keep undo on partial saves and hold uncertain dates` (파일 5개, +159/-42)
- 새 문구: "Some changes were saved before an error…", "What date should I record for {name}?", "I’ll wait for your answer before saving…"
- `app.js`의 `holdAssistantDates`가 이 기능

## 왜 그랬을까 (추정, 근거와 함께)
- 12/4 Jihan의 관찰과 대응: 연도 없는 날짜를 찍었더니 AI가 2027년으로 읽음. Antonina: "이런 것은 물어봐 주면 좋겠다. '날짜가 보이는데 전부는 아니다'처럼"
- 12/5 팀 결정 "바로 저장 + 되돌리기"의 약점(틀린 것이 바로 들어감)을 보완: 확실하지 않은 날짜만은 저장하지 않고 묻는다
- 여러 변경 중 일부만 저장되고 오류가 났을 때 되돌리기가 사라지지 않게 한 것은 "바로 저장" 방식에서 꼭 필요한 안전장치

## 작성자에게 물을 것
- "확실하지 않다"를 무엇으로 판단하는가 (모델의 `confidence` 값인가)
- Jihan의 영역(api-ai)의 코드를 Beomsoon이 고친 경위. 12/5의 "병합 뒤 검토" 약속과 관련된 것으로 보임

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
