---
title: 커밋 cac4cfa: fix(api-ai): assistant text box grows, keyboard stays away from the an
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit cac4cfa (2026-12-11): fix(api-ai): assistant text box grows, keyboard stays away from the answer on phones, recording can be cancelled and is 
event_date: 2026-12-11
related: [docs/commits/README.md, docs/pull-requests/pr-25.md]
---

# 커밋 cac4cfa: fix(api-ai): assistant text box grows, keyboard stays away from the an

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `cac4cfa` (96번째 / 전체 98개) |
| 날짜 | 2026-12-11 |
| 작성자 | Antonina Chibisova |
| 종류 | `fix`, 범위 `api-ai` |
| 크기 | 파일 8개, +150줄 / -21줄 |
| 들어간 PR | #25 |

## 커밋 메시지 (원문)
```
fix(api-ai): assistant text box grows, keyboard stays away from the answer on phones, recording can be cancelled and is no longer red, chat opens at its end
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 40 | 10 |
| `app/js/i18n-ru.js` | 수정 | 1 | 1 |
| `app/styles.css` | 수정 | 9 | 4 |
| `app/sw.js` | 수정 | 1 | 1 |
| `docs/bugs/2026-12-11_api-ai_keyboard-covers-the-answer.md` | 새 파일 | 29 | 0 |
| `docs/implementation/2026-12-11_api-ai_assistant-text-box-and-recording.md` | 새 파일 | 31 | 0 |
| `tests/e2e.py` | 수정 | 34 | 0 |
| `tests/pilot_e2e.py` | 수정 | 5 | 5 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `shrinkImage`, `sendChat`, `showListening`, `toggleVoice`, `render`, `A`

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 문서가 함께 들어갔습니다: `docs/bugs/2026-12-11_api-ai_keyboard-covers-the-answer.md`, `docs/implementation/2026-12-11_api-ai_assistant-text-box-and-recording.md`

## 앞뒤 커밋
- 이전: `da0587f` feat(api-ai): asked to remove a shopping entry, the assistant ticks it off (no deletion, nothing added to stock)
- 다음: `afdec72` docs(team): backfill the project record from the team chat, commit history and code
