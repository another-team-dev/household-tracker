---
title: 커밋 233b45a: fix(household): explain the owner-only rename rule
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Fact sheet for commit 233b45a (2026-12-03): fix(household): explain the owner-only rename rule
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 233b45a: fix(household): explain the owner-only rename rule

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `233b45a` (24번째 / 전체 98개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `fix`, 범위 `household` |
| 크기 | 파일 3개, +14줄 / -7줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
fix(household): explain the owner-only rename rule
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/api.js` | 수정 | 11 | 5 |
| `app/js/app.js` | 수정 | 2 | 2 |
| `app/js/i18n.js` | 수정 | 1 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `vMore`, `A`
- `app/js/api.js`: `supabaseApi`, `mockApi`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `ownerOnlyRename` | Only the home owner can change its name. | 집을 만든 사람만 이름을 바꿀 수 있어요. |

## 살펴볼 점
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `b83df9a` feat(inventory): schedule replacement from planned installation
- 다음: `7467a2c` feat(push): add device subscriptions and scheduled delivery
