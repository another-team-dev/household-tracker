---
title: 화면: 알림 목록 (vAlerts)
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: The alerts screen: purpose, route, strings, actions and links, extracted from app.js.
related: [docs/architecture/screens-and-routes.md, docs/design/screens/README.md]
---

# 화면: 알림 목록 (vAlerts)

> **기록 방식:** `main` 브랜치(커밋 `c765534`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 역할
지금 확인이 필요한 물품과 때가 된 구매 알림. 하단 탭 "알림".

## 위치
- 주소: `#/alerts`
- 함수: `vAlerts` (`app/js/app.js` 724 ~ 738번째 줄, 15줄)

## 이 화면이 쓰는 문구 (10개 중 일부)
| 키 | 영어 | 한국어 |
|---|---|---|
| `reminders` | Reminders | 알림 |
| `toDealWith` | {n} to deal with | 처리할 알림 {n}개 |
| `allClear` | All clear | 모두 처리했어요 |
| `remindLater` | Remind me later | 나중에 다시 알림 |
| `nothingDue` | Nothing is due in the next 7 days. | 7일 안에 기한이 끝나는 물품이 없어요. |
| `purchaseReminders` | Shopping reminders | 구매 알림 |
| `plannedPurchases` | Upcoming shopping reminders | 예정된 구매 알림 |
| `snoozedSection` | COMING BACK LATER | 나중에 다시 알림 |
| `snoozedUntil` | comes back {d} | {d}에 다시 표시 |
| `remindNow` | Show it now | 지금 표시 |

## 누를 수 있는 동작 (`data-act`)
`snooze`, `wake`

## 여기서 갈 수 있는 곳
`#/item`

## 쓰는 공통 조각
`pushNotice()`, `pill()`, `quickBtns()`, `empty()`, `card()`, `nav()`

## 고칠 때
- 문구를 바꾸면 `app/js/i18n.js`(영어·한국어)와 `app/js/i18n-ru.js`(러시아어) 세 언어를 함께 고칩니다.
- 버튼 이름이 도우미의 앱 가이드(`supabase/functions/assistant/app_guide.js`)에 실려 있으면 그쪽도 고쳐야 단위 테스트가 통과합니다.
- 동작(`data-act`)의 처리는 이 함수가 아니라 파일 뒤쪽의 클릭 처리에 있습니다.
