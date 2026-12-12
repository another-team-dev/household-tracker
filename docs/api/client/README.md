---
title: api/client 폴더 안내
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: Index of the per-method documents for the browser data interface.
related: [docs/architecture/data-access-layer.md]
---

# api/client 폴더 안내

> **기록 방식:** `main` 브랜치(커밋 `c765534`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

`app/js/api.js`의 메서드 하나에 문서 하나입니다. 전체 설명은 `docs/architecture/data-access-layer.md`.

| 메서드 | 하는 일 |
|---|---|
| [`user`](user.md) | 지금 로그인한 사용자를 돌려줍니다. 없으면 null. |
| [`signInGuest`](sign-in-guest.md) | 익명(게스트) 사용자로 로그인합니다. |
| [`signOut`](sign-out.md) | 로그아웃합니다. |
| [`households`](households.md) | 내가 구성원인 집 목록을 역할과 함께, 최근 참여 순으로 돌려줍니다. |
| [`rpc`](rpc.md) | DB 함수를 이름으로 부릅니다. |
| [`select`](select.md) | 한 테이블에서 한 집의 모든 행을 읽습니다. |
| [`insert`](insert.md) | 한 줄을 추가하고 저장된 행을 돌려받습니다. |
| [`update`](update.md) | 한 줄을 id로 수정하고 수정된 행을 돌려받습니다. |
| [`remove`](remove.md) | 한 줄을 id로 지웁니다. |
| [`updatePendingShopping`](update-pending-shopping.md) | 아직 안 산 장보기 항목만, 수량이 예상과 같을 때만 수정합니다. 아니면 null. |
| [`removePendingShopping`](remove-pending-shopping.md) | 아직 안 산 장보기 항목만 지웁니다. 아니면 null. |
| [`insertItems`](insert-items.md) | 물품 여러 개를 한 번에 추가합니다. |
| [`askAssistant`](ask-assistant.md) | 도우미에게 요청을 보냅니다. 실행 위치(로컬 서버, Supabase 함수)는 설정에 따라 갈리고, 오류에는 화면이 설명할 코드를 붙입니다. |
| [`savePushSubscription`](save-push-subscription.md) | 이 기기의 푸시 구독을 저장합니다. 같은 주소면 덮어씁니다. |
| [`removePushSubscription`](remove-push-subscription.md) | 이 기기의 푸시 구독을 지웁니다. |
| [`settings`](settings.md) | 사용자 설정 한 줄을 읽습니다. 없으면 null. |
| [`saveSettings`](save-settings.md) | 사용자 설정을 저장합니다. 없으면 만들고 있으면 고칩니다. |

## 규칙
- 화면 코드(`app.js`)는 Supabase를 직접 부르지 않고 이 메서드만 씁니다.
- 새 메서드를 더하면 Supabase 구현과 mock 구현 **둘 다**에 넣습니다. 한쪽에만 있으면 자동 검사(`?mock`)에서 드러나지 않는 차이가 생깁니다.
