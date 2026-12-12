---
title: 프로토타입 구조: Apps Script 웹 앱 v1.3.3
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: Structure of the Apps Script prototype: files, setup, script properties, triggers and the twenty server operations.
related: [docs/prototype/version-history.md, docs/audit-v1.3.3.md]
---

# 프로토타입 구조: Apps Script 웹 앱 v1.3.3

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

## 파일
| 파일 | 줄 | 역할 |
|---|---|---|
| `apps-script/Code.gs` | 1,281 | 서버. 저장, 검증, 알림, AI 호출 전부 |
| `apps-script/Index.html` | 702 | 화면 전체 (HTML, CSS, JavaScript 한 파일) |
| `apps-script/appsscript.json` | 16 | 시간대 Asia/Seoul, V8, OAuth 범위, 웹 앱 설정 |

## 실행 방식
- `executeAs: USER_DEPLOYING`: 배포한 사람 계정으로 실행
- `access: ANYONE_ANONYMOUS`: 로그인 없이 누구나 접속
- OAuth 범위 5개: spreadsheets, script.external_request, script.scriptapp, userinfo.email, Gmail

## 처음 설정: `setup()`
소유자가 편집기에서 한 번 실행합니다.
1. 소유자 이메일을 Script Property에 기록
2. `SPREADSHEET_ID`가 없으면 "Household Tracker — Database" 스프레드시트를 새로 만듦
3. 저장용 시트 쌍을 준비하고 빈 상태를 저장
4. 시간 트리거 두 개 등록: `reminderTick_`(1시간마다), `supportTick_`(5분마다)

Script Property 이름: `OWNER_EMAIL`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `SUPPORT_EMAIL`, `SPREADSHEET_ID`, `ACTIVE_BUFFER`. 값은 문서에 적지 않습니다.

## 서버와 화면의 약속: `api(operation, args)`
화면은 모든 요청을 `api()` 하나로 보냅니다. `Code.gs`에서 확인되는 동작 20가지:

| 묶음 | 동작 |
|---|---|
| 시작 | `enter`, `bootstrap`, `seedExamples`, `settings` |
| 물품·분류 | `saveItem`, `saveCategory`, `quickAction`, `deletePreview`, `deleteCommit`, `undo` |
| 장보기 | `shoppingAdd`, `shoppingToggle`, `shoppingDelete` |
| 알림 | `dismissNotification` |
| 대화 | `chat`, `chatDemo`, `chatConfirm`, `chatCancel`, `clearChat` |
| 지원 | `supportSend` |

- `enter`: 입력한 ID로 작업 공간을 정하고, 잠금 안에서 상태를 읽어 알림을 새로 계산한 뒤 돌려줌
- 오류는 `fail_(code, message)`로 던짐. 확인되는 코드: `SETUP`, `VALIDATION`, `NOT_FOUND`, `CONFLICT`
- 문구는 `bilingual_(ko, en)`으로 한국어·영어 두 가지

각 동작의 인자와 응답을 동작별로 정리하는 것은 남은 일입니다.

## 저장
- 전체 상태를 한 번에 읽고(`load_`) 한 번에 다시 씀(`save_`), 전역 잠금(`locked_`) 사용
- 이 방식의 문제는 감사 문서의 A2, A3에 있습니다

## AI
- `gemini_()`가 Gemini를 호출, `aiSchema_()`가 응답 형식, `applyPlan_()`가 결과 적용
- `chatDemo_()`는 미리 정해 둔 답으로 동작하는 시연용
- 11/19 첫 공유 때는 API가 연결되지 않아 시연용만 동작했습니다

## 새 앱에서 무엇이 되었나
| 프로토타입 | 새 앱 |
|---|---|
| `api('saveItem')` 등 | `api.js`의 `insert`, `update` + DB 제약 |
| 입력한 ID = 목록 | 집 + 구성원 + 집 ID |
| `reminderDays` 숫자 하나 | `reminder_rules` 여러 개 |
| `chatConfirm` (확인 후 저장) | 바로 저장 + 되돌리기 |
| `reminderTick_` 트리거 | Supabase Cron + `send-reminders` |
