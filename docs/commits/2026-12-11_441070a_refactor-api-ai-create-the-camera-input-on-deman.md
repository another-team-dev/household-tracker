---
title: 커밋 441070a: refactor(api-ai): create the camera input on demand, outside the compo
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit 441070a (2026-12-11): refactor(api-ai): create the camera input on demand, outside the composer markup
event_date: 2026-12-11
related: [docs/commits/README.md, docs/pull-requests/pr-11.md]
---

# 커밋 441070a: refactor(api-ai): create the camera input on demand, outside the compo

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `441070a` (70번째 / 전체 98개) |
| 날짜 | 2026-12-11 |
| 작성자 | Antonina Chibisova |
| 종류 | `refactor`, 범위 `api-ai` |
| 크기 | 파일 5개, +22줄 / -9줄 |
| 들어간 PR | #11 |

## 커밋 메시지 (원문)
```
refactor(api-ai): create the camera input on demand, outside the composer markup

Keeps the composer template and the shared change listener untouched, so
this branch merges cleanly next to other work on the assistant screen.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 15 | 3 |
| `docs/bugs/2026-12-11_api-ai_chrome-camera-gallery-only.md` | 수정 | 1 | 1 |
| `docs/implementation/2026-12-11_api-ai_camera-and-gallery-choice.md` | 수정 | 3 | 3 |
| `docs/tests/2026-12-11_api-ai_camera-and-gallery-checklist.md` | 수정 | 1 | 1 |
| `tests/e2e.py` | 수정 | 2 | 1 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `toggleVoice`, `A`, `saveItem`

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 문서가 함께 들어갔습니다: `docs/bugs/2026-12-11_api-ai_chrome-camera-gallery-only.md`, `docs/implementation/2026-12-11_api-ai_camera-and-gallery-choice.md`, `docs/tests/2026-12-11_api-ai_camera-and-gallery-checklist.md`

## 앞뒤 커밋
- 이전: `5f593a9` docs(api-ai): voice input with pauses (bug, decision, implementation, test checklist)
- 다음: `06f3c52` feat(platform): show the phone notification state on the reminder screens
