---
title: 수업 작업: 유스케이스 정리 (11/9, 11/11)
date: 2026-12-12
author: Namheon Kim
area: team
type: meeting
status: final
summary_en: In-class work on use cases on 9 and 11 Nov: the CRUD scope, the three ways to create an item, and the first written use case.
event_date: 2026-11-09
related: [docs/prototype/overview.md]
---

# 수업 작업: 유스케이스 정리 (11/9, 11/11)

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록을 근거로 정리했고, 대화에 없는 내용은 쓰지 않았습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 11/9 (월) 수업
### 채팅에 적은 범위
- Antonina (11:35): 사용자 정의 분류 만들기, 물품 수동 추가, 물품 사진으로 추가
- Namheon (11:47), 이를 정리:
  - 분류 만들기 / 삭제 / 수정
  - 물품 만들기 / 삭제 / 수정
  - 만드는 방법: **수동, 사진, 음성·봇**

이 세 가지 입력 방법이 지금 앱의 "직접 물품 추가 / 사진으로 추가 / 음성으로 추가"로 그대로 이어졌습니다.

### 팀 유스케이스 문서 (Drive, 11/9)
제목은 아직 "App Name (not yet)". 내용:
- 주제: 가정 물품의 기한과 교체 일정 관리
- 전제: 사용자는 집 물건의 날짜를 추적하고 싶다. 어느 날 새 물건을 사서 앱에 넣으려 한다.
- **사진으로 물품 만들기**
  1. 앱에 들어간다
  2. "새 물품 만들기"를 누른다
  3. 앱에서 카메라나 갤러리를 연다
  4. 사진을 찍거나 골라 올린다
  5. 사진에서 뽑아낸 정보를 본다
  6. 확인하고 생성을 승인한다
  7. 목록에서 저장된 물품을 본다
- 대안 흐름: 5.1 시스템이 부족한 정보를 요청 → 5.2 사용자가 입력 → 5로

## 11/11 (수) 수업
- Antonina: Use case diagram PDF 공유
- Beomsoon이 옮긴 공지
  - Prototype 과제 마감 11/22 (일)
  - 11/23: 수업은 없지만 출석 확인 후 팀 작업 ("Changeup ground")
  - 11/25: Progress Presentation, 프로토타입 포함, 5 ~ 7분

## 11/16 ~ 11/18
- Antonina는 11/18 ~ 21 학회로 자리를 비워 온라인으로만 참여한다고 미리 알림
- Park 교수님 과제: "quick and dirty지만 완결된 버전을 2주 안에 시연, 이후 발전"
- 11/18 Antonina: Drive에 "use case specification" 작성, diagram 수정, affinity diagram 보완 ("나와 Claude의 관점일 뿐이니 자유롭게 고쳐 달라")

## 유스케이스와 실제 구현의 차이 하나
유스케이스 6번은 "확인 후 생성"이지만, 12/5 팀 결정으로 도우미는 **바로 저장 + 되돌리기**가 됐습니다 (`docs/decisions/2026-12-05_api-ai_save-at-once-with-undo.md`).
