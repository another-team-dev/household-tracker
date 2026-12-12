---
title: 커밋 01db78e: feat(onboarding): guide new guests through the app
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Fact sheet for commit 01db78e (2026-12-11): feat(onboarding): guide new guests through the app
event_date: 2026-12-11
related: [docs/commits/README.md]
---

# 커밋 01db78e: feat(onboarding): guide new guests through the app

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `01db78e` (64번째 / 전체 98개) |
| 날짜 | 2026-12-11 |
| 작성자 | Beomsoon Park |
| 종류 | `feat`, 범위 `onboarding` |
| 크기 | 파일 7개, +209줄 / -10줄 |

## 커밋 메시지 (원문)
```
feat(onboarding): guide new guests through the app
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 91 | 4 |
| `app/js/i18n-ru.js` | 수정 | 11 | 0 |
| `app/js/i18n.js` | 수정 | 11 | 0 |
| `app/styles.css` | 수정 | 26 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `tests/e2e.py` | 수정 | 3 | 3 |
| `tests/pilot_e2e.py` | 수정 | 66 | 2 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `DEFAULT_LAYOUT`, `enter`, `vWelcome`, `render`, `A`, `start`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `tourProgress` | Step {step} of {total} | {total}단계 중 {step}단계 |
| `tourPrevious` | Previous | 이전 |
| `tourHomeTitle` | See what’s at home | 우리 집 물품을 한눈에 |
| `tourHomeBody` | Open the full list from Home and see which items are due soon. | 홈에서 전체 물품을 열어 보고, 기한이 다가오는 물품을 확인해요. |
| `tourAddTitle` | Add an item with Assistant | 도우미로 물품 추가하기 |
| `tourAddBody` | Choose Add with Assistant in the item form. Send a photo, speak, or type. | 물품 추가 화면에서 도우미로 추가를 눌러 사진, 음성, 글로 기록해요. |
| `tourAddInputs` | Photo, voice or text | 사진·음성·글 |
| `tourShopTitle` | Keep a shopping list | 살 물건을 장보기 목록에 |
| `tourShopBody` | Add what you need. Tick it off after buying to add it to your inventory. | 필요한 물건을 적고, 구매한 뒤 체크하면 재고에 추가돼요. |
| `tourAlertsTitle` | Get reminders before items expire | 기한이 오기 전에 알림 받기 |
| `tourAlertsBody` | Check what’s due in Reminders. Turn on device notifications in Settings to get alerts when | 알림 탭에서 기한을 확인해요. 앱을 닫아도 받으려면 설정에서 기기 푸시 알림을 켜세요. |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `ed35e7b` feat(assistant): continue item forms in chat
- 다음: `4760391` feat(onboarding): highlight AI chat, photos, and voice
