---
title: 커밋 854879e: fix(inventory): clarify duplicate item choices
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Fact sheet for commit 854879e (2026-12-03): fix(inventory): clarify duplicate item choices
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 854879e: fix(inventory): clarify duplicate item choices

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `854879e` (20번째 / 전체 98개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `fix`, 범위 `inventory` |
| 크기 | 파일 2개, +14줄 / -7줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
fix(inventory): clarify duplicate item choices
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 10 | 6 |
| `app/js/i18n.js` | 수정 | 4 | 1 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `ask`, `saveItem`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `duplicateTitle` | “{name}” is already in your inventory | “{name}”이(가) 이미 있어요 |
| `duplicateChoices` | Open an existing item, or add a separate one if it is a different batch. | 기존 물품을 열거나, 별도로 관리할 물품이면 새로 추가해 주세요. |
| `openMatch` | Open existing · {category} · {quantity} · {date} | 기존 물품 열기 · {category} · {quantity} · {date} |
| `addSeparate` | Add as a separate item | 새 물품으로 추가 |

## 살펴볼 점
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `7e97feb` feat(navigation): expose shopping and full inventory links
- 다음: `8c8a97a` feat(reminders): separate expiry snooze from repurchase reminders
