---
title: 화면: 물품 추가·수정 양식 (vEdit)
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: The edit screen: purpose, route, strings, actions and links, extracted from app.js.
related: [docs/architecture/screens-and-routes.md, docs/design/screens/README.md]
---

# 화면: 물품 추가·수정 양식 (vEdit)

> **기록 방식:** `main` 브랜치(커밋 `3dbe4a1`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 역할
물품을 손으로 넣거나 고치는 양식. 일부 칸은 "자세히"를 열어야 보임.

## 위치
- 주소: `#/edit`
- 함수: `vEdit` (`app/js/app.js` 599 ~ 634번째 줄, 36줄)

## 이 화면이 쓰는 문구 (39개 중 일부)
| 키 | 영어 | 한국어 |
|---|---|---|
| `back` | Back | 뒤로 |
| `itemGone` | This item no longer exists. | 이 물품은 더 이상 없어요. |
| `cancel` | Cancel | 취소 |
| `newItem` | New item | 새 물품 |
| `editItem` | Edit item | 물품 수정 |
| `editWithAssistant` | Edit with Assistant | 도우미로 수정 |
| `addWithAssistant` | Add with Assistant | 도우미로 추가 |
| `addWithAssistantSub` | Take a photo of the package or a receipt, or just say it. The assistan | 포장이나 영수증을 찍거나 말로 알려 주세요. 도우미가 내용을 대신 채워요. |
| `required` | required | 필수 |
| `name` | Name | 이름 |
| `category` | Category | 카테고리 |
| `tip_category` | A group for your items: a place (Fridge) or a kind (Medicine). Optiona | 물품을 묶는 그룹이에요. 장소(냉장고)나 종류(의약품) 모두 괜찮아요. 선택 사항. |
| `newCategory` | + New category | + 새 카테고리 |
| `howMany` | How many? | 수량 |
| `fewer` | One fewer | 하나 줄이기 |
| `moreQty` | One more | 하나 늘리기 |
| `unit` | Unit | 단위 |
| `unitPlaceholder` | pcs, cartons… | 개, 팩… |
| `dateOnPackage` | Date on the package | 포장에 적힌 날짜 |
| `moreDetails` | More details | 자세히 |
| `moreDetailsSub` | After opening, date type, replacement, notes… | 개봉 후 기간, 날짜 종류, 교체 주기, 메모… |
| `afterOpeningUse` | After opening, use within | 개봉 후 사용 기간 |

사전에서 바로 찾지 못한 키(조합해서 만들거나 러시아어 파일에만 있는 것): `dt_`

## 누를 수 있는 동작 (`data-act`)
`back`, `itemToAssistant`, `pickCat`, `newCatInForm`, `step`, `toggleMore`

## 여기서 갈 수 있는 곳
`#/reminders`

## 쓰는 공통 조각
`top()`, `empty()`, `field()`, `textCtl()`, `infoBtn()`, `dateCtl()`

## 고칠 때
- 문구를 바꾸면 `app/js/i18n.js`(영어·한국어)와 `app/js/i18n-ru.js`(러시아어) 세 언어를 함께 고칩니다.
- 버튼 이름이 도우미의 앱 가이드(`supabase/functions/assistant/app_guide.js`)에 실려 있으면 그쪽도 고쳐야 단위 테스트가 통과합니다.
- 동작(`data-act`)의 처리는 이 함수가 아니라 파일 뒤쪽의 클릭 처리에 있습니다.
