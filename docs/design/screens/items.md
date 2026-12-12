---
title: 화면: 물품 목록 (vItems)
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: The items screen: purpose, route, strings, actions and links, extracted from app.js.
related: [docs/architecture/screens-and-routes.md, docs/design/screens/README.md]
---

# 화면: 물품 목록 (vItems)

> **기록 방식:** `main` 브랜치(커밋 `c765534`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 역할
전체 또는 한 분류의 물품 목록. 필터와 검색.

## 위치
- 주소: `#/items`
- 함수: `vItems` (`app/js/app.js` 550 ~ 562번째 줄, 13줄)

## 이 화면이 쓰는 문구 (21개 중 일부)
| 키 | 영어 | 한국어 |
|---|---|---|
| `fAll` | All | 전체 |
| `fSoon` | Due soon | 임박 |
| `fOpened` | Opened | 개봉 |
| `fLow` | Low | 부족 |
| `fNoDate` | No date | 날짜 없음 |
| `searchResults` | Search results | 검색 결과 |
| `allItems` | All items | 전체 물품 |
| `uncategorized` | No category | 카테고리 없음 |
| `home` | Home | 홈 |
| `shoppingList` | Shopping list | 장보기 목록 |
| `searchingAll` | Searching every category | 모든 카테고리에서 검색 중 |
| `sortedByDue` | {n} item{s} · what is due first on top | {n}개 · 기한이 가까운 순 |
| `searchPlaceholder` | Search everything at home | 집에 있는 물품 검색 |
| `search` | Search | 검색 |
| `filter` | Filter | 필터 |
| `addTo` | Add to {c} | {c}에 추가 |
| `addItem` | Add item | 물품 추가 |

사전에서 바로 찾지 못한 키(조합해서 만들거나 러시아어 파일에만 있는 것): `soon`, `o`, `l`, `n`

## 누를 수 있는 동작 (`data-act`)
`filter`

## 여기서 갈 수 있는 곳
`#/shopping`, `#/edit`

## 쓰는 공통 조각
`listFor()`, `top()`, `nav()`

## 고칠 때
- 문구를 바꾸면 `app/js/i18n.js`(영어·한국어)와 `app/js/i18n-ru.js`(러시아어) 세 언어를 함께 고칩니다.
- 버튼 이름이 도우미의 앱 가이드(`supabase/functions/assistant/app_guide.js`)에 실려 있으면 그쪽도 고쳐야 단위 테스트가 통과합니다.
- 동작(`data-act`)의 처리는 이 함수가 아니라 파일 뒤쪽의 클릭 처리에 있습니다.
