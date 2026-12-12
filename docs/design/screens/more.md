---
title: 화면: 설정 (vMore)
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: The more screen: purpose, route, strings, actions and links, extracted from app.js.
related: [docs/architecture/screens-and-routes.md, docs/design/screens/README.md]
---

# 화면: 설정 (vMore)

> **기록 방식:** `main` 브랜치(커밋 `3dbe4a1`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 역할
집과 가족(집 ID), 앱 설정(언어, 날짜 형식, 푸시), 보관함 등으로 가는 화면.

## 위치
- 주소: `#/more`
- 함수: `vMore` (`app/js/app.js` 1191 ~ 1222번째 줄, 32줄)

## 이 화면이 쓰는 문구 (26개 중 일부)
| 키 | 영어 | 한국어 |
|---|---|---|
| `back` | Back | 뒤로 |
| `settings` | Settings | 설정 |
| `secApp` | App preferences | 앱 설정 |
| `language` | Language | 언어 |
| `dateFormat` | Date format | 날짜 형식 |
| `secReminders` | Reminders | 알림 |
| `defaultReminders` | Default reminders | 기본 알림 |
| `defaultRemindersSub` | Used for every item that has no reminders of its own | 따로 설정하지 않은 모든 물품에 적용 |
| `scopeSetting` | When a reminder is made a default | 알림을 기본으로 만들 때 |
| `secHome` | Home and family | 집과 가족 |
| `homeName` | Name of your home | 집 이름 |
| `ownerOnlyRename` | Only the home owner can change its name. | 집을 만든 사람만 이름을 바꿀 수 있어요. |
| `familyCode` | Home ID | 집 ID |
| `familyCodeSub` | Use this ID to reopen the same home. Share it only with people you liv | 이 ID로 같은 집을 다시 열 수 있어요. 함께 사는 사람에게만 공유해 주세요. |
| `copyId` | Copy home ID | 집 ID 복사 |
| `copy` | Copy | 복사 |
| `homeScreen` | Home screen | 홈 화면 |
| `categories` | Categories | 카테고리 |
| `secLists` | Lists | 목록 |
| `shoppingList` | Shopping list | 장보기 목록 |
| `nToBuy` | {n} to buy | 살 것 {n}개 |
| `archive` | Archive | 보관함 |

사전에서 바로 찾지 못한 키(조합해서 만들거나 러시아어 파일에만 있는 것): `scope_`

## 누를 수 있는 동작 (`data-act`)
`copyCode`, `signOut`

## 여기서 갈 수 있는 곳
직접 적힌 링크 없음 (공통 조각이나 동작 처리에서 이동).

## 쓰는 공통 조각
`top()`, `langSwitch()`, `pushSettings()`

## 고칠 때
- 문구를 바꾸면 `app/js/i18n.js`(영어·한국어)와 `app/js/i18n-ru.js`(러시아어) 세 언어를 함께 고칩니다.
- 버튼 이름이 도우미의 앱 가이드(`supabase/functions/assistant/app_guide.js`)에 실려 있으면 그쪽도 고쳐야 단위 테스트가 통과합니다.
- 동작(`data-act`)의 처리는 이 함수가 아니라 파일 뒤쪽의 클릭 처리에 있습니다.
