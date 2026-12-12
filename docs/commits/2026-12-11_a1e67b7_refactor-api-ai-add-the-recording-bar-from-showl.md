---
title: 커밋 a1e67b7: refactor(api-ai): add the recording bar from showListening, leave the 
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit a1e67b7 (2026-12-11): refactor(api-ai): add the recording bar from showListening, leave the composer markup alone
event_date: 2026-12-11
related: [docs/commits/README.md, docs/pull-requests/pr-12.md]
---

# 커밋 a1e67b7: refactor(api-ai): add the recording bar from showListening, leave the 

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `a1e67b7` (85번째 / 전체 97개) |
| 날짜 | 2026-12-11 |
| 작성자 | Antonina Chibisova |
| 종류 | `refactor`, 범위 `api-ai` |
| 크기 | 파일 4개, +20줄 / -16줄 |
| 들어간 PR | #12 |

## 커밋 메시지 (원문)
```
refactor(api-ai): add the recording bar from showListening, leave the composer markup alone

The bar and the Stop button are put into the drawn screen (and again after
a redraw), so this branch no longer edits the composer template and merges
cleanly next to other work on the assistant screen.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 15 | 10 |
| `app/styles.css` | 수정 | 2 | 3 |
| `docs/implementation/2026-12-11_api-ai_voice-listens-through-pauses.md` | 수정 | 2 | 2 |
| `tests/e2e.py` | 수정 | 1 | 1 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `sendChat`, `voiceLang`, `toggleVoice`, `render`

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 문서가 함께 들어갔습니다: `docs/implementation/2026-12-11_api-ai_voice-listens-through-pauses.md`

## 앞뒤 커밋
- 이전: `da000bf` docs(platform): APK plan, name who asked
- 다음: `1322d6e` test(api-ai): keep the several-photos tests next to the other request and message tests
