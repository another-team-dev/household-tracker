---
title: 커밋 c8f685d: feat(api-ai): fix misheard speech by context and show the corrected se
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit c8f685d (2026-12-05): feat(api-ai): fix misheard speech by context and show the corrected sentence
event_date: 2026-12-05
related: [docs/commits/README.md, docs/pull-requests/pr-07.md]
---

# 커밋 c8f685d: feat(api-ai): fix misheard speech by context and show the corrected se

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `c8f685d` (54번째 / 전체 98개) |
| 날짜 | 2026-12-05 |
| 작성자 | Claude Code 세션 (커밋 작성자 이름이 Claude로 남음) |
| 종류 | `feat`, 범위 `api-ai` |
| 크기 | 파일 9개, +74줄 / -14줄 |
| 들어간 PR | #7 |

## 커밋 메시지 (원문)
```
feat(api-ai): fix misheard speech by context and show the corrected sentence
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 14 | 8 |
| `app/js/i18n.js` | 수정 | 1 | 0 |
| `app/styles.css` | 수정 | 1 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `docs/api/assistant.md` | 수정 | 4 | 0 |
| `docs/implementation/2026-12-03_api-ai_photo-voice-assistant.md` | 수정 | 7 | 0 |
| `supabase/functions/assistant/logic.js` | 수정 | 17 | 5 |
| `tests/assistant_logic.test.mjs` | 수정 | 22 | 0 |
| `tests/e2e.py` | 수정 | 7 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `aiError`, `attachPhoto`, `toggleVoice`
- `supabase/functions/assistant/logic.js`: `readRequest`, `extractJson`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `heardAs` | Heard as: {h} | 들린 그대로: {h} |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 문서가 함께 들어갔습니다: `docs/api/assistant.md`, `docs/implementation/2026-12-03_api-ai_photo-voice-assistant.md`

## 앞뒤 커밋
- 이전: `d3973f2` fix(api-ai): voice input gives feedback and understands Korean on an English screen
- 다음: `b091bac` docs(api-ai): record assistant checks on Supabase
