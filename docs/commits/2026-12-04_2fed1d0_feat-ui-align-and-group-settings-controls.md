---
title: 커밋 2fed1d0: feat(ui): align and group settings controls
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Fact sheet for commit 2fed1d0 (2026-12-04): feat(ui): align and group settings controls
event_date: 2026-12-04
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 2fed1d0: feat(ui): align and group settings controls

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `2fed1d0` (42번째 / 전체 98개) |
| 날짜 | 2026-12-04 |
| 작성자 | Beomsoon Park |
| 종류 | `feat`, 범위 `ui` |
| 크기 | 파일 7개, +88줄 / -30줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
feat(ui): align and group settings controls
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 45 | 14 |
| `app/js/i18n-ru.js` | 수정 | 5 | 7 |
| `app/js/i18n.js` | 수정 | 2 | 4 |
| `app/styles.css` | 수정 | 22 | 2 |
| `app/sw.js` | 수정 | 1 | 1 |
| `docs/web-push.md` | 수정 | 1 | 1 |
| `tests/pilot_e2e.py` | 수정 | 12 | 1 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `ICONS`, `DEMO`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `guestMode` | guest mode | 게스트 모드 |
| `secLists` | Lists | 목록 |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 문서가 함께 들어갔습니다: `docs/web-push.md`

## 앞뒤 커밋
- 이전: `14371b4` feat(api-ai): connect the assistant to a real AI service (photo, voice, text)
- 다음: `bb6cec6` feat(push): integrate scheduled device notifications
