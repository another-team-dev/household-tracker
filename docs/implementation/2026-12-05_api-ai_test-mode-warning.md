---
title: 도우미 "시험 중" 경고
date: 2026-12-05
author: Jihan Im
area: api-ai
type: implementation
status: final
summary_en: A test-mode warning now appears at the top of the chat whenever the real assistant is on.
related: [app/js/app.js, app/js/i18n.js, app/js/i18n-ru.js, app/styles.css, docs/decisions/2026-12-05_api-ai_test-mode-warning-only.md]
---

# 시험 중 경고

## 무엇을
실제 AI가 켜졌을 때 도우미 화면 맨 위에 "도우미는 시험 중이라 실수할 수 있어요. 저장된 내용을 확인해 주세요." 를 보여 준다.

## 건드린 파일
- `app/js/app.js`: `AI_ON` 일 때 `<p class="notice test-mode" role="note">` + 경고 아이콘(`ICONS.alert` 추가)
- `app/js/i18n.js` / `i18n-ru.js`: `aiTestMode` (영·한·러)
- `app/styles.css`: `.notice.test-mode` (주황 `--amber` / `--amber-soft`)
- `app/sw.js`: 캐시 v18
- `tests/e2e.py`: 경고 표시 확인 1개 추가

## 동작 방식
시연 화면(AI 꺼짐)에는 나오지 않는다. `LIVE_ASSISTANT = true` 가 되면 공개 앱에도 자동으로 나온다.

## 테스트 방법
`?mock&ai=local` 에서 도우미 탭 확인. E2E "the real assistant warns that it is in test mode" 통과.
