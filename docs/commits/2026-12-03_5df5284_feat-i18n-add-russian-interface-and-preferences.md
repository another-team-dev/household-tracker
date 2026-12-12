---
title: 커밋 5df5284: feat(i18n): add Russian interface and preferences
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Fact sheet for commit 5df5284 (2026-12-03): feat(i18n): add Russian interface and preferences
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 5df5284: feat(i18n): add Russian interface and preferences

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `5df5284` (28번째 / 전체 98개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `feat`, 범위 `i18n` |
| 크기 | 파일 6개, +438줄 / -12줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
feat(i18n): add Russian interface and preferences
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 7 | 5 |
| `app/js/i18n-ru.js` | 새 파일 | 411 | 0 |
| `app/js/i18n.js` | 수정 | 14 | 5 |
| `app/styles.css` | 수정 | 1 | 0 |
| `app/sw.js` | 수정 | 2 | 2 |
| `supabase/migrations/20261203073000_russian_interface.sql` | 새 파일 | 3 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `h1`, `SECTION_VIEW`, `say`, `vMore`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `offline` | Offline | 오프라인 |

## 살펴볼 점
- DB 마이그레이션이 포함됩니다. 프런트엔드보다 먼저 Supabase에 적용해야 합니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `78d07b3` feat(assistant): add opt-in Gemini text chat with review
- 다음: `35960f6` fix(shopping): keep purchases linked to matching stock
