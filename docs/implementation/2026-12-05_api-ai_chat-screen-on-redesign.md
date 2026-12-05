---
title: 새 디자인 채팅 화면에 AI 기능 다시 얹기
date: 2026-12-05
author: Jihan Im
area: api-ai
type: implementation
status: final
summary_en: Photo preview, photos in bubbles, the Heard-as line and Undo were re-applied to the redesigned chat screen, with main's demo kept for when AI is off.
related: [app/js/app.js, app/js/api.js, app/js/config.js, app/styles.css, tests/e2e.py, tests/pilot_e2e.py]
---

# 새 디자인 채팅 화면

## 무엇을
main의 새 채팅 화면(`#assistant-form`, `.chat-intro`, `.chat-photo`)을 바탕으로 AI 기능을 다시 붙였다.

## 건드린 파일
- `app/js/app.js`: `AI_ON` 이면 `aiComposer()`(사진 미리보기·카메라·마이크·입력), 꺼져 있으면 main 시연. `askAI`, `aiOp`, `toggleVoice` 등 이식. main의 `saveAssistant` 제거
- `app/js/api.js`: `askAssistant()` 하나로 통일 (`local` / `supabase` / 예시 답)
- `app/js/config.js`: `ASSISTANT_TARGET`
- `app/styles.css`: `.pending-photo`, `.chat.with-photo`, `.bub .heard`, 듣는 중 마이크 강조
- `app/js/i18n.js`, `i18n-ru.js`: 새 문구, 러시아어 번역
- `app/sw.js`: 캐시 v17

## 동작 방식
- 사진: 1600px JPEG(AI용) + 480px(말풍선용)로 줄여 미리보기 → 문구와 함께 전송
- 음성: 인식 결과를 입력칸에 보여 주고, 끝나면 `source: voice` 로 전송. AI가 고친 문장이 오면 말풍선을 바꾸고 "들린 그대로" 표시

## 테스트 방법
`python3 tests/e2e.py` (102개), `python3 tests/pilot_e2e.py`. 화면 검토 체크리스트: `docs/tests/2026-12-05_api-ai_chat-screen-review.md`
