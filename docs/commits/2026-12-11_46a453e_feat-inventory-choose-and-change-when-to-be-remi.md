---
title: 커밋 46a453e: feat(inventory): choose and change when to be reminded to buy
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Fact sheet for commit 46a453e (2026-12-11): feat(inventory): choose and change when to be reminded to buy
event_date: 2026-12-11
related: [docs/commits/README.md, docs/pull-requests/pr-20.md]
---

# 커밋 46a453e: feat(inventory): choose and change when to be reminded to buy

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `46a453e` (89번째 / 전체 97개) |
| 날짜 | 2026-12-11 |
| 작성자 | Antonina Chibisova |
| 종류 | `feat`, 범위 `inventory` |
| 크기 | 파일 5개, +27줄 / -4줄 |
| 들어간 PR | #20 |

## 커밋 메시지 (원문)
```
feat(inventory): choose and change when to be reminded to buy

The shopping entry dialog gets a date and time under the reminder
checkbox. It was fixed at tomorrow 09:00 and could not be changed, which a
usability participant ran into.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 8 | 3 |
| `app/js/i18n-ru.js` | 수정 | 1 | 0 |
| `app/js/i18n.js` | 수정 | 1 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `tests/e2e.py` | 수정 | 16 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `shopDialog`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `purchaseRemind` | Remind me to buy it | 구매 알림 받기 |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `eb5f37c` docs(platform): daily log wording
- 다음: `203ee25` docs(inventory): reminder time of a shopping entry (implementation, test checklist)
