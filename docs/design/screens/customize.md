---
title: 화면: 홈 구성 (vCustomize)
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: The customize screen: purpose, route, strings, actions and links, extracted from app.js.
related: [docs/architecture/screens-and-routes.md, docs/design/screens/README.md]
---

# 화면: 홈 구성 (vCustomize)

> **기록 방식:** `main` 브랜치(커밋 `3dbe4a1`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 역할
홈 화면 구역의 순서와 숨김을 바꿈.

## 위치
- 주소: `#/customize`
- 함수: `vCustomize` (`app/js/app.js` 1259 ~ 1267번째 줄, 9줄)

## 이 화면이 쓰는 문구 (16개 중 일부)
| 키 | 영어 | 한국어 |
|---|---|---|
| `moveUp` | Move up | 위로 |
| `moveDown` | Move down | 아래로 |
| `show` | Show | 표시 |
| `hide` | Hide | 숨기기 |
| `back` | Back | 뒤로 |
| `customizeTitle` | Customize Home | 홈 화면 편집 |
| `customizeSub` | Choose what Home shows and in what order. | 홈에 보일 항목과 순서를 고르세요. |
| `autoSaved` | Changes are saved automatically. | 변경 사항은 자동으로 저장돼요. |
| `shown` | SHOWN | 표시 중 |
| `assistant` | Assistant | 도우미 |
| `secd_assistant` | Type, speak or take a photo | 입력·음성·사진으로 기록 |
| `alwaysShown` | Always shown | 항상 표시 |
| `hidden` | HIDDEN | 숨김 |
| `resetDefault` | Reset to default | 기본값으로 되돌리기 |

사전에서 바로 찾지 못한 키(조합해서 만들거나 러시아어 파일에만 있는 것): `sec_`, `secd_`

## 누를 수 있는 동작 (`data-act`)
`move`, `toggleSec`, `resetLayout`

## 여기서 갈 수 있는 곳
직접 적힌 링크 없음 (공통 조각이나 동작 처리에서 이동).

## 쓰는 공통 조각
`top()`, `card()`

## 고칠 때
- 문구를 바꾸면 `app/js/i18n.js`(영어·한국어)와 `app/js/i18n-ru.js`(러시아어) 세 언어를 함께 고칩니다.
- 버튼 이름이 도우미의 앱 가이드(`supabase/functions/assistant/app_guide.js`)에 실려 있으면 그쪽도 고쳐야 단위 테스트가 통과합니다.
- 동작(`data-act`)의 처리는 이 함수가 아니라 파일 뒤쪽의 클릭 처리에 있습니다.
