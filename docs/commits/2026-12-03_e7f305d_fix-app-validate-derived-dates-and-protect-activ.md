---
title: 커밋 e7f305d: fix(app): validate derived dates and protect active sessions
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Fact sheet for commit e7f305d (2026-12-03): fix(app): validate derived dates and protect active sessions
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 e7f305d: fix(app): validate derived dates and protect active sessions

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `e7f305d` (31번째 / 전체 97개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `fix`, 범위 `app` |
| 크기 | 파일 4개, +19줄 / -13줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
fix(app): validate derived dates and protect active sessions
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/api.js` | 수정 | 4 | 1 |
| `app/js/app.js` | 수정 | 12 | 11 |
| `app/js/i18n-ru.js` | 수정 | 1 | 0 |
| `app/js/i18n.js` | 수정 | 2 | 1 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `vAlerts`, `vAssistant`, `A`, `saveItem`
- `app/js/api.js`: `mockApi`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `assistantMockNote` | Local test: replies are simulated on this device. | 로컬 테스트에서는 이 기기에서 테스트 답변을 보여줘요. |
| `assistantLiveNote` | Typed messages and relevant inventory details are shared with Gemini to answer you. | 답변을 위해 입력 메시지와 관련 재고 정보가 Gemini에 전달돼요. |

## 살펴볼 점
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `35960f6` fix(shopping): keep purchases linked to matching stock
- 다음: `49f9fe7` fix(pwa): limit offline fallbacks to app navigation
