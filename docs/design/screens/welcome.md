---
title: 화면: 첫 화면 (vWelcome)
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: The welcome screen: purpose, route, strings, actions and links, extracted from app.js.
related: [docs/architecture/screens-and-routes.md, docs/design/screens/README.md]
---

# 화면: 첫 화면 (vWelcome)

> **기록 방식:** `main` 브랜치(커밋 `3dbe4a1`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 역할
로그인하지 않은 사람이 보는 화면. 계정 없이 시작, Google(준비 중), 집 ID로 열기.

## 위치
- 주소: `(로그인 전)`
- 함수: `vWelcome` (`app/js/app.js` 355 ~ 387번째 줄, 33줄)

## 이 화면이 쓰는 문구 (12개 중 일부)
| 키 | 영어 | 한국어 |
|---|---|---|
| `appName` | Household Tracker | 집기록 |
| `tagline` | Know what is at home and use it before it expires. | 집에 있는 물건을 기억하고, 기한 전에 쓰도록 알려 드려요. |
| `startGuest` | Start without an account | 계정 없이 시작하기 |
| `withGoogle` | Continue with Google | Google로 계속하기 |
| `googleSoon` | Google sign-in is coming soon. | Google 로그인은 준비 중이에요. |
| `haveCode` | Open with a home ID | 집 ID로 열기 |
| `codePlaceholder` | Home ID | 집 ID |
| `join` | Open | 열기 |
| `homeIdHelp` | What is a home ID? | 집 ID가 무엇인가요? |
| `tip_code` | A home ID lets you reopen the same inventory on another phone or after | 집 ID를 입력하면 다른 휴대폰이나 로그아웃한 뒤에도 같은 집의 물품 목록을 열 수 있어요 |
| `settings` | Settings | 설정 |
| `homeIdPrivacy` | Anyone with the ID can open that home, so share it only with people yo | ID를 아는 사람은 같은 집을 열 수 있으니 함께 사는 사람에게만 공유해 주세요. |

## 누를 수 있는 동작 (`data-act`)
`guest`

## 여기서 갈 수 있는 곳
직접 적힌 링크 없음 (공통 조각이나 동작 처리에서 이동).

## 쓰는 공통 조각
`langSwitch()`, `floating()`

## 고칠 때
- 문구를 바꾸면 `app/js/i18n.js`(영어·한국어)와 `app/js/i18n-ru.js`(러시아어) 세 언어를 함께 고칩니다.
- 버튼 이름이 도우미의 앱 가이드(`supabase/functions/assistant/app_guide.js`)에 실려 있으면 그쪽도 고쳐야 단위 테스트가 통과합니다.
- 동작(`data-act`)의 처리는 이 함수가 아니라 파일 뒤쪽의 클릭 처리에 있습니다.
