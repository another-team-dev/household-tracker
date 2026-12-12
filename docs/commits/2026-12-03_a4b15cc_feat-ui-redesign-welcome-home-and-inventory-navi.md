---
title: 커밋 a4b15cc: feat(ui): redesign welcome, home and inventory navigation
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Fact sheet for commit a4b15cc (2026-12-03): feat(ui): redesign welcome, home and inventory navigation
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 a4b15cc: feat(ui): redesign welcome, home and inventory navigation

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `a4b15cc` (15번째 / 전체 98개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `feat`, 범위 `ui` |
| 크기 | 파일 25개, +4925줄 / -0줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
feat(ui): redesign welcome, home and inventory navigation
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `.gitignore` | 새 파일 | 8 | 0 |
| `.nojekyll` | 새 파일 | 0 | 0 |
| `README.md` | 새 파일 | 39 | 0 |
| `TEAM_GUIDE_v2.md` | 새 파일 | 735 | 0 |
| `app/icons/icon-192.png` | 새 파일 | - | - |
| `app/icons/icon-512.png` | 새 파일 | - | - |
| `app/icons/icon.svg` | 새 파일 | 1 | 0 |
| `app/index.html` | 새 파일 | 22 | 0 |
| `app/js/api.js` | 새 파일 | 75 | 0 |
| `app/js/app.js` | 새 파일 | 866 | 0 |
| `app/js/config.js` | 새 파일 | 4 | 0 |
| `app/js/i18n.js` | 새 파일 | 130 | 0 |
| `app/manifest.webmanifest` | 새 파일 | 13 | 0 |
| `app/styles.css` | 새 파일 | 247 | 0 |
| `app/sw.js` | 새 파일 | 11 | 0 |
| `apps-script/Code.gs` | 새 파일 | 1281 | 0 |
| `apps-script/Index.html` | 새 파일 | 702 | 0 |
| `apps-script/appsscript.json` | 새 파일 | 17 | 0 |
| `docs/audit-v1.3.3.md` | 새 파일 | 85 | 0 |
| `docs/ux-3c-review.md` | 새 파일 | 64 | 0 |
| `supabase/migrations/20261125000001_core_schema.sql` | 새 파일 | 416 | 0 |
| `supabase/migrations/20261125000002_user_settings.sql` | 새 파일 | 24 | 0 |
| `supabase/migrations/20261125000003_snooze_and_date_format.sql` | 새 파일 | 6 | 0 |
| `supabase/migrations/20261125000004_archive_and_reminder_defaults.sql` | 새 파일 | 20 | 0 |
| `tests/e2e.py` | 새 파일 | 159 | 0 |

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `appName` | Household Tracker | 집기록 |
| `startGuest` | Start without an account | 계정 없이 시작하기 |
| `guestMockNote` | Preview data resets when you reload. | 미리보기 데이터는 새로고침하면 초기화돼요. |
| `otherSignIn` | Other ways to sign in | 다른 로그인 방법 |
| `notAvailable` | This action is not available yet. Please start without an account for now. | 아직 사용할 수 없는 기능이에요. 지금은 계정 없이 시작해 주세요. |
| `haveCode` | Already have a home ID? Enter it to open your home | 집 ID가 있나요? 입력하면 내 집이 열려요 |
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

그 밖에 63개.

## 살펴볼 점
- DB 마이그레이션이 포함됩니다. 프런트엔드보다 먼저 Supabase에 적용해야 합니다.
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 문서가 함께 들어갔습니다: `README.md`, `TEAM_GUIDE_v2.md`, `docs/audit-v1.3.3.md`, `docs/ux-3c-review.md`

## 앞뒤 커밋
- 이전: `f51c9bf` docs: add team guide v2
- 다음: `8f8b356` feat(ui): restyle forms, assistant and feedback
