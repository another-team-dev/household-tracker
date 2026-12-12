---
title: Interface wording corrected in English, Korean and Russian
date: 2026-12-13
author: Antonina Chibisova
area: design
type: implementation
status: draft
summary_en: After a line-by-line reading of all 490 interface strings, wording errors were corrected: one Russian word for an item, one word for opening a package, English singular forms, Korean politeness level and terms; the list of what was left for a native check is included.
related: [app/js/i18n.js, app/js/i18n-ru.js, app/version.json, supabase/functions/_shared/push.mjs, supabase/functions/assistant/app_guide.js, tests/e2e.py, tests/pilot_e2e.py, tests/push.mjs]
---

# Interface wording corrected in English, Korean and Russian

**한국어 요약:** 화면 문구 490개를 세 언어로 한 줄씩 읽고 어색하거나 틀린 곳을 고쳤습니다. 러시아어는 물품을 가리키는 말을 하나("предмет")로, 개봉을 가리키는 말을 하나("вскрыто")로 통일했습니다. 영어는 단수형이 틀리는 문장을, 한국어는 한 메시지 안의 높임 혼용과 용어 불일치를 고쳤습니다. 한국어는 원어민 확인이 아직 필요합니다.

## Decisions (Antonina, 13 Dec 2026)
| Question | Decision |
|---|---|
| Russian word for one item (was "запас", "позиция", "вещь", "товар") | "предмет". "Запасы" stays for the stock as a whole ("Все запасы"). |
| Russian word for opening a package (was "открыто" next to "после вскрытия") | "вскрыто", as printed on packages and as a diary participant wrote it. |
| App name inside the Russian interface | Stays "My home". |
| Korean | Corrected where reasonably sure; a native speaker checks later. |

## What changed
### Russian (about 80 strings)
- One noun: "Добавить предмет", "Новый предмет", "Этого предмета больше нет", "{n} шт." instead of "{n} поз.".
- "Вскрыто", "Уже вскрыли?", "Вскрыли сегодня", "не вскрыто".
- "Использовать 1 шт." instead of "Списать 1 ед."; shorter messages after "used up" and "thrown away".
- Grammar: "Отправьте помощнику фото, скажите голосом или напишите." (was "Расскажите помощнику фото…").
- "Выйти?" (was "Выйти из дома?"), "Всё в порядке" (was "Всё готово"), "вернётся: {d}", "Не сохранять изменения?", "купили молоко" (not masculine), "ПОКАЗАНО", "Что купить".
- The date-type hint now explains "Реализовать до".

### English
- Singular forms: three sentences no longer break for one item.
- Button names in the first-use tour are in quotation marks.
- "does not support voice input", "{n} days overdue", "soonest first", "Reminder to buy: {d}", "comes back: {d}".
- One name, "Phone notifications", in all messages.
- The date-type hint now explains "Sell by".

### Korean
- The update notice no longer mixes two politeness levels, and the version number no longer carries a particle that depends on its last digit.
- "이렇게 들었어요", "미개봉", "목록에서 뺌", "나중에 다시 알릴 물품", "다음 교체일: {d}", "한도에 도달했어요".
- One name, "기기 푸시 알림", in all messages.
- Release notes use the app's own words: "도우미", "구매 알림", "보관함으로 옮기기".
- The date-type hint now explains "유통기한".

### Server texts
- Push: Russian body "Проверьте срок годности" (was "срок хранения"); English button "Tomorrow at 09:00".
- The assistant's guide (`app_guide.js`) carries the three renamed Russian buttons.
**These two take effect only after the functions `send-reminders` and `assistant` are deployed.** Until then the assistant names the old Russian buttons.

## Not changed
- Russian numbers do not agree with nouns ("после 1 повторов", "каждые 1 дн."): needs plural handling in code.
- Korean "이 기기에 연결돼요" on the first screen: unclear, left for the native check.
- `index.html` shows "Loading…" and "Offline · 오프라인" before the app loads, in every language.
- Seven strings that are no longer shown anywhere are still in the files.
- The assistant's own answers are written by the AI model and cannot be proofread.

## Checks
`tests/e2e.py` 176 of 176, `tests/pilot_e2e.py` (layouts at 320–1280 px in three languages), `tests/assistant_logic.test.mjs` 29, `tests/push.mjs`. Russian Home looked at in a screenshot at 360 px. Service worker cache `v33`. Not looked at on a phone.
