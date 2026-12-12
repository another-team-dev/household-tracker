---
title: 화면: 홈 (vHome)
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: The home screen: purpose, route, strings, actions and links, extracted from app.js.
related: [docs/architecture/screens-and-routes.md, docs/design/screens/README.md]
---

# 화면: 홈 (vHome)

> **기록 방식:** `main` 브랜치(커밋 `3dbe4a1`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 역할
확인이 필요한 물품, 장보기, 분류, 최근 추가, 부족한 것을 구역별로 보여 줌. 구역 순서는 사용자별 설정.

## 위치
- 주소: `#/home`
- 함수: `vHome` (`app/js/app.js` 471 ~ 482번째 줄, 12줄)

## 이 화면이 쓰는 문구 (9개 중 일부)
| 키 | 영어 | 한국어 |
|---|---|---|
| `search` | Search | 검색 |
| `settings` | Settings | 설정 |
| `allItems` | All items | 전체 물품 |
| `viewAllInventory` | View all items | 전체 물품 보기 |
| `totalItems` | {n} item{s} in total | 전체 물품 {n}개 |
| `addManuallyBtn` | Add item by hand | 직접 물품 추가 |
| `assistant` | Assistant | 도우미 |
| `assistCard` | Add things with a photo, your voice or a short text | 사진, 음성, 짧은 글로 물품을 추가해요 |
| `customizeHome` | Customize this screen | 홈 화면 편집 |

## 누를 수 있는 동작 (`data-act`)
이 함수 안에 직접 적힌 동작 이름은 없습니다. 공통 조각이 만드는 버튼을 씁니다.

## 여기서 갈 수 있는 곳
`#/items`, `#/more`, `#/edit`, `#/assistant`, `#/customize`

## 쓰는 공통 조각
`nav()`

## 고칠 때
- 문구를 바꾸면 `app/js/i18n.js`(영어·한국어)와 `app/js/i18n-ru.js`(러시아어) 세 언어를 함께 고칩니다.
- 버튼 이름이 도우미의 앱 가이드(`supabase/functions/assistant/app_guide.js`)에 실려 있으면 그쪽도 고쳐야 단위 테스트가 통과합니다.
- 동작(`data-act`)의 처리는 이 함수가 아니라 파일 뒤쪽의 클릭 처리에 있습니다.
