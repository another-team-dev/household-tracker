---
title: 화면: 장보기 목록 (vShopping)
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: The shopping screen: purpose, route, strings, actions and links, extracted from app.js.
related: [docs/architecture/screens-and-routes.md, docs/design/screens/README.md]
---

# 화면: 장보기 목록 (vShopping)

> **기록 방식:** `main` 브랜치(커밋 `c765534`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 역할
살 것 목록. 체크하면 산 것으로 처리.

## 위치
- 주소: `#/shopping`
- 함수: `vShopping` (`app/js/app.js` 1246 ~ 1252번째 줄, 7줄)

## 이 화면이 쓰는 문구 (9개 중 일부)
| 키 | 영어 | 한국어 |
|---|---|---|
| `back` | Back | 뒤로 |
| `allItems` | All items | 전체 물품 |
| `shoppingList` | Shopping list | 장보기 목록 |
| `shoppingSub` | Ticking an entry adds it to your stock | 체크하면 재고에 더해져요 |
| `addToBuy` | Add something to buy | 살 것 추가 |
| `add` | Add | 추가 |
| `nothingToBuy` | Nothing to buy right now. | 지금 살 것이 없어요. |
| `bought` | Bought | 구매 완료 |
| `uncheckToEdit` | Uncheck a purchase before editing it. | 구매 완료를 해제하면 항목을 수정할 수 있어요. |

## 누를 수 있는 동작 (`data-act`)
이 함수 안에 직접 적힌 동작 이름은 없습니다. 공통 조각이 만드는 버튼을 씁니다.

## 여기서 갈 수 있는 곳
`#/items`

## 쓰는 공통 조각
`top()`, `floating()`, `card()`, `empty()`

## 고칠 때
- 문구를 바꾸면 `app/js/i18n.js`(영어·한국어)와 `app/js/i18n-ru.js`(러시아어) 세 언어를 함께 고칩니다.
- 버튼 이름이 도우미의 앱 가이드(`supabase/functions/assistant/app_guide.js`)에 실려 있으면 그쪽도 고쳐야 단위 테스트가 통과합니다.
- 동작(`data-act`)의 처리는 이 함수가 아니라 파일 뒤쪽의 클릭 처리에 있습니다.
