---
title: 프로토타입 기술: Google Apps Script + Sheets
date: 2026-12-12
author: Namheon Kim
area: platform
type: decision
status: final
summary_en: Why the first prototype was built as a Google Apps Script web app with a spreadsheet as the database.
event_date: 2026-11-19
related: [docs/prototype/overview.md, docs/decisions/2026-11-25_platform_move-to-github-and-supabase.md]
---

# 프로토타입 기술: Google Apps Script + Sheets

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 배경
- Prototype 과제 마감 11/22, 중간 발표 11/25
- Park 교수님 과제: "quick and dirty지만 완결된 버전을 2주 안에 시연, 이후 발전"
- Antonina는 11/18 ~ 21 학회로 자리를 비움

## 결정
11/19 Beomsoon이 유스케이스를 바탕으로 **Google Apps Script 웹 앱**을 만들어 공유했습니다. 데이터베이스는 본인 스프레드시트입니다. 이 선택을 두고 따로 논의한 기록은 없고, 만든 결과가 공유된 형태입니다.

## 당시 상태
- 주소를 열고 ID만 입력하면 계정이 생기고 바로 사용 (Google 로그인 불필요)
- AI API는 아직 연결하지 않음 → 사진 분석과 챗봇은 동작하지 않음
- Beomsoon: "아직 API 연결은 필요 없다. 특정 시나리오가 있으면 목업 채팅 화면을 넣겠다."
- Antonina의 제안: 미리 쓴 대화로 개념을 보여 주자. 예) 음성 받아쓰기 아이콘과 함께 "우유를 11월 28일 기한, 오늘 개봉으로 추가하고, 안약은 어제 개봉했다고 고쳐 줘" → 봇: "추가했고 수정했습니다" + 물품 미리보기 링크

## 장점 (기록에서 확인되는 것)
- 유스케이스 명세(11/18) 바로 다음 날 동작하는 앱이 공유됨
- 서버, 호스팅, DB 설정이 따로 필요 없음
- 편집 링크를 공유해 "AI로 코드를 고칠 수 있게" 함 (Beomsoon: "내가 병목이 되고 싶지 않아서")

## 드러난 단점
- **웹 앱이 소유자 계정으로 실행**되어, 권한 승인과 재배포는 Beomsoon만 가능 (11/21 권한 오류, 하루에 재배포 세 번)
- 편집자가 저장해도 소유자가 "새 버전"으로 배포해야 반영됨
- 여러 사람이 동시에 고치면 서로 덮어쓸 위험 ("예전 로컬 사본을 붙여 넣지 말아 달라")
- Git 이력이 없음

이 단점들이 11/25 이전 결정으로 이어졌습니다.
