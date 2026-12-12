---
title: 화면: 온보딩 (vOnboarding)
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: The onboarding screen: purpose, route, strings, actions and links, extracted from app.js.
related: [docs/architecture/screens-and-routes.md, docs/design/screens/README.md]
---

# 화면: 온보딩 (vOnboarding)

> **기록 방식:** `main` 브랜치(커밋 `3dbe4a1`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 역할
새 게스트에게 네 단계로 앱을 소개. 건너뛸 수 있고 단계가 브라우저에 기억됨.

## 위치
- 주소: `(새 게스트)`
- 함수: `vOnboarding` (`app/js/app.js` 416 ~ 470번째 줄, 55줄)

## 이 화면이 쓰는 문구 (27개 중 일부)
| 키 | 영어 | 한국어 |
|---|---|---|
| `appName` | Household Tracker | 집기록 |
| `skip` | Skip | 건너뛰기 |
| `tourProgress` | Step {step} of {total} | {total}단계 중 {step}단계 |
| `tourPrevious` | Previous | 이전 |
| `tourStart` | Get started | 시작하기 |
| `tourNext` | Next | 다음 |
| `tipWhat` | What is this? | 이게 뭔가요? |
| `needsAttention` | Needs attention | 확인이 필요해요 |
| `seeAll` | See all {n} | {n}개 모두 보기 |
| `reminders` | Reminders | 알림 |
| `nothingNowLater` | Nothing right now. {n} reminder{s} put off until later. | 지금은 없어요. 나중으로 미룬 알림이 {n}개 있어요. |
| `nothingDue` | Nothing is due in the next 7 days. | 7일 안에 기한이 끝나는 물품이 없어요. |
| `nItems` | {n} item{s} | {n}개 |
| `nDue` | {n} due soon | 임박 {n}개 |
| `categories` | Categories | 카테고리 |
| `edit` | Edit | 편집 |
| `allItems` | All items | 전체 물품 |
| `uncategorized` | No category | 카테고리 없음 |
| `newCategory` | + New category | + 새 카테고리 |
| `recentlyAdded` | Recently added | 최근 추가 |
| `noItemsYet` | No items yet. Add your first one. | 아직 물품이 없어요. 첫 물품을 추가해 보세요. |
| `shoppingList` | Shopping list | 장보기 목록 |

## 누를 수 있는 동작 (`data-act`)
`endOnboarding`, `onboardingStep`, `tip`, `newCat`

## 여기서 갈 수 있는 곳
`#/alerts`, `#/categories`, `#/shopping`

## 쓰는 공통 조각
`onboardingPreview()`, `card()`, `itemRow()`, `empty()`

## 고칠 때
- 문구를 바꾸면 `app/js/i18n.js`(영어·한국어)와 `app/js/i18n-ru.js`(러시아어) 세 언어를 함께 고칩니다.
- 버튼 이름이 도우미의 앱 가이드(`supabase/functions/assistant/app_guide.js`)에 실려 있으면 그쪽도 고쳐야 단위 테스트가 통과합니다.
- 동작(`data-act`)의 처리는 이 함수가 아니라 파일 뒤쪽의 클릭 처리에 있습니다.
