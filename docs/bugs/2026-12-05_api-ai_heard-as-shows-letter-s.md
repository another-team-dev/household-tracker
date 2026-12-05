---
title: "들린 그대로" 문구에 글자 s가 나옴
date: 2026-12-05
author: Jihan Im
area: api-ai
type: bug
status: final
summary_en: The "Heard as" line showed the letter s because {s} is a reserved placeholder in the app's i18n.
related: [docs/sessions/2026-12-05_api-ai_merge-main-and-supabase-checks.md]
---

# "들린 그대로" 문구에 글자 s가 나옴

## 증상
음성 말풍선 아래에 들린 문장 대신 "Heard as: s" 처럼 글자 s가 나왔다.

## 근본 원인 (확인됨)
`app/js/i18n.js` 의 `t()` 는 `{s}` 를 영어 복수형 "s" 로 바꾸는 예약 자리표시자로 쓴다. 문구를 `heardAs: 'Heard as: {s}'` 로 만들어 값이 덮어쓰였다.

## 해결
자리표시자를 `{h}` 로 바꿈: `t('heardAs', { h: m.heard })`.

## 검증
E2E: "voice: the bubble shows the sentence corrected by context, and what was heard underneath" 통과. 스크린샷으로 "Heard as: add milk hong in 3 days" 확인.
