---
title: 화면: 도우미 채팅 (vAssistant)
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: The assistant screen: purpose, route, strings, actions and links, extracted from app.js.
related: [docs/architecture/screens-and-routes.md, docs/design/screens/README.md]
---

# 화면: 도우미 채팅 (vAssistant)

> **기록 방식:** `main` 브랜치(커밋 `c765534`)의 코드에서 **자동으로 추출한 목록**에, 코드를 읽고 쓴 짧은 설명을 붙인 문서입니다. 목록(문구, 동작 이름, 줄 번호)은 코드 그대로이고, 설명이 코드와 다르면 코드가 맞습니다.

## 역할
사진, 음성, 글로 물품을 추가·수정하는 AI 채팅.

## 위치
- 주소: `#/assistant`
- 함수: `vAssistant` (`app/js/app.js` 1110 ~ 1176번째 줄, 67줄)

## 이 화면이 쓰는 문구 (34개 중 일부)
| 키 | 영어 | 한국어 |
|---|---|---|
| `photoTag` | Photo | 사진 |
| `demoPhotoTag` | Photo of a milk carton | 우유 팩 사진 |
| `heardAs` | Heard as: {h} | 들린 그대로: {h} |
| `viewItem` | View {name} | {name} 보기 |
| `shoppingList` | Shopping list | 장보기 목록 |
| `reminders` | Reminders | 알림 |
| `archive` | Archive | 보관함 |
| `undo` | Undo | 되돌리기 |
| `addBack` | Add them back | 다시 추가 |
| `skip` | Skip | 건너뛰기 |
| `demoConfirmSave` | Save example | 시연 물품 저장 |
| `home` | Home | 홈 |
| `clearChat` | Clear chat | 대화 지우기 |
| `assistant` | Assistant | 도우미 |
| `assistantSub` | Add, update or ask in your own words | 편하게 말하면 추가·수정·검색해 드려요 |
| `aiTestMode` | The assistant is in test mode and may make mistakes. Check what it sav | 도우미는 시험 중이라 실수할 수 있어요. 저장된 내용을 확인해 주세요. |
| `aiIntro` | Add things by photo or by voice, or type below: | 사진이나 음성으로 추가하거나, 아래에 바로 입력하세요: |
| `addByPhoto` | Add by photo | 사진으로 추가 |
| `addByVoice` | Add by voice | 음성으로 추가 |
| `addManuallyBtn` | Add item by hand | 직접 물품 추가 |
| `demoIntro` | See how adding by photo or by voice will work: | 사진이나 음성으로 추가하는 모습을 미리 보세요: |
| `demoPlayPhoto` | Play the photo example | 사진 예시 보기 |

사전에서 바로 찾지 못한 키(조합해서 만들거나 러시아어 파일에만 있는 것): `items`

## 누를 수 있는 동작 (`data-act`)
`demoReply`, `chatUndo`, `chatRedo`, `decideDemoVoice`, `clearChat`, `aiPhoto`, `aiVoice`, `demoPhoto`, `demoVoice`

## 여기서 갈 수 있는 곳
`#/item`, `#/shopping`, `#/alerts`, `#/archive`, `#/edit`

## 쓰는 공통 조각
`top()`, `aiComposer()`, `nav()`

## 고칠 때
- 문구를 바꾸면 `app/js/i18n.js`(영어·한국어)와 `app/js/i18n-ru.js`(러시아어) 세 언어를 함께 고칩니다.
- 버튼 이름이 도우미의 앱 가이드(`supabase/functions/assistant/app_guide.js`)에 실려 있으면 그쪽도 고쳐야 단위 테스트가 통과합니다.
- 동작(`data-act`)의 처리는 이 함수가 아니라 파일 뒤쪽의 클릭 처리에 있습니다.
