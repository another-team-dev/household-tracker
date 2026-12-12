---
title: 프로토타입 버전 기록 (11/19 ~ 11/25)
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Version history of the Apps Script prototype from the first share to v1.3.3, including the fixes Antonina made on 21 Nov.
event_date: 2026-11-21
related: [docs/prototype/overview.md, docs/bugs/2026-11-21_platform_apps-script-sheets-authorization.md]
---

# 프로토타입 버전 기록 (11/19 ~ 11/25)

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 11/19: 첫 공유 (Beomsoon)
- 유스케이스 기반의 간단한 앱. Google Apps Script, DB는 스프레드시트
- ID만 입력하면 계정이 생기고 사용 가능
- AI API 미연결: 사진 분석과 챗봇은 동작하지 않음
- 편집 권한 링크를 팀에 공유 ("AI로 코드를 고쳐도 된다")
- Jihan이 채팅을 써 보고 "이 방식이 좋은 아이디어일 수 있다"

## 11/21 새벽: 오류 기록 추가 (Namheon)
- `Code.gs`에 서버 쪽 오류 기록. 기능과 데이터 구조는 그대로
- 권한 오류의 원인 파악 → 별도 버그 문서

## 11/21 18:28: 배포 버전 8 (Beomsoon)
- `authorizeSpreadsheetAccess` 실행 후 기존 배포 갱신. 주소 유지

## 11/21 20:30: v1.3.2 (Antonina 수정, Beomsoon 배포 21:05)
Antonina가 모든 유스케이스와 MVP 요구사항을 웹 앱에서 따라가 보며 찾은 문제를 고쳤습니다.
1. 날짜 없는 물품이 "undefined days left"로 나오고 "가장 급한 순" 정렬을 깨뜨림 → 수정
2. 사진 데모: "이틀 전에 개봉"이 고정 날짜로 저장됨 → 오늘 기준으로 계산
3. 되돌리기·삭제 뒤에도 그 물품의 알림이 종 목록에 남음 → 물품과 함께 제거
4. 물품 수정 양식의 빈 "교체 주기", "개봉 후 사용 가능" 칸에 0이 표시됨 → 수정
5. 데모 봇이 물품을 분류(식품, 구급)에 넣고, 새 분류를 만들면 알리고, 빠진 기한을 물음
6. 빈 목록에 "도우미에게 말하기" 버튼. Enter로 전송, Shift+Enter로 줄바꿈, 한국어 입력기 조합 중에는 전송하지 않음
7. 영어 문구: 복수형("1 day left", "1 item"), "Categories" 탭, "(days)" 표시 등. 한국어 문구는 그대로

배포할 때 부탁한 것: 새 배포를 만들지 말고 **기존 배포를 새 버전으로**, 예전 로컬 사본을 덮어쓰지 말 것. 배포 후 프로필 화면에 버전 1.3.2가 보이는지 확인.

## 11/21 21:27: v1.3.3 (Antonina 수정, Beomsoon 배포 21:32)
오타 몇 개 추가 수정. 이 버전으로 보고서 스크린샷을 찍었습니다.

## 11/25: 기준선으로 가져옴
커밋 `Import Apps Script prototype v1.3.3 as baseline`. 이후 `apps-script/`는 고치지 않습니다.

## 하루에 배포 세 번이 뜻하는 것
11/21 하루에 소유자가 세 번 배포했습니다(버전 8, 1.3.2, 1.3.3). 고친 사람과 배포하는 사람이 다르면 매번 채팅으로 부탁하고 기다려야 했고, 이것이 11/25 이전 제안의 직접적인 불편이었습니다.
