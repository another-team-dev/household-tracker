---
title: 커밋 4760391: feat(onboarding): highlight AI chat, photos, and voice
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Fact sheet for commit 4760391 (2026-12-11): feat(onboarding): highlight AI chat, photos, and voice
event_date: 2026-12-11
related: [docs/commits/README.md]
---

# 커밋 4760391: feat(onboarding): highlight AI chat, photos, and voice

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `4760391` (65번째 / 전체 98개) |
| 날짜 | 2026-12-11 |
| 작성자 | Beomsoon Park |
| 종류 | `feat`, 범위 `onboarding` |
| 크기 | 파일 5개, +33줄 / -15줄 |

## 커밋 메시지 (원문)
```
feat(onboarding): highlight AI chat, photos, and voice
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 10 | 4 |
| `app/js/i18n-ru.js` | 수정 | 5 | 3 |
| `app/js/i18n.js` | 수정 | 5 | 3 |
| `app/styles.css` | 수정 | 8 | 2 |
| `tests/pilot_e2e.py` | 수정 | 5 | 3 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `vWelcome`, `onboardingPreview`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `tourAddTitle` | Chat with AI to add items | AI와 대화해 물품을 추가해요 |
| `tourAddBody` | Tap Add with Assistant to start a chat. It can read items and dates from photos and recogn | ‘도우미로 추가’를 눌러 대화를 시작해요. AI가 사진 속 물품과 날짜를 읽고, 말한 내용도 인식해요. |
| `tourAddExample` | Add 2 cartons of milk. | 우유 2팩 추가해 줘. |
| `tourAddReply` | I added 2 cartons of milk. | 우유 2팩을 추가했어요. |
| `tourChatMode` | Chat | 채팅으로 추가 |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `01db78e` feat(onboarding): guide new guests through the app
- 다음: `5a9ae68` fix(api-ai): offer the camera and the gallery separately for photos
