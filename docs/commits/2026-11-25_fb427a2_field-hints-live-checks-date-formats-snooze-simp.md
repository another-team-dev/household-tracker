---
title: 커밋 fb427a2: Field hints, live checks, date formats, snooze, simpler reminders
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Fact sheet for commit fb427a2 (2026-11-25): Field hints, live checks, date formats, snooze, simpler reminders
event_date: 2026-11-25
related: [docs/commits/README.md]
---

# 커밋 fb427a2: Field hints, live checks, date formats, snooze, simpler reminders

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `fb427a2` (6번째 / 전체 98개) |
| 날짜 | 2026-11-25 |
| 작성자 | Antonina Chibisova |
| 크기 | 파일 6개, +346줄 / -164줄 |

## 커밋 메시지 (원문)
```
Field hints, live checks, date formats, snooze, simpler reminders

From Antonina's first try of the preview:
- labels of one-line inputs move onto the top edge while typing;
- what is typed is checked as you type (family code, dates, numbers):
  a wrong value stays and turns red with a message, nothing is erased;
- the date format can be chosen under More (Korea, Russia, US styles);
- "after opening" moved under More details; every field has an (i) hint;
  required fields are marked with *; "Where exactly" renamed;
- a visible "Add an item by hand" button on Home;
- "Remind me later" on the reminders list;
- reminders of an item are edited directly (no "set different" step),
  with "use this reminder for all items by default" on each one;
- an item that is used up or thrown away leaves the list instead of
  staying at 0, and is not counted;
- "It is not opened after all" became "Remove the opening date";
  the "All items" tile is no longer black.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 186 | 78 |
| `app/js/i18n.js` | 수정 | 50 | 7 |
| `app/styles.css` | 수정 | 16 | 1 |
| `app/sw.js` | 수정 | 1 | 1 |
| `supabase/migrations/20261125000003_snooze_and_date_format.sql` | 새 파일 | 11 | 0 |
| `tests/e2e.py` | 수정 | 82 | 77 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `info`, `friendly`, `load`, `patchItem`, `vWelcome`, `SECTION_VIEW`, `vHome`, `listFor`, `resultsHtml`, `vItem`, `vReminders`, `fireText`, `vMore`, `vShopping`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `usedOneDone` | Used one {name}. | {name} 1개를 사용했어요. |
| `moreDetails` | More details | 자세히 |
| `remindersDefaultNote` | Reminders: the home defaults apply. After saving, open the item and tap “Change reminders” | 알림: 기본 알림이 적용돼요. 저장한 뒤 물품을 열고 “알림 변경”을 누르세요. |
| `errName` | Enter a name. | 이름을 입력해 주세요. |
| `usingDefaultsLong` | These are the home default reminders. Change, add or delete here and it applies to this it | 집 기본 알림이에요. 여기서 바꾸거나 추가·삭제하면 이 물품에만 적용돼요. |
| `required` | required | 필수 |
| `errCodeFormat` | A family code has 18 characters: digits and the letters a–f. | 가족 코드는 숫자와 a–f 글자로 된 18자예요. |
| `dateFormat` | Date format | 날짜 형식 |
| `addManuallyBtn` | Add an item by hand | 직접 물품 추가 |
| `clearOpened` | Remove the opening date | 개봉일 지우기 |
| `remindLater` | Remind me later | 나중에 다시 알림 |
| `tip_code` | The code is under More → Family code in the app of someone who already uses it. Entering i | 이미 쓰는 가족의 앱에서 더보기 → 가족 코드에 있어요. 입력하면 같은 물품을 함께 봐요. |
| `tip_category` | A group for your items: a place (Fridge) or a kind (Medicine). Optional. | 물품을 묶는 그룹이에요. 장소(냉장고)나 종류(의약품) 모두 괜찮아요. 선택 사항. |
| `tip_date` | The date printed on the package. Leave empty if there is none. | 포장에 인쇄된 날짜예요. 없으면 비워 두세요. |
| `tip_dateType` | What the printed date means. “Use by”: do not use after it. “Best before”: quality drops a | 인쇄된 날짜의 의미예요. 소비기한: 지나면 쓰지 않기. 품질유지기한: 지나면 품질 저하. 교체 예정일: 필터, 건전지 등. |
| `tip_replace` | For things you swap regularly (filters, toothbrush heads). “Replaced today” then sets the  | 정기적으로 바꾸는 물건(필터, 칫솔모)에 써요. “오늘 교체함”을 누르면 다음 날짜가 자동으로 정해져요. |
| `makeDefault` | Use this reminder for all items by default | 이 알림을 모든 물품의 기본으로 사용 |

## 살펴볼 점
- DB 마이그레이션이 포함됩니다. 프런트엔드보다 먼저 Supabase에 적용해야 합니다.
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `622fa19` Add end-to-end test for the app
- 다음: `7a534a1` Split the zero-quantity clean-up into its own migration
