---
title: 커밋 06f3c52: feat(platform): show the phone notification state on the reminder scre
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Fact sheet for commit 06f3c52 (2026-12-11): feat(platform): show the phone notification state on the reminder screens
event_date: 2026-12-11
related: [docs/commits/README.md, docs/pull-requests/pr-13.md]
---

# 커밋 06f3c52: feat(platform): show the phone notification state on the reminder scre

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `06f3c52` (71번째 / 전체 98개) |
| 날짜 | 2026-12-11 |
| 작성자 | Antonina Chibisova |
| 종류 | `feat`, 범위 `platform` |
| 크기 | 파일 6개, +20줄 / -3줄 |
| 들어간 PR | #13 |

## 커밋 메시지 (원문)
```
feat(platform): show the phone notification state on the reminder screens

Change reminders and the Reminders tab now say whether this device gets
push, with a Turn on button (or the reason and a link to Settings).
In usability session 2 the switch in Settings took three minutes to find.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 9 | 2 |
| `app/js/i18n-ru.js` | 수정 | 1 | 0 |
| `app/js/i18n.js` | 수정 | 1 | 0 |
| `app/styles.css` | 수정 | 5 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `tests/e2e.py` | 수정 | 3 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `vReminders`, `purchaseRow`, `pushSettings`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `pushIsOff` | Phone notifications are off on this device, so reminders show only inside the app. | 이 기기의 푸시 알림이 꺼져 있어서 알림이 앱 안에서만 보여요. |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `441070a` refactor(api-ai): create the camera input on demand, outside the composer markup
- 다음: `005c7ad` docs(platform): phone notification state on the reminder screens (implementation, test checklist)
