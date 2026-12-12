---
title: prototype/operations 폴더 안내
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: Index of the twenty server operations of the Apps Script prototype.
related: [docs/prototype/overview.md]
---

# prototype/operations 폴더 안내

> **기록 방식:** `main` 브랜치(커밋 `3dbe4a1`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

프로토타입의 서버 동작 20가지를 하나씩 정리했습니다. `TEAM_GUIDE_v2.md` 6.4의 "이미 있는 것을 문서화" 과제에 해당합니다.

| 동작 | 하는 일 | 새 앱에서 |
|---|---|---|
| [`enter`](enter.md) | 입력한 ID로 작업 공간을 정하고 상태를 읽어 돌려줍니다. 앱에 들어올 때 처음 부릅니다. | `join_household` 또는 자동 `create_household` 뒤 `load()` |
| [`bootstrap`](bootstrap.md) | 현재 상태를 다시 읽고 알림을 새로 계산해 돌려줍니다. | `load()` |
| [`chat`](chat.md) | 도우미에게 메시지(글, 첨부)를 보냅니다. | `assistant` Edge Function |
| [`chatDemo`](chat-demo.md) | 미리 정해 둔 답으로 동작하는 시연용 대화입니다. | `?mock&assistant`의 정해진 답 |
| [`chatConfirm`](chat-confirm.md) | 도우미가 제안한 변경을 승인해 적용합니다. | 없어짐: 바로 저장 + 되돌리기 |
| [`chatCancel`](chat-cancel.md) | 도우미가 제안한 변경을 취소합니다. | 없어짐: 되돌리기 |
| [`clearChat`](clear-chat.md) | 대화 기록을 지웁니다. | 브라우저의 대화 기록 지우기 |
| [`saveItem`](save-item.md) | 물품을 추가하거나 수정합니다. | `api.insert` / `api.update` (`items`) |
| [`saveCategory`](save-category.md) | 분류를 추가하거나 수정합니다. | `api.insert` / `api.update` (`categories`) |
| [`deletePreview`](delete-preview.md) | 지우기 전에 무엇이 함께 지워지는지 미리 보여 줍니다. | 없어짐: 분류를 지워도 물품은 남도록 구조를 바꿈 |
| [`deleteCommit`](delete-commit.md) | 미리 보기에서 확인한 삭제를 실행합니다. | 보관함으로 옮기기, "완전히 삭제"는 별도 확인 |
| [`quickAction`](quick-action.md) | 물품의 빠른 동작(사용, 교체 등)을 처리합니다. | `patchItem`, `archiveItem` |
| [`undo`](undo.md) | 직전 변경을 되돌립니다. | 화면의 되돌리기(이전 값 복원) |
| [`shoppingAdd`](shopping-add.md) | 장보기 목록에 항목을 추가합니다. | `api.insert` (`shopping_entries`) |
| [`shoppingToggle`](shopping-toggle.md) | 장보기 항목을 체크하거나 해제합니다. | `updatePendingShopping` |
| [`shoppingDelete`](shopping-delete.md) | 장보기 항목을 지웁니다. | `removePendingShopping` |
| [`dismissNotification`](dismiss-notification.md) | 알림을 닫습니다. | `items.snoozed_until`, 알림 화면 |
| [`settings`](settings.md) | 설정을 저장합니다. | `user_settings` |
| [`seedExamples`](seed-examples.md) | 예시 물품을 채워 넣습니다. | 새 앱에는 없음 (온보딩으로 대체, `TO VERIFY`) |
| [`supportSend`](support-send.md) | 개발자에게 문의를 보냅니다. 공유 웹 앱에서는 쓸 수 없다고 응답합니다. | 새 앱에는 없음 |

## 주의
"하는 일"은 동작 이름과 처리 함수의 코드를 읽고 쓴 한 줄 설명입니다. 인자와 응답의 정확한 모양은 각 문서의 코드 인용과 `apps-script/Code.gs`를 보세요.
