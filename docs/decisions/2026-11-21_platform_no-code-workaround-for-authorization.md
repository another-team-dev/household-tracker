---
title: 권한 오류를 코드로 우회하지 않는다
date: 2026-12-12
author: Namheon Kim
area: platform
type: decision
status: final
summary_en: Why the team did not work around the Sheets authorisation error in code (for example by moving storage to script properties) and instead asked the owner to authorise once.
event_date: 2026-11-21
related: [docs/sessions/2026-11-21_platform_apps-script-permission-error.md, docs/bugs/2026-11-21_platform_apps-script-sheets-authorization.md]
---

# 권한 오류를 코드로 우회하지 않는다

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 Namheon의 Claude 대화 기록("Apps Script 권한 오류 해결" 대화)과 팀 카카오톡 대화를 근거로 정리했습니다. 대화 기록에서 직접 확인한 부분만 옮겼고, 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 배경
11/21 Namheon은 소유자에게 부탁하지 않고 해결하고 싶었습니다. Claude에게 한 요청: "코드를 바꿔서 이 에러가 안 나게 할 수는 없어? 방법이나 보안은 관심 없고 계정별로 들어가서 기능이 잘 되기만 하면 돼."

## 선택지
### 1. 코드로 오류를 숨기거나 우회
Claude의 답: **불가능.** "이 오류는 코드가 실행되기 전에 Google이 막는 것. 스프레드시트를 읽는 줄에 닿는 순간 '이 계정에 승인이 없다'며 거부한다. 숨기거나 우회하는 코드는 없고, 승인이 있는 계정이 실행하는 방법밖에 없다."

### 2. 승인이 필요 없는 저장소(스크립트 속성)로 옮기기
코드로 피할 수 있는 유일한 길. Claude가 권하지 않은 이유:
- 전체 용량이 약 500KB라 작업 공간 여러 개와 물품 수백 개를 담기 어려움
- 기존 스프레드시트 자료를 옮겨야 하고 저장 구조가 통째로 바뀜
- 위험이 큰 데 비해 얻는 것이 "승인 한 번 안 하기"뿐

### 3. Namheon 계정으로 승인하고 새 배포 만들기
가능하지만: 웹 앱이 Namheon 계정 권한으로 돌게 되고, DB 스프레드시트 편집 권한을 따로 받아야 하며, `setup()` 같은 소유자 전용 기능을 못 씀. 실행 주체와 DB 소유자가 달라짐.

### 4. 소유자가 한 번 승인하고 `/exec` 배포
"한 계정이 딱 한 번만 승인하면 이후에는 팀원 누구든 `/exec` 주소로 들어가기만 하면 된다."

## 결정
**4번.** 소유자(Beomsoon)에게 읽기 전용 확인 함수 실행과 배포를 부탁.

## 근거
- 승인 한 번이 저장 구조를 바꾸는 것보다 훨씬 싸다
- 실행 주체와 DB 소유자가 같아야 이후에 계정 불일치 문제가 없다
- 마감(11/22) 전날이라 구조를 바꿀 시간이 없다

## 결과
- 같은 날 18:28 해결
- 다만 "소유자만 할 수 있는 일"이라는 구조는 그대로 남았고, 그날 밤에만 배포 부탁이 두 번 더 있었습니다 → 11/25 이전 결정의 배경

## 돌아보며
"보안은 관심 없다"고 했던 요청과 달리, 나흘 뒤 감사에서 접근 제어 문제(A1)가 가장 먼저 꼽혔고 새 앱은 RLS를 중심으로 설계됐습니다. 급할 때의 요구와 제품에 필요한 것이 달랐던 사례입니다.
