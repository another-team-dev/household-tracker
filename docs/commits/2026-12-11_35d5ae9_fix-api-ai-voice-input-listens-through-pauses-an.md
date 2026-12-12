---
title: 커밋 35d5ae9: fix(api-ai): voice input listens through pauses and shows that it is r
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit 35d5ae9 (2026-12-11): fix(api-ai): voice input listens through pauses and shows that it is recording
event_date: 2026-12-11
related: [docs/commits/README.md, docs/pull-requests/pr-12.md]
---

# 커밋 35d5ae9: fix(api-ai): voice input listens through pauses and shows that it is r

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `35d5ae9` (68번째 / 전체 98개) |
| 날짜 | 2026-12-11 |
| 작성자 | Antonina Chibisova |
| 종류 | `fix`, 범위 `api-ai` |
| 크기 | 파일 6개, +83줄 / -24줄 |
| 들어간 PR | #12 |

## 커밋 메시지 (원문)
```
fix(api-ai): voice input listens through pauses and shows that it is recording

Recognition ended at the first pause and sent half a sentence (usability
session 2). It now starts again at pauses and sends after 4 s of silence,
a tap on the red Stop button, or 60 s. A recording bar with a pulsing dot
and a clock replaces the colour-only cue.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 42 | 13 |
| `app/js/i18n-ru.js` | 수정 | 2 | 1 |
| `app/js/i18n.js` | 수정 | 2 | 1 |
| `app/styles.css` | 수정 | 17 | 1 |
| `app/sw.js` | 수정 | 1 | 1 |
| `tests/e2e.py` | 수정 | 19 | 7 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `archiveItem`, `sendChat`, `toggleVoice`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `voiceStart` | Listening ({l}). Take your time: it is sent after a few seconds of silence, or tap the red | 듣고 있어요 ({l}). 천천히 말씀하세요. 몇 초 동안 조용하면 자동으로 보내요. 바로 끝내려면 빨간 버튼을 누르세요. |
| `voiceRec` | Recording… pauses are fine | 녹음 중… 잠깐 멈춰도 괜찮아요 |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `892cff2` docs(api-ai): camera and gallery choice (bug, implementation, test checklist)
- 다음: `5f593a9` docs(api-ai): voice input with pauses (bug, decision, implementation, test checklist)
