---
title: 화면: 보관함 (vArchive)
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: The archive screen: purpose, route, strings, actions and links, extracted from app.js.
related: [docs/architecture/screens-and-routes.md, docs/design/screens/README.md]
---

# 화면: 보관함 (vArchive)

> **기록 방식:** `main` 브랜치(커밋 `c765534`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 역할
다 쓰거나 버리거나 뺀 물품. 되살리거나 완전히 삭제.

## 위치
- 주소: `#/archive`
- 함수: `vArchive` (`app/js/app.js` 1253 ~ 1258번째 줄, 6줄)

## 이 화면이 쓰는 문구 (8개 중 일부)
| 키 | 영어 | 한국어 |
|---|---|---|
| `back` | Back | 뒤로 |
| `archive` | Archive | 보관함 |
| `archiveSub` | Used up, thrown away and removed items | 다 쓰거나 버리거나 뺀 물품 |
| `restore` | Put back | 되돌려 놓기 |
| `deleteForever` | Delete forever | 완전히 삭제 |
| `emptyArchive` | Empty the archive | 보관함 비우기 |
| `archiveEmpty` | The archive is empty. | 보관함이 비어 있어요. |

사전에서 바로 찾지 못한 키(조합해서 만들거나 러시아어 파일에만 있는 것): `arch_`

## 누를 수 있는 동작 (`data-act`)
`restore`, `delForever`, `emptyArchive`

## 여기서 갈 수 있는 곳
직접 적힌 링크 없음 (공통 조각이나 동작 처리에서 이동).

## 쓰는 공통 조각
`top()`, `empty()`

## 고칠 때
- 문구를 바꾸면 `app/js/i18n.js`(영어·한국어)와 `app/js/i18n-ru.js`(러시아어) 세 언어를 함께 고칩니다.
- 버튼 이름이 도우미의 앱 가이드(`supabase/functions/assistant/app_guide.js`)에 실려 있으면 그쪽도 고쳐야 단위 테스트가 통과합니다.
- 동작(`data-act`)의 처리는 이 함수가 아니라 파일 뒤쪽의 클릭 처리에 있습니다.
