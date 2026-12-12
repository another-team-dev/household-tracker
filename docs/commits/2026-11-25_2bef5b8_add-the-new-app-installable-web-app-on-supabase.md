---
title: 커밋 2bef5b8: Add the new app: installable web app on Supabase
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Fact sheet for commit 2bef5b8 (2026-11-25): Add the new app: installable web app on Supabase
event_date: 2026-11-25
related: [docs/commits/README.md]
---

# 커밋 2bef5b8: Add the new app: installable web app on Supabase

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `2bef5b8` (4번째 / 전체 97개) |
| 날짜 | 2026-11-25 |
| 작성자 | Antonina Chibisova |
| 크기 | 파일 14개, +867줄 / -0줄 |

## 커밋 메시지 (원문)
```
Add the new app: installable web app on Supabase

First version of the PWA that replaces the Apps Script prototype:
guest sign-in, home with total count and categories, item list with
filters and search, item page with "opened today / another date",
any number of collapsible reminder rules per item, shopping list,
home customisation, English and Korean.

Fixes carried over from the audit: a new item is always visible on
Home, list filters reset when the list is reopened, "use within N days
after opening" needs no opening date, un-ticking a purchase leaves no
empty item, deleting a category keeps its items, every change has Undo.

The assistant and phone notifications are placeholders for now.
Adds the user_settings table for the per-person Home layout.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `.nojekyll` | 새 파일 | 0 | 0 |
| `README.md` | 수정 | 13 | 0 |
| `app/icons/icon-192.png` | 새 파일 | - | - |
| `app/icons/icon-512.png` | 새 파일 | - | - |
| `app/icons/icon.svg` | 새 파일 | 1 | 0 |
| `app/index.html` | 새 파일 | 22 | 0 |
| `app/js/api.js` | 새 파일 | 75 | 0 |
| `app/js/app.js` | 새 파일 | 570 | 0 |
| `app/js/config.js` | 새 파일 | 4 | 0 |
| `app/js/i18n.js` | 새 파일 | 65 | 0 |
| `app/manifest.webmanifest` | 새 파일 | 13 | 0 |
| `app/styles.css` | 새 파일 | 69 | 0 |
| `app/sw.js` | 새 파일 | 11 | 0 |
| `supabase/migrations/20261125000002_user_settings.sql` | 새 파일 | 24 | 0 |

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `appName` | Household Tracker | 집기록 |
| `startGuest` | Start without an account | 계정 없이 시작하기 |
| `haveCode` | Someone at home already uses it? Enter the family code | 가족이 이미 쓰고 있나요? 가족 코드를 입력하세요 |
| `loading` | Loading… | 불러오는 중… |
| `undo` | Undo | 되돌리기 |
| `home` | Home | 홈 |
| `myHome` | My home | 우리 집 |
| `assistCard` | Tell the assistant what you bought or used | 산 것, 쓴 것을 도우미에게 말해 주세요 |
| `assistantSub` | Add, update or ask in your own words | 편하게 말하면 추가·수정·검색해 드려요 |
| `needsAttention` | Needs attention | 확인이 필요해요 |
| `categories` | Categories | 카테고리 |
| `categoriesSub` | A category can be a place (Fridge) or a type (Medicine). | 카테고리는 장소(냉장고)나 종류(의약품) 어느 쪽이든 괜찮아요. |
| `nItems` | {n} item{s} | {n}개 |
| `recentlyAdded` | Recently added | 최근 추가 |
| `shoppingList` | Shopping list | 장보기 목록 |
| `customizeHome` | Customize this screen | 홈 화면 편집 |
| `sec_attention` | Needs attention | 확인이 필요해요 |
| `noDate` | No date | 날짜 없음 |
| `searchResults` | Search results | 검색 결과 |
| `fAll` | All | 전체 |

그 밖에 29개.

## 살펴볼 점
- DB 마이그레이션이 포함됩니다. 프런트엔드보다 먼저 Supabase에 적용해야 합니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 문서가 함께 들어갔습니다: `README.md`

## 앞뒤 커밋
- 이전: `e5726f6` Add live-test results to the prototype audit
- 다음: `622fa19` Add end-to-end test for the app
