---
title: 도우미가 장보기 목록에 넣었다고만 말하고 실제로는 안 넣음, 재접속하면 대화가 사라짐
date: 2026-12-07
author: Jihan Im
area: api-ai
type: bug
status: fixed
summary_en: The assistant claimed to add things to the shopping list but had no way to do it, translated names to English, and the chat was lost on reopening; it now has a "shop" action, keeps names as written, and keeps the chat in the browser.
related: [supabase/functions/assistant/logic.js, supabase/functions/assistant/index.ts, app/js/app.js, app/js/api.js, tests/assistant_logic.test.mjs, tests/pilot_e2e.py]
---

# 장보기 목록 요청과 사라지는 대화

## 증상 (2026-12-07, 공개 앱, 러시아어로 요청)
1. 앱을 다시 열면 도우미 대화가 비어 있음
2. "장보기 목록에 гранатовый сок 넣어줘" → "추가했어요"라고 답했지만 장보기 목록에 없음 (보기·되돌리기 버튼도 없음 = 아무것도 저장 안 됨)
3. "영어 말고 쓴 그대로 이름을 붙여줘" → 장보기 목록이 아니라 물품(items)으로 저장됨
4. 다른 시도에서는 장보기 대신 "곧 떨어짐(running_out)" 표시를 붙임

## 원인
- 도우미 응답 형식에 장보기 목록 동작이 없었음 (`add` = 집에 있는 물품, `update` = 물품 수정만). 모델이 할 수 없는 일을 했다고 말함
- 이름을 번역하지 말라는 규칙이 없었고, 답변 언어가 화면 언어(영어)로 고정
- 대화는 메모리(`S.chat`)에만 있어 새로고침·재접속 시 사라짐

## 수정
- `logic.js`: 응답에 `shop` 목록 추가 (이름·수량·단위·연결 물품 id, 서버에서 검사). 규칙 추가: 장보기 요청은 `shop` 으로만, `running_out` 은 "떨어져 간다"일 때만, 이름은 사용자가 쓴 언어·철자 그대로, 실제로 저장한 것만 말하기, 답은 사용자가 쓴 언어로
- `index.ts`: 아직 안 산 장보기 항목 이름을 DB에서 읽어 모델에 전달 (중복 방지)
- `app.js`: `shop` 항목을 `shopping_entries` 에 저장, 되돌리기로 삭제, 답 아래 "Shopping list" 링크
- 대화를 브라우저(localStorage, 사용자·집별)에 최근 40개까지 저장. 사진은 저장하지 않고 "Photo" 표시만. 되돌리기는 저장한 그 화면에서만 가능. 로그아웃하면 지움

## 확인
- `node --test tests/assistant_logic.test.mjs` 20개 통과 (shop 검사, 프롬프트 규칙)
- `tests/pilot_e2e.py`: "buy Mango" → 장보기 목록에 생김 → 되돌리기로 사라짐, 대화가 저장되고 "Clear chat"으로 지워짐
- 공개 앱 반영에는 병합 후 `supabase functions deploy assistant` 필요
