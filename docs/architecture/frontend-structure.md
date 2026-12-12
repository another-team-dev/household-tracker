---
title: 프런트엔드 구조: app.js 한 파일
date: 2026-12-12
author: Namheon Kim
area: design
type: guide
status: final
summary_en: How app/js/app.js is organised: state, helpers, view functions, the assistant chat and event handling.
related: [docs/architecture/screens-and-routes.md, docs/architecture/data-access-layer.md]
---

# 프런트엔드 구조: app.js 한 파일

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

앱의 화면과 동작은 `app/js/app.js` 한 파일(1,799줄)에 있습니다. 프레임워크와 빌드 단계가 없습니다.

## 동작 방식
1. 상태는 전역 객체 `S` 하나 (`S.user`, `S.hh`, `S.items`, `S.cats`, `S.rules`, `S.shop`, `S.chat` 등)
2. 화면은 **문자열을 돌려주는 함수** `v이름()` (예: `vHome`, `vItem`)
3. `render()`가 지금 주소에 맞는 화면 함수를 불러 `#app`의 내용을 통째로 바꿈
4. 무언가 바뀌면 다시 `render()`

## 파일 안의 순서
| 줄 (대략) | 내용 | 대표 함수 |
|---|---|---|
| 1 ~ 80 | 작은 도구: 날짜, 수량, 급한 정도 | `today`, `addDays`, `diff`, `urgency`, `needsAttention` |
| 79 ~ 230 | 주소, 알림 띠(toast), 대화 상자, 입력 검사 | `route`, `go`, `toast`, `ask`, `choose`, `check` |
| 231 ~ 315 | 자료 읽기, 시작, 물품 고치기·보관 | `load`, `enter`, `patchItem`, `archiveItem` |
| 316 ~ 470 | 공통 조각, 첫 화면, 온보딩 | `nav`, `vWelcome`, `vOnboarding` |
| 471 ~ 735 | 홈, 목록, 물품, 양식, 알림 | `vHome`, `vItems`, `vItem`, `vEdit`, `vReminders`, `vAlerts` |
| 738 ~ 1175 | **도우미 채팅** | `askAI`, `aiOp`, `applyAssistantChanges`, `toggleVoice`, `vAssistant` |
| 1177 ~ 1275 | 설정, 장보기, 보관함, 홈 구성, 분류 | `vMore`, `vShopping`, `vArchive`, `vCustomize`, `vCategories` |
| 1276 ~ 1325 | 그리기 | `render` |
| 1325 ~ 1778 | 클릭·입력 처리, 저장 | `saveItem`, `ownRule`, `toggleShop` |
| 1779 ~ | 시작 | `start` |

가장 큰 덩어리는 도우미 채팅(약 440줄, 전체의 4분의 1)입니다.

## 되풀이되는 패턴
- **`run(fn)`**: 비동기 동작을 감싸 "처리 중" 표시와 오류 표시를 맡음
- **`friendly(error)`**: DB 오류를 사용자가 읽을 문장으로
- **Undo**: `patchItem`은 바꾸기 전 값을 기억해 두고 알림 띠에 되돌리기를 붙임 (주석: "정확히 이전 값을 복원하는 되돌리기를 제안")
- **`esc()`**: 화면에 넣는 모든 사용자 글자를 이스케이프

## 다시 그릴 때 잃지 않으려는 것들 (`render` 안의 처리)
- 목록을 떠나면 필터·검색어 초기화 (잊은 필터로 숨겨지는 것 방지)
- 양식을 다시 그려도 빨간 오류 표시 유지
- 녹음 중에 다시 그려도 녹음 띠와 멈춤 버튼 유지
- 되돌리기 띠는 나타난 화면과 그다음 화면까지만

## 1분마다
홈과 알림 화면은 1분마다 다시 그려, 미뤄 둔 알림이 시간이 되면 돌아옵니다. 입력 중이거나 대화 상자가 열려 있으면 건너뜁니다. 프로토타입 감사 I6("검색어 입력이 1분마다 끊긴다")을 피한 처리입니다.

## 이 구조의 장단점
- 장점: 파일 하나만 읽으면 전체를 알 수 있고, AI에게 맡기기 쉽고, 배포가 단순
- 단점: 여러 브랜치가 같은 파일의 가까운 줄을 고치면 충돌. 12/11에 실제로 일어났습니다 (세션 기록: 두 브랜치가 입력창 템플릿의 같은 줄을 고침)
