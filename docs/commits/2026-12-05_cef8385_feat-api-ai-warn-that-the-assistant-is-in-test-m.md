---
title: 커밋 cef8385: feat(api-ai): warn that the assistant is in test mode
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit cef8385 (2026-12-05): feat(api-ai): warn that the assistant is in test mode
event_date: 2026-12-05
related: [docs/commits/README.md, docs/pull-requests/pr-07.md]
---

# 커밋 cef8385: feat(api-ai): warn that the assistant is in test mode

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `cef8385` (57번째 / 전체 97개) |
| 날짜 | 2026-12-05 |
| 작성자 | Claude Code 세션 (커밋 작성자 이름이 Claude로 남음) |
| 종류 | `feat`, 범위 `api-ai` |
| 크기 | 파일 7개, +11줄 / -2줄 |
| 들어간 PR | #7 |

## 커밋 메시지 (원문)
```
feat(api-ai): warn that the assistant is in test mode

The real assistant now shows a test-mode warning at the top of the chat
(English, Korean, Russian). LIVE_ASSISTANT stays false; the public app
still plays the examples until the team turns the assistant on.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 2 | 1 |
| `app/js/i18n-ru.js` | 수정 | 1 | 0 |
| `app/js/i18n.js` | 수정 | 1 | 0 |
| `app/styles.css` | 수정 | 2 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `docs/assistant-setup.md` | 수정 | 3 | 0 |
| `tests/e2e.py` | 수정 | 1 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `archiveItem`, `vAssistant`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `aiTestMode` | The assistant is in test mode and may make mistakes. Check what it saves. | 도우미는 시험 중이라 실수할 수 있어요. 저장된 내용을 확인해 주세요. |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 문서가 함께 들어갔습니다: `docs/assistant-setup.md`

## 앞뒤 커밋
- 이전: `b091bac` docs(api-ai): record assistant checks on Supabase
- 다음: `083708a` docs(api-ai): add prompt, plan, decision, bug, test, session and daily logs
