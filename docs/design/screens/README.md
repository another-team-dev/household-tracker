---
title: screens 폴더 안내
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: Index of the per-screen documents.
related: [docs/architecture/screens-and-routes.md]
---

# screens 폴더 안내

> **기록 방식:** `main` 브랜치(커밋 `3dbe4a1`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

화면 하나에 문서 하나입니다. 전체 지도는 `docs/architecture/screens-and-routes.md`에 있습니다.

| 화면 | 주소 | 함수 | 문서 |
|---|---|---|---|
| 첫 화면 | `(로그인 전)` | `vWelcome` | [welcome.md](welcome.md) |
| 온보딩 | `(새 게스트)` | `vOnboarding` | [onboarding.md](onboarding.md) |
| 홈 | `#/home` | `vHome` | [home.md](home.md) |
| 물품 목록 | `#/items` | `vItems` | [items.md](items.md) |
| 물품 상세 | `#/item/<id>` | `vItem` | [item.md](item.md) |
| 물품 추가·수정 양식 | `#/edit` | `vEdit` | [edit.md](edit.md) |
| 알림 규칙 편집 | `#/reminders` | `vReminders` | [reminders.md](reminders.md) |
| 알림 목록 | `#/alerts` | `vAlerts` | [alerts.md](alerts.md) |
| 도우미 채팅 | `#/assistant` | `vAssistant` | [assistant.md](assistant.md) |
| 설정 | `#/more` | `vMore` | [more.md](more.md) |
| 장보기 목록 | `#/shopping` | `vShopping` | [shopping.md](shopping.md) |
| 보관함 | `#/archive` | `vArchive` | [archive.md](archive.md) |
| 홈 구성 | `#/customize` | `vCustomize` | [customize.md](customize.md) |
| 분류 관리 | `#/categories` | `vCategories` | [categories.md](categories.md) |

## 문서에 있는 것
역할, 코드 위치, 화면에 나오는 문구(영어·한국어), 누를 수 있는 동작 이름, 이동할 수 있는 곳, 쓰는 공통 조각.

## 문서에 없는 것
화면 캡처, 시각 디자인의 이유. 재디자인의 의도는 담당자(Beomsoon)의 설명이 필요합니다.
