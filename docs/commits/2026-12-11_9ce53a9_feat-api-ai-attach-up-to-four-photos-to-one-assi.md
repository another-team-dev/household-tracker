---
title: 커밋 9ce53a9: feat(api-ai): attach up to four photos to one assistant message
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit 9ce53a9 (2026-12-11): feat(api-ai): attach up to four photos to one assistant message
event_date: 2026-12-11
related: [docs/commits/README.md, docs/pull-requests/pr-16.md]
---

# 커밋 9ce53a9: feat(api-ai): attach up to four photos to one assistant message

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `9ce53a9` (78번째 / 전체 97개) |
| 날짜 | 2026-12-11 |
| 작성자 | Antonina Chibisova |
| 종류 | `feat`, 범위 `api-ai` |
| 크기 | 파일 8개, +100줄 / -28줄 |
| 들어간 PR | #16 |

## 커밋 메시지 (원문)
```
feat(api-ai): attach up to four photos to one assistant message

Front and back of a package, or several products, can now go in one
message. The app sends them as "images" (and repeats the first one in
"image" for an older function); the function checks and passes every
photo to the model, with rules for the same item on two photos.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 29 | 19 |
| `app/js/i18n-ru.js` | 수정 | 1 | 0 |
| `app/js/i18n.js` | 수정 | 1 | 0 |
| `app/styles.css` | 수정 | 8 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `supabase/functions/assistant/logic.js` | 수정 | 16 | 7 |
| `tests/assistant_logic.test.mjs` | 수정 | 23 | 0 |
| `tests/e2e.py` | 수정 | 21 | 1 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `DEFAULT_LAYOUT`, `shrinkImage`, `toggleVoice`, `vAssistant`, `render`, `A`, `saveItem`
- `supabase/functions/assistant/logic.js`: `readRequest`, `buildMessages`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `photosAttached` | {n} photos attached | 사진 {n}장 첨부됨 |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `6ba0f84` docs(api-ai): app guide for the assistant (decision, implementation, test checklist)
- 다음: `7c7abbe` docs(api-ai): several photos in one message (decision, implementation, test checklist, api field)
