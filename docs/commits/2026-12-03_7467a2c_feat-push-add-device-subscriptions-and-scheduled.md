---
title: 커밋 7467a2c: feat(push): add device subscriptions and scheduled delivery
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Fact sheet for commit 7467a2c (2026-12-03): feat(push): add device subscriptions and scheduled delivery
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 7467a2c: feat(push): add device subscriptions and scheduled delivery

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `7467a2c` (25번째 / 전체 98개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `feat`, 범위 `push` |
| 크기 | 파일 11개, +326줄 / -6줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
feat(push): add device subscriptions and scheduled delivery
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/api.js` | 수정 | 2 | 0 |
| `app/js/app.js` | 수정 | 27 | 4 |
| `app/js/config.js` | 수정 | 3 | 0 |
| `app/js/i18n.js` | 수정 | 10 | 0 |
| `app/js/push.js` | 새 파일 | 38 | 0 |
| `app/sw.js` | 수정 | 30 | 2 |
| `docs/web-push.md` | 새 파일 | 40 | 0 |
| `supabase/config.toml` | 새 파일 | 9 | 0 |
| `supabase/functions/_shared/push.mjs` | 새 파일 | 22 | 0 |
| `supabase/functions/send-reminders/index.ts` | 새 파일 | 58 | 0 |
| `supabase/migrations/20261203072904_web_push_delivery.sql` | 새 파일 | 87 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `vWelcome`, `vReminders`, `purchaseRow`, `DEMO`, `A`, `start`
- `app/js/api.js`: `supabaseApi`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `pushTitle` | Phone notifications | 기기 푸시 알림 |
| `pushOn` | Turn on notifications | 기기 알림 켜기 |
| `pushOff` | Turn off notifications | 기기 알림 끄기 |
| `push_available` | Receive reminders even when the app is closed. | 앱을 닫아도 이 기기에서 알림을 받을 수 있어요. |
| `push_unconfigured` | Phone notifications are not configured yet. Check the Reminders tab for now. | 기기 알림을 준비 중이에요. 지금은 알림 탭에서 확인할 수 있어요. |
| `push_unsupported` | This browser cannot receive push. On iPhone or iPad, add the app to your Home Screen and o | 이 브라우저에서는 푸시를 받을 수 없어요. iPhone·iPad에서는 홈 화면에 앱을 추가해 열어 주세요. |
| `push_blocked` | Notifications are blocked. To receive them, allow this site in your browser settings. | 알림이 차단됐어요. 받으려면 브라우저 설정에서 이 사이트의 알림을 허용해 주세요. |
| `push_mock` | Device notifications are off in the local preview. | 로컬 미리보기에서는 기기 알림을 보내지 않아요. |
| `pushError` | Could not change your notification settings. Try again. | 기기 알림 설정을 바꾸지 못했어요. 다시 시도해 주세요. |
| `inAppNotice` | Check expiry and shopping reminders here. Phone notifications are managed under More. | 기한과 구매 알림을 여기서 확인해요. 기기 알림은 더보기에서 설정할 수 있어요. |

## 살펴볼 점
- DB 마이그레이션이 포함됩니다. 프런트엔드보다 먼저 Supabase에 적용해야 합니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 문서가 함께 들어갔습니다: `docs/web-push.md`

## 앞뒤 커밋
- 이전: `233b45a` fix(household): explain the owner-only rename rule
- 다음: `648916e` fix(assistant): confirm before saving demo items
