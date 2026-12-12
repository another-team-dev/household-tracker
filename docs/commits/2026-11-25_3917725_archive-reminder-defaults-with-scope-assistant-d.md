---
title: 커밋 3917725: Archive, reminder defaults with scope, assistant demo
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Fact sheet for commit 3917725 (2026-11-25): Archive, reminder defaults with scope, assistant demo
event_date: 2026-11-25
related: [docs/commits/README.md]
---

# 커밋 3917725: Archive, reminder defaults with scope, assistant demo

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `3917725` (8번째 / 전체 97개) |
| 날짜 | 2026-11-25 |
| 작성자 | Antonina Chibisova |
| 크기 | 파일 7개, +241줄 / -59줄 |

## 커밋 메시지 (원문)
```
Archive, reminder defaults with scope, assistant demo

- Used up / thrown away / removed items move to an archive (More →
  Archive) instead of being deleted; "Put back" restores them.
  "Delete forever" is a separate action that always asks first.
- Making a reminder a default asks who gets it: new items and items
  without reminders, all items, or only items added from now on, with
  "remember my choice" and a setting under More to change it.
- Editing a reminder that is a default asks once, when its box closes,
  whether the default (and its copies) should change too.
- The assistant page plays the prototype's two scripted examples
  (photo, voice). Items it adds are real; Undo stays in the chat.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 158 | 41 |
| `app/js/i18n.js` | 수정 | 19 | 4 |
| `app/styles.css` | 수정 | 12 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `supabase/migrations/20261125000004_archive_and_reminder_defaults.sql` | 새 파일 | 20 | 0 |
| `supabase/migrations/20261125000004_no_zero_quantity.sql` | 삭제 | 0 | 6 |
| `tests/e2e.py` | 수정 | 31 | 7 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `SOON_DAYS`, `qty`, `friendly`, `ask`, `load`, `patchItem`, `vItem`, `vReminders`, `vAlerts`, `vShopping`, `vCategories`, `render`, `A`, `ownRule`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `usedOneDone` | Used one {name}. | {name} 1개를 사용했어요. |
| `tip_category` | A group for your items: a place (Fridge) or a kind (Medicine). Optional. | 물품을 묶는 그룹이에요. 장소(냉장고)나 종류(의약품) 모두 괜찮아요. 선택 사항. |
| `archive` | Archive | 보관함 |
| `deleteForever` | Delete forever | 완전히 삭제 |
| `arch_used` | used up | 다 씀 |
| `scopeQ` | Use this reminder as a default for… | 이 알림을 기본으로 사용할 대상… |
| `scope_ask` | Ask me every time | 매번 물어보기 |
| `madeDefault_new_and_empty` | Now a default for new items and items without their own reminders. | 새 물품과 전용 알림이 없는 물품의 기본 알림이 됐어요. |
| `onlyNewSince` | Only for items added since {d} | {d} 이후 추가한 물품에만 적용 |
| `tplChangeQ` | Change the default too? | 기본 알림도 바꿀까요? |
| `demoNote` | Demo. The real assistant is being connected; for now the camera and microphone buttons pla | 데모예요. 실제 도우미는 연결 중이고, 지금은 카메라·마이크 버튼이 준비된 예시 두 개를 보여 줘요. 추가되는 물품은 실제로  |
| `demoPhotoTag` | Photo of a milk carton | 우유 팩 사진 |
| `demoPhotoUser` | Please add the milk in this photo. | 이 사진에 있는 우유를 추가해 줘. |
| `demoPhotoDone` | I added Seoul Milk to Food with {o} as the opening date. Made on {m}, expires on {e}. | 개봉일을 {o}로 기록하고 서울우유를 식품에 추가했어요. 제조일은 {m}, 소비기한은 {e}이에요. |
| `demoVoiceUser` | Hello, please add milk that expires on {e} and that I opened today. Also, I opened the eye | 안녕하세요. 소비기한이 {e}이고 오늘 개봉한 우유를 추가해 주세요. 그리고 안약은 어제 개봉했으니 개봉일을 수정해 주세요. |
| `demoUndone` | Undone. What I added is removed again, and what I changed is back as it was. | 되돌렸어요. 추가한 것은 다시 빼고, 바꾼 것은 원래대로 돌려놨어요. |
| `demoFood` | Food | 식품 |

## 살펴볼 점
- DB 마이그레이션이 포함됩니다. 프런트엔드보다 먼저 Supabase에 적용해야 합니다.
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `7a534a1` Split the zero-quantity clean-up into its own migration
- 다음: `08041d2` Show Undo on an assistant answer straight away
