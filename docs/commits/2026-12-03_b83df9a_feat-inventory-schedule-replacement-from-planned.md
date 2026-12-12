---
title: 커밋 b83df9a: feat(inventory): schedule replacement from planned installation
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Fact sheet for commit b83df9a (2026-12-03): feat(inventory): schedule replacement from planned installation
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 b83df9a: feat(inventory): schedule replacement from planned installation

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `b83df9a` (23번째 / 전체 98개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `feat`, 범위 `inventory` |
| 크기 | 파일 3개, +28줄 / -6줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
feat(inventory): schedule replacement from planned installation
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 21 | 6 |
| `app/js/i18n.js` | 수정 | 3 | 0 |
| `supabase/migrations/20261203072714_planned_item_installation.sql` | 새 파일 | 4 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `vItem`, `vEdit`, `A`, `saveItem`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `plannedInstall` | Planned installation date | 설치 예정일 |
| `tipInstall` | For a filter or other replacement item. The next replacement is calculated from this date  | 필터처럼 교체가 필요한 물품에 사용해요. 이 날짜에서 교체 주기만큼 지난 날을 교체 예정일로 기록해요. |
| `installNeedsInterval` | Enter the replacement interval to use a planned installation date. | 설치 예정일을 사용하려면 교체 주기를 입력해 주세요. |

## 살펴볼 점
- DB 마이그레이션이 포함됩니다. 프런트엔드보다 먼저 Supabase에 적용해야 합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `b27a92a` feat(reminders): surface snooze and repurchase actions
- 다음: `233b45a` fix(household): explain the owner-only rename rule
