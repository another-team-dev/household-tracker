---
title: 커밋 6b64f00: fix(inventory): real deadline after Opened today, Home when reminders 
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Fact sheet for commit 6b64f00 (2026-12-11): fix(inventory): real deadline after Opened today, Home when reminders are put off, note for a past date, fresh files aft
event_date: 2026-12-11
related: [docs/commits/README.md, docs/pull-requests/pr-22.md]
---

# 커밋 6b64f00: fix(inventory): real deadline after Opened today, Home when reminders 

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `6b64f00` (93번째 / 전체 98개) |
| 날짜 | 2026-12-11 |
| 작성자 | Antonina Chibisova |
| 종류 | `fix`, 범위 `inventory` |
| 크기 | 파일 8개, +111줄 / -8줄 |
| 들어간 PR | #22 |

## 커밋 메시지 (원문)
```
fix(inventory): real deadline after Opened today, Home when reminders are put off, note for a past date, fresh files after a release

Found while testing the live site on 2026-12-11; none came from today's PRs.
- The message after 'Opened today' and the hint before opening use the earlier of the printed date and opening + N days.
- Home no longer says nothing is due while a due item is only put off.
- A package date in the past gets an amber note; Save is not blocked.
- The service worker asks the server for each file instead of the 10-minute browser store, so a release is not picked up half old, half new. Cache v27.
- 'opened today' instead of 'opened 0 days ago'.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 16 | 5 |
| `app/js/i18n-ru.js` | 수정 | 1 | 0 |
| `app/js/i18n.js` | 수정 | 1 | 0 |
| `app/styles.css` | 수정 | 2 | 0 |
| `app/sw.js` | 수정 | 5 | 3 |
| `docs/bugs/2026-12-11_inventory_live-test-small-bugs.md` | 새 파일 | 42 | 0 |
| `docs/tests/2026-12-11_platform_live-test-fixes-checklist.md` | 새 파일 | 25 | 0 |
| `tests/e2e.py` | 수정 | 19 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `today`, `meta`, `check`, `infoBtn`, `vItem`, `A`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `openedTodayNote` | opened today | 오늘 개봉 |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 문서가 함께 들어갔습니다: `docs/bugs/2026-12-11_inventory_live-test-small-bugs.md`, `docs/tests/2026-12-11_platform_live-test-fixes-checklist.md`

## 앞뒤 커밋
- 이전: `52cc691` chore(api-ai): use the same service worker cache version as the other open branch (v26)
- 다음: `844692f` docs(inventory): quote the past-date note as it is shown in the app
