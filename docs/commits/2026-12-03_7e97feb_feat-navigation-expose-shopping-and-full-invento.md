---
title: 커밋 7e97feb: feat(navigation): expose shopping and full inventory links
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Fact sheet for commit 7e97feb (2026-12-03): feat(navigation): expose shopping and full inventory links
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 7e97feb: feat(navigation): expose shopping and full inventory links

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `7e97feb` (19번째 / 전체 98개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `feat`, 범위 `navigation` |
| 크기 | 파일 4개, +14줄 / -8줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
feat(navigation): expose shopping and full inventory links
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 7 | 6 |
| `app/js/i18n.js` | 수정 | 3 | 1 |
| `app/styles.css` | 수정 | 3 | 0 |
| `tests/e2e.py` | 수정 | 1 | 1 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `SECTION_VIEW`, `vHome`, `vItems`, `vMore`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `viewAllInventory` | View all items | 전체 물품 보기 |
| `viewShopping` | View full list | 장보기 전체 보기 |
| `andMoreItems` | +{n} more | 외 {n}개 |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `f024418` feat(shopping): edit pending shopping items
- 다음: `854879e` fix(inventory): clarify duplicate item choices
