---
title: 화면: 알림 규칙 편집 (vReminders)
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: The reminders screen: purpose, route, strings, actions and links, extracted from app.js.
related: [docs/architecture/screens-and-routes.md, docs/design/screens/README.md]
---

# 화면: 알림 규칙 편집 (vReminders)

> **기록 방식:** `main` 브랜치(커밋 `c765534`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 역할
물품의 알림 또는 집 기본 알림을 편집.

## 위치
- 주소: `#/reminders`
- 함수: `vReminders` (`app/js/app.js` 689 ~ 713번째 줄, 25줄)

## 이 화면이 쓰는 문구 (31개 중 일부)
| 키 | 영어 | 한국어 |
|---|---|---|
| `back` | Back | 뒤로 |
| `itemGone` | This item no longer exists. | 이 물품은 더 이상 없어요. |
| `unit` | Unit | 단위 |
| `onlyNewSince` | Only for items added since {d} | {d} 이후 추가한 물품에만 적용 |
| `reminderN` | Reminder {n} | 알림 {n} |
| `deleteReminder` | Delete this reminder | 이 알림 삭제 |
| `closeReminder` | Close this reminder | 이 알림 접기 |
| `when` | When | 언제 |
| `amount` | Number | 숫자 |
| `relativeTo` | Relative to | 기준 |
| `exactMoment` | Date and time | 날짜와 시간 |
| `atTime` | At what time | 시간 |
| `repeat` | Repeat | 반복 |
| `every` | every | 간격 |
| `stopAfter` | stop after |  |
| `times` | Number of repeats | 반복 횟수 |
| `moreTimes` | more times | 번 더 알리고 멈춤 |
| `keepUntilDone` | keep reminding until I mark it done | 처리할 때까지 계속 알림 |
| `isLinked` | This reminder is a home default. If you change it here, you will be as | 이 알림은 기본 알림이에요. 여기서 바꾸면 기본 알림도 바꿀지 물어봐요. |
| `makeDefault` | Use this reminder for all items by default | 이 알림을 모든 물품의 기본으로 사용 |
| `usingDefaultsLong` | These are the home default reminders. Change, add or delete here and i | 집 기본 알림이에요. 여기서 바꾸거나 추가·삭제하면 이 물품에만 적용돼요. |
| `noReminders` | No reminders. | 알림이 없어요. |

사전에서 바로 찾지 못한 키(조합해서 만들거나 러시아어 파일에만 있는 것): `u_`, `a_`

## 누를 수 있는 동작 (`data-act`)
`openRule`, `makeDefault`, `addRule`, `useDefaults`

## 여기서 갈 수 있는 곳
직접 적힌 링크 없음 (공통 조각이나 동작 처리에서 이동).

## 쓰는 공통 조각
`top()`, `empty()`, `ruleSummary()`, `pushNotice()`

## 고칠 때
- 문구를 바꾸면 `app/js/i18n.js`(영어·한국어)와 `app/js/i18n-ru.js`(러시아어) 세 언어를 함께 고칩니다.
- 버튼 이름이 도우미의 앱 가이드(`supabase/functions/assistant/app_guide.js`)에 실려 있으면 그쪽도 고쳐야 단위 테스트가 통과합니다.
- 동작(`data-act`)의 처리는 이 함수가 아니라 파일 뒤쪽의 클릭 처리에 있습니다.
