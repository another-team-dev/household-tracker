---
title: 커밋 82ca8cc: 3C review: language switch, snooze times, consistent controls, Undo ev
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Fact sheet for commit 82ca8cc (2026-11-29): 3C review: language switch, snooze times, consistent controls, Undo everywhere
event_date: 2026-11-29
related: [docs/commits/README.md]
---

# 커밋 82ca8cc: 3C review: language switch, snooze times, consistent controls, Undo ev

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `82ca8cc` (10번째 / 전체 97개) |
| 날짜 | 2026-11-29 |
| 작성자 | Antonina Chibisova |
| 크기 | 파일 6개, +224줄 / -59줄 |

## 커밋 메시지 (원문)
```
3C review: language switch, snooze times, consistent controls, Undo everywhere

From Antonina's notes (29 Nov 2026) and a review of every screen against
Consistency, Clarity and Control (docs/ux-3c-review.md):

- Language is a two-part switch "English / 한국어" on the first screen
  and in More, instead of a row that silently flipped the language.
- "Remind me later": 5 and 15 minutes added, plus "Other time…" with
  any number of minutes, hours or days, checked while typing and with
  a preview of when it comes back.
- One button system: at most one blue main button per screen, other
  actions outlined, grey only for Cancel, red only for what cannot be
  undone. Selected chips are blue everywhere.
- Bin icon for delete, × only for close, › on every tappable settings
  row; More grouped under headings; Customize uses Hide / Show buttons.
- The back button always says "Back"; duplicate "Done" buttons removed
  and replaced by "Changes are saved automatically".
- Undo for every reversible action that lacked it (shopping entry,
  category delete/rename, home rename, put back, defaults again, reset
  Home, clear chat). Only permanent deletion asks first.
- Leaving a changed item form asks before discarding; Escape and a tap
  outside close any dialog; the Undo bar no longer follows you around.
- tests/e2e.py: 65 checks.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 101 | 45 |
| `app/js/i18n.js` | 수정 | 12 | 8 |
| `app/styles.css` | 수정 | 12 | 1 |
| `app/sw.js` | 수정 | 1 | 1 |
| `docs/ux-3c-review.md` | 새 파일 | 64 | 0 |
| `tests/e2e.py` | 수정 | 34 | 4 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `ask`, `choose`, `check`, `icon`, `nav`, `SECTION_VIEW`, `vItem`, `vEdit`, `vReminders`, `fireText`, `vAssistant`, `DEMO`, `vShopping`, `vCustomize`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `loading` | Loading… | 불러오는 중… |
| `categoriesSub` | A category can be a place (Fridge) or a type (Medicine). | 카테고리는 장소(냉장고)나 종류(의약품) 어느 쪽이든 괜찮아요. |
| `ifOpenedToday` | Opened today means use it by {d}. | 오늘 개봉하면 {d}까지 사용하세요. |
| `remindersN` | Reminders · {n} | 알림 · {n}개 |
| `errName` | Enter a name. | 이름을 입력해 주세요. |
| `usingDefaultsLong` | These are the home default reminders. Change, add or delete here and it applies to this it | 집 기본 알림이에요. 여기서 바꾸거나 추가·삭제하면 이 물품에만 적용돼요. |
| `addManuallyBtn` | Add item by hand | 직접 물품 추가 |
| `close` | Close | 닫기 |
| `secLists` | LISTS | 목록 |
| `discardQ` | Discard your changes? | 변경 사항을 버릴까요? |
| `inNmin` | In {n} minutes | {n}분 뒤 |
| `renamedDone` | Renamed to “{name}”. | “{name}”(으)로 이름을 바꿨어요. |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 문서가 함께 들어갔습니다: `docs/ux-3c-review.md`

## 앞뒤 커밋
- 이전: `08041d2` Show Undo on an assistant answer straight away
- 다음: `0e232cc` First screen: sign-in options marked 'Coming soon'; guest home ID to come back after signing out
