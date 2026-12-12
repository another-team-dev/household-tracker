---
title: 커밋 0601d48: feat(ui): unify tab selection and expose settings
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Fact sheet for commit 0601d48 (2026-12-03): feat(ui): unify tab selection and expose settings
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 0601d48: feat(ui): unify tab selection and expose settings

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `0601d48` (40번째 / 전체 98개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `feat`, 범위 `ui` |
| 크기 | 파일 7개, +72줄 / -39줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
feat(ui): unify tab selection and expose settings
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 8 | 8 |
| `app/js/i18n-ru.js` | 수정 | 2 | 2 |
| `app/js/i18n.js` | 수정 | 3 | 3 |
| `app/styles.css` | 수정 | 13 | 13 |
| `app/sw.js` | 수정 | 1 | 1 |
| `tests/e2e.py` | 수정 | 2 | 2 |
| `tests/pilot_e2e.py` | 수정 | 43 | 10 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `archiveItem`, `empty`, `vWelcome`, `SECTION_VIEW`, `vItems`, `field`, `vAssistant`, `pushSettings`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `home` | Home | 홈 |
| `inAppNotice` | Check expiry and shopping reminders here. Phone notifications are managed in Settings. | 기한과 구매 알림을 여기서 확인해요. 기기 알림은 설정에서 관리할 수 있어요. |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `703136b` fix(ui): keep the home ID help toggle stable while typing
- 다음: `14371b4` feat(api-ai): connect the assistant to a real AI service (photo, voice, text)
