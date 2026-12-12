---
title: 프로토타입: 공유 주소에서 서버 권한 오류
date: 2026-12-12
author: Namheon Kim
area: platform
type: bug
status: final
summary_en: On 21 Nov the Apps Script prototype returned a server-side permission error for teammates; the owner had to authorise Sheets access and redeploy.
event_date: 2026-11-21
related: [docs/sessions/2026-11-21_platform_apps-script-permission-error.md, docs/decisions/2026-11-21_platform_no-code-workaround-for-authorization.md, docs/prototype/overview.md, docs/members/namheon-kim/2026-11-21_daily-log.md]
---

# 프로토타입: 공유 주소에서 서버 권한 오류

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

조사와 해결 절차 작성: Namheon. 실행: Beomsoon (프로젝트 소유자).

## 증상
- 11/19에 공유된 `/exec` 주소로 들어가면 **서버 쪽 권한 오류**가 났습니다.
- 11/21 07:16 Antonina도 화면 사진 2장과 함께 "내가 뭘 잘못하고 있나?"라고 물었습니다.

## 조사 (Namheon, 11/21 새벽. Claude 대화로 진행, 세션 기록 참고)
1. `Code.gs`에 **서버 쪽 오류 기록**을 추가해 API 오류의 실제 원인을 볼 수 있게 함. 기존 기능과 데이터 구조는 그대로.
2. `appsscript.json` 확인: Sheets 범위(`https://www.googleapis.com/auth/spreadsheets`)는 이미 들어 있음 → 범위 누락은 원인이 아님.
3. 본인 Google 계정으로 **새 테스트 프로젝트**를 만들어 같은 코드를 돌리면 정상 동작.
4. 공유 프로젝트의 배포 주소에서는 권한 오류 → 그 환경에서는 동작 확인 불가.

## 원인
- Claude 세션의 진단: `/dev`(테스트 배포) 주소는 접속한 사람 본인 계정으로 실행되어, 승인한 적 없는 계정에서는 `SpreadsheetApp.openById`가 막힘. 팀원용 주소는 `/exec`여야 함
- 오류 문구: "SpreadsheetApp.openById을(를) 호출할 수 있는 권한이 없습니다. 필요한 권한은 …/auth/spreadsheets" (operation `enter`, code `SERVER`)
- 확인된 사실: 웹 앱은 `executeAs: USER_DEPLOYING`, 즉 **배포한 사람(소유자) 계정으로 실행**됩니다. 그 계정이 스프레드시트 접근을 승인해야 합니다.
- Namheon의 결론: "프로젝트 소유자가 자기 계정으로 Google Sheets 접근을 승인해야 하는 것으로 보인다." 편집자인 Namheon은 대신 할 수 없었습니다.
- 왜 승인이 빠져 있었는지(코드 변경으로 재승인이 필요해졌는지 등)는 확인하지 못했습니다 (`TO VERIFY`).

## 해결 절차
처음 제안 (01:27): A) 소유자가 `setup()` 실행 → 권한 승인 → 새 버전 배포, 또는 B) Namheon을 Apps Script와 스프레드시트의 편집자로 추가.

다듬은 절차 (17:17). `setup()`을 다시 돌리면 위험하므로 **읽기만 하는 확인 함수**를 따로 둠:
1. 편집기에서 `authorizeSpreadsheetAccess`를 선택해 실행. 승인 창이 뜨면 승인. 실행 기록에 "Spreadsheet authorization successful"이 나와야 함. 이 함수는 DB를 읽기만 하고 쓰지 않음.
2. 배포 → 웹 앱, "실행 계정: 나", "액세스: 모든 사용자"로 배포하고 `/exec` 주소 공유.
3. 주의: `setup()`을 다시 실행하지 말 것, 기존 배포와 스프레드시트를 지우지 말 것.

## 결과 (Beomsoon, 18:28)
- 본인 계정으로 `authorizeSpreadsheetAccess` 실행, DB를 읽을 수 있음을 확인
- **기존 배포를 버전 8로 갱신** (새 배포가 아니라서 주소가 그대로)
- Google 로그인 없이 ID를 입력해 목록이 열리는 것 확인
- Antonina에게 같은 ID로 새로고침해 보라고 안내 → 이후 Antonina가 앱 전체를 점검하고 v1.3.2 수정을 올림

## 코드에 남은 흔적
`apps-script/Code.gs` 맨 끝의 `authorizeSpreadsheetAccess()`: 소유자 계정으로 편집기에서 실행했는지 확인하고, `SPREADSHEET_ID`가 없으면 `setup()`을 한 번 실행했는지 보라고 안내합니다.

## 배운 점
- "소유자만 할 수 있는 일"이 하나라도 있으면 그 사람이 병목이 됩니다. 4개 영역 제안의 규칙("배포와 OAuth 범위는 한 명만")과 11/25 이전 결정이 여기서 나왔습니다.
- 오류 원인을 추측하기 전에 서버 기록부터 남기게 한 것이 빨랐습니다.
