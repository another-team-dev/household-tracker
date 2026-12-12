---
title: 테이블: categories (분류)
date: 2026-12-12
author: Namheon Kim
area: inventory
type: api
status: final
summary_en: The categories table: columns, the unique-name rule and what happens to items when a category is deleted.
related: [docs/data-model/items.md]
---

# 테이블: categories (분류)

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

사용자가 직접 만드는 분류입니다. 10/17 인터뷰 통찰("사람마다 자기만의 구조가 있다")과 맞닿는 부분입니다.

## 열
| 열 | 형식 | 설명 |
|---|---|---|
| `id` | uuid | 기본 키 |
| `household_id` | uuid | 집 |
| `name` | text | 1 ~ 60자 |
| `icon` | text | 기본 `box` |
| `color` | text | `#RRGGBB` 형식만. 기본 `#3182f6` |
| `sort_order` | integer | 표시 순서 |
| `created_at`, `updated_at` | timestamptz | |

## 규칙
- 같은 집 안에서 이름은 **대소문자 구분 없이 유일** (`categories_name_idx`)
- 분류를 지워도 **물품은 지워지지 않음**: `items.category_id`가 NULL("분류 없음")이 됨

두 번째 규칙은 프로토타입 감사의 I5("분류를 지우면 물품도 지워질 수 있다")를 구조로 막은 것입니다.

## 앱에서
- 정렬: `sort_order`, 그다음 이름 (`load()`)
- 도우미가 사진에서 "Food" 같은 분류를 돌려주면, 같은 이름이 있으면 그것을 쓰고 없으면 만듭니다 (`ensureCat`, `catNamed`)
- 12/11부터 도우미가 물품을 다른 분류로 옮길 수 있습니다 (PR #21)

## 권한
구성원이면 읽기·추가·수정·삭제 모두 가능.
