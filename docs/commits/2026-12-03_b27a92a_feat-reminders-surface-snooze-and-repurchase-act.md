---
title: 커밋 b27a92a: feat(reminders): surface snooze and repurchase actions
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Fact sheet for commit b27a92a (2026-12-03): feat(reminders): surface snooze and repurchase actions
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 b27a92a: feat(reminders): surface snooze and repurchase actions

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `b27a92a` (23번째 / 전체 97개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `feat`, 범위 `reminders` |
| 크기 | 파일 3개, +60줄 / -9줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
feat(reminders): surface snooze and repurchase actions
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 51 | 8 |
| `app/js/i18n.js` | 수정 | 8 | 0 |
| `tests/e2e.py` | 수정 | 1 | 1 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `info`, `archiveItem`, `card`, `shopDialog`, `vItem`, `fireText`, `vMore`, `A`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `purchaseReminders` | Shopping reminders | 구매 알림 |
| `plannedPurchases` | Upcoming shopping reminders | 예정된 구매 알림 |
| `purchaseReminderAt` | Buy at {d} | {d}에 구매 알림 |
| `purchaseScheduled` | Shopping reminder saved. | 구매 알림을 저장했어요. |
| `buyTomorrow` | Remind me to buy tomorrow at 09:00 | 내일 오전 9시에 구매 알림 |
| `rebuyTitle` | Buy “{name}” again? | “{name}”을(를) 다시 살까요? |
| `openShopping` | Open shopping list | 장보기 목록 열기 |
| `skip` | Skip | 건너뛰기 |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `8c8a97a` feat(reminders): separate expiry snooze from repurchase reminders
- 다음: `b83df9a` feat(inventory): schedule replacement from planned installation
