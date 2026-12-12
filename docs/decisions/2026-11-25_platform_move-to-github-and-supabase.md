---
title: Apps Script에서 GitHub + Supabase로 옮기기
date: 2026-12-12
author: Namheon Kim
area: platform
type: decision
status: final
summary_en: Why and how the team moved from the Apps Script prototype to a static PWA on GitHub Pages with Supabase on 25 Nov.
event_date: 2026-11-25
related: [docs/decisions/2026-11-19_platform_apps-script-for-the-prototype.md, docs/audit-v1.3.3.md, docs/00-overview/architecture.md]
---

# Apps Script에서 GitHub + Supabase로 옮기기

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 배경
- 11/21: 권한 오류로 팀원이 앱을 열지 못했고, 수정할 때마다 소유자에게 재배포를 부탁해야 했음
- 11/25: 중간 발표 당일 "내 물품이 안 보인다"
- 11/25: Antonina의 프로토타입 감사 (`docs/audit-v1.3.3.md`)

## 제안 (Antonina, 11/25 17:38)
"Apps Script 대신 GitHub와 Supabase를 쓰면 훨씬 편할 것 같다."
채팅에서 든 이유:
1. **모두가 프로젝트에 커밋할 수 있다**
2. **APK를 만들 수 있다**
3. **알림이 되는 웹 앱을 만들 수 있다**

## 감사에서 확인된 구조적 문제 (코드 근거)
| 감사 번호 | 문제 |
|---|---|
| A1 | ID를 입력하거나 추측하면 누구나 그 목록을 보고 지울 수 있음. 비밀번호 없음 |
| A2 | 목록은 최대 40개만 존재 가능 |
| A3 | 저장할 때마다 전체를 다시 쓰고 전역 잠금을 써서 사용자끼리 막힘 |
| A4 | 예약 알림은 소유자의 원래 목록에서만 동작 |

새 스키마 첫 줄의 설명도 같습니다: "입력한 ID 하나가 비밀번호 없는 목록 하나였던 Google Sheets 저장소를 대체한다. 여기서는 목록이 집에 속하고, 로그인한 구성원만 읽고 바꿀 수 있다."

## 선택지
1. Apps Script 유지하고 고치기
2. GitHub(코드·Pages) + Supabase(DB·인증·함수)로 다시 만들기

따로 표결한 기록은 없습니다. Antonina가 제안한 날 저녁 새 앱 주소를 공유했고("인터페이스를 조금 바꿨다. 아직 병합하지 않고 승인을 기다린다"), 팀원들은 GitHub 계정과 이메일을 보내 조직과 Supabase에 들어갔습니다.

## 실행 (커밋 기록)
| 날짜 | 커밋 |
|---|---|
| 11/25 | `Import Apps Script prototype v1.3.3 as baseline` |
| 11/25 | `Add Supabase core schema and audit of the prototype` |
| 11/25 | `Add the new app: installable web app on Supabase`, `Add end-to-end test for the app` |
| 12/02 | `feat: add the Supabase web app (#3)` (main 병합) |

## 결과
- 좋아진 점: 브랜치 + PR로 네 명이 동시에 작업, 집 단위 접근 제어, 서버 푸시, 자동 테스트
- 비용: 프로토타입 코드를 버리고 다시 씀. Supabase 권한 설정이 필요(12/4 Beomsoon이 푸시 작업을 위해 Developer → Owner 권한 요청)
- 프로토타입은 `apps-script/`에 "기준선"으로 보관
