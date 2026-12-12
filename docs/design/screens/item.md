---
title: 화면: 물품 상세 (vItem)
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: The item screen: purpose, route, strings, actions and links, extracted from app.js.
related: [docs/architecture/screens-and-routes.md, docs/design/screens/README.md]
---

# 화면: 물품 상세 (vItem)

> **기록 방식:** `main` 브랜치(커밋 `3dbe4a1`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 역할
물품 하나의 날짜, 개봉 상태, 알림, 동작 버튼.

## 위치
- 주소: `#/item/<id>`
- 함수: `vItem` (`app/js/app.js` 563 ~ 586번째 줄, 24줄)

## 이 화면이 쓰는 문구 (32개 중 일부)
| 키 | 영어 | 한국어 |
|---|---|---|
| `back` | Back | 뒤로 |
| `itemGone` | This item no longer exists. | 이 물품은 더 이상 없어요. |
| `opened` | Opened | 개봉일 |
| `useBy` | Use it by {d}. | {d}까지 사용하세요. |
| `clearOpened` | Remove the opening date | 개봉일 지우기 |
| `notYet` | not yet | 아직 안 함 |
| `haveYouOpened` | Have you opened it? | 개봉하셨나요? |
| `openedToday` | Opened today | 오늘 개봉 |
| `anotherDate` | Another date… | 다른 날짜… |
| `ifOpenedToday` | Opened today means use it by {d}. | 오늘 개봉하면 {d}까지 사용하세요. |
| `addAfterOpening` | Add “use within … days after opening” | “개봉 후 사용 기간” 추가 |
| `edit` | Edit | 편집 |
| `estimated` | estimated | 추정 |
| `notSet` | not set | 미입력 |
| `date` | Date | 날짜 |
| `noDate` | No date | 날짜 없음 |
| `plannedInstall` | Planned installation date | 설치 예정일 |
| `afterOpening` | After opening | 개봉 후 |
| `withinDays` | use within {n} day{s} | {n}일 이내 사용 |
| `replacedToday` | Replaced today (next in {n} days) | 오늘 교체함 (다음은 {n}일 뒤) |
| `remindersN` | Reminders · {n} | 알림 · {n}개 |
| `ownReminders` | set for this item | 이 물품 전용 |

사전에서 바로 찾지 못한 키(조합해서 만들거나 러시아어 파일에만 있는 것): `dt_`

## 누를 수 있는 동작 (`data-act`)
`unopen`, `openToday`, `openOther`, `setPao`, `replaced`, `wake`, `snooze`, `toShop`, `toArchive`, `delForever`

## 여기서 갈 수 있는 곳
`#/edit`, `#/reminders`

## 쓰는 공통 조각
`top()`, `empty()`, `pill()`, `quickBtns()`

## 고칠 때
- 문구를 바꾸면 `app/js/i18n.js`(영어·한국어)와 `app/js/i18n-ru.js`(러시아어) 세 언어를 함께 고칩니다.
- 버튼 이름이 도우미의 앱 가이드(`supabase/functions/assistant/app_guide.js`)에 실려 있으면 그쪽도 고쳐야 단위 테스트가 통과합니다.
- 동작(`data-act`)의 처리는 이 함수가 아니라 파일 뒤쪽의 클릭 처리에 있습니다.
