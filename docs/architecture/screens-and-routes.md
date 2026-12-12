---
title: 화면 12개와 주소
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: The twelve screens, their hash routes and the view function behind each.
related: [docs/architecture/frontend-structure.md, docs/ux-3c-review.md]
---

# 화면 12개와 주소

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

주소는 `#/이름/id?옵션` 형태의 해시입니다. `route()`가 `{ name, id, q }`로 나눕니다.

## 로그인 전·직후 (주소와 무관)
| 조건 | 화면 | 함수 |
|---|---|---|
| 로그인 안 됨 | 첫 화면: "계정 없이 시작", Google(준비 중), 집 ID로 열기 | `vWelcome` |
| 자료 읽는 중 | "불러오는 중" | |
| 새 게스트 | 온보딩 4단계 | `vOnboarding` |

## 화면 (`VIEWS`)
| 주소 | 화면 | 함수 |
|---|---|---|
| `#/home` | 홈: 확인 필요, 장보기, 분류, 최근, 부족 | `vHome` |
| `#/items`, `#/items/<분류>` | 물품 목록 (필터, 검색) | `vItems` |
| `#/item/<id>` | 물품 상세와 동작 버튼 | `vItem` |
| `#/edit`, `#/edit/<id>` | 물품 추가·수정 양식 | `vEdit` |
| `#/reminders/…` | 알림 규칙 편집 | `vReminders` |
| `#/alerts` | 알림 목록 (하단 탭 "알림") | `vAlerts` |
| `#/assistant` | 도우미 채팅 | `vAssistant` |
| `#/more` | 설정 | `vMore` |
| `#/shopping` | 장보기 목록 | `vShopping` |
| `#/archive` | 보관함 | `vArchive` |
| `#/customize` | 홈 구성 바꾸기 | `vCustomize` |
| `#/categories` | 분류 관리 | `vCategories` |

`id` 자리에 무엇이 오는지(분류, 물품, 새 항목)는 화면마다 다르며 위 표의 형태는 대표적인 예입니다. 모르는 이름은 홈으로 갑니다 (`VIEWS[r.name] || vHome`).

## 하단 탭 3개
홈, 도우미, 알림. 알림 탭에는 확인이 필요한 물품 수 + 때가 된 구매 알림 수가 점으로 표시됩니다.

## 온보딩 4단계 (`ONBOARDING`)
1. 우리 집 (홈)
2. 추가하기 (도우미)
3. 장보기 목록
4. 알림

진행 단계는 브라우저에 기억되어 중간에 닫아도 이어집니다. 건너뛰기가 있습니다. 2회차 사용성 테스트 13번("온보딩이 필요하다")에 대한 구현이며 Beomsoon이 12/11에 넣었습니다.

## 특별한 주소
- `#/item/<id>?later=5` 또는 `?later=tomorrow`: 푸시 알림의 버튼에서 들어오는 주소. 앱이 주소를 먼저 깨끗이 바꾼 뒤(새로고침해도 반복되지 않게) 알림을 미룹니다.
- `#/items?focus=…`: 검색창에 바로 커서

## 푸시가 열 수 있는 주소 (서비스 워커가 제한)
`shopping` 또는 `item/<uuid>`만 허용하고, 그 밖의 값은 모두 `alerts`로 보냅니다. 서버가 이상한 값을 보내도 앱의 다른 곳으로 가지 않습니다.

## 3C 리뷰와의 관계
11/29 Antonina의 리뷰는 당시의 15개 화면을 폰 크기(390 × 844)로 점검했습니다. 12/3 재디자인으로 화면 구성이 바뀌었으므로, 위 표는 **재디자인 이후** 기준입니다.
