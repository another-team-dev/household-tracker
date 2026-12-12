---
title: 커밋 49f9fe7: fix(pwa): limit offline fallbacks to app navigation
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Fact sheet for commit 49f9fe7 (2026-12-03): fix(pwa): limit offline fallbacks to app navigation
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 49f9fe7: fix(pwa): limit offline fallbacks to app navigation

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `49f9fe7` (32번째 / 전체 97개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `fix`, 범위 `pwa` |
| 크기 | 파일 1개, +13줄 / -3줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
fix(pwa): limit offline fallbacks to app navigation
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/sw.js` | 수정 | 13 | 3 |

## 살펴볼 점
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `e7f305d` fix(app): validate derived dates and protect active sessions
- 다음: `f700999` fix(household): preserve home ID typed after signing out
