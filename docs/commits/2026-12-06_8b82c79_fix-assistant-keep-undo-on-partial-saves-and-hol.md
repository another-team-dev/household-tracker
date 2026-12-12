---
title: 커밋 8b82c79: fix(assistant): keep undo on partial saves and hold uncertain dates
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit 8b82c79 (2026-12-06): fix(assistant): keep undo on partial saves and hold uncertain dates
event_date: 2026-12-06
related: [docs/commits/README.md]
---

# 커밋 8b82c79: fix(assistant): keep undo on partial saves and hold uncertain dates

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `8b82c79` (60번째 / 전체 97개) |
| 날짜 | 2026-12-06 |
| 작성자 | Beomsoon Park |
| 종류 | `fix`, 범위 `assistant` |
| 크기 | 파일 5개, +159줄 / -42줄 |

## 커밋 메시지 (원문)
```
fix(assistant): keep undo on partial saves and hold uncertain dates
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 112 | 32 |
| `app/js/i18n-ru.js` | 수정 | 3 | 0 |
| `app/js/i18n.js` | 수정 | 3 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `tests/e2e.py` | 수정 | 40 | 9 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `ensureCat`, `catNamed`, `askAI`, `vAssistant`, `A`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `aiSavePartial` | Some changes were saved before an error occurred. Tap Undo to reverse the saved changes. | 오류가 나기 전에 일부 변경 사항이 저장됐어요. 되돌리기를 누르면 저장된 변경 사항을 취소할 수 있어요. |
| `aiAskDate` | What date should I record for {name}? | {name}에 어떤 날짜를 기록할까요? |
| `aiDatesHeld` | I’ll wait for your answer before saving dates for {names}. | {names}의 날짜는 답을 받은 뒤 저장할게요. |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `dcc4989` feat(api-ai): turn on the assistant in the public app
- 다음: `937fe42` fix(api-ai): explain AI service usage limits and timeouts
