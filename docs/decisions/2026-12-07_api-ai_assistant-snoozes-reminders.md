---
title: 도우미가 알림도 미룰 수 있게 하기
date: 2026-12-07
author: Jihan Im
area: api-ai
type: decision
status: final
summary_en: The assistant can now snooze or bring back the reminders on the Reminders screen (item dates and purchase reminders) from the chat, with Undo.
related: [supabase/functions/assistant/logic.js, supabase/functions/assistant/index.ts, app/js/app.js, tests/pilot_e2e.py]
---

# 도우미로 알림 관리

## 배경
- 팀원 의견: "도우미가 알림도 관리하면 편하겠다. 예: 지금 쌓인 알림을 미루기"

## 결정
- 응답에 `remind` 동작 추가: `{ id, until }`. `until` 은 사용자 현지 시각(`YYYY-MM-DDTHH:MM`), `null` 은 "지금 다시 표시"
- 대상: 알림 화면에 보이는 것만. 날짜가 다가온 물품(`items.snoozed_until`)과 장보기 알림(`shopping_entries.purchase_remind_at`)
- 어떤 물품이 알림 대상인지는 앱이 계산해서 보냄(앱과 같은 기준). Supabase에서는 그 id로 DB에서 같은 집의 행만 다시 읽어서 모델에 전달 → 다른 집 항목은 지정할 수 없음
- 시간을 말하지 않으면 내일 오전 9시. 과거 시간은 서버에서 버림
- 되돌리기로 원래 상태 복원, 답 아래 "Reminders" 링크

## 확인
- 단위 테스트: 목록에 있는 id만, 미래 시각 또는 null만, 중복 제거, Supabase에서는 DB 목록 사용
- `tests/pilot_e2e.py`: 내일 만료 물품 → "snooze all" → 알림 화면에서 사라지고 "나중에 다시 알림"으로 이동 → 되돌리기로 복원
