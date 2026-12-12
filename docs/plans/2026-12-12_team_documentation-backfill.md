---
title: 계획: 문서 소급 정리
date: 2026-12-12
author: Namheon Kim
area: team
type: plan
status: final
summary_en: Plan for the 12 Dec documentation backfill: what was missing, what sources are allowed, and what was deliberately left out.
related: [docs/prompts/2026-12-12_team_documentation-backfill.md, docs/sessions/2026-12-12_team_documentation-backfill.md]
---

# 계획: 문서 소급 정리

## 문제
2026-12-11 기준 저장소의 문서를 세어 보니 한쪽으로 쏠려 있었습니다.
- 머리말이 있는 문서 69개: 작성자 Antonina 35, Jihan 34. **Namheon 0, Beomsoon 0**
- 영역: api-ai 53, platform 11, inventory 3, design 2
- 날짜: 12/3, 12/5 ~ 12/7, 12/11에만 있음

즉 **12월 3일 이후의 AI 기능 작업**은 자세히 남아 있지만 아래는 저장소 어디에도 없었습니다.
1. 9/30 ~ 11/25의 과정 전체: 주제 선정, 인터뷰, 페르소나, 유스케이스, 프로토타입, 보고서, 중간 발표
2. 왜 Apps Script에서 Supabase로 옮겼는지
3. 12/3 ~ 12/4 재디자인과 웹 푸시: 커밋은 40개가 넘지만 과정 문서(결정, 구현, 세션)가 없음. 설정 안내 `docs/web-push.md`만 있음
4. DB 구조, 접근 제어, 전체 구조에 대한 설명
5. 사용성 테스트의 발견과 그것이 어떤 수정으로 이어졌는지의 연결

## 목표
과정을 처음 보는 사람이 **문서만 읽고** "무엇을, 왜, 어떤 순서로, 누가" 했는지 따라갈 수 있게 합니다.

## 허용한 근거
| 근거 | 쓰임 |
|---|---|
| 팀 카카오톡 대화 내보내기 (9/30 ~ 12/11) | 회의, 결정, 조사, 역할 |
| Git 커밋 기록 (main 130개) | 언제 무엇이 들어갔는지 |
| main 브랜치 코드 | 구조, 테이블, 함수 |
| 기존 문서 75개 | 연결과 인용 |
| 팀 Drive의 유스케이스 문서 1건 | 11/9 유스케이스 |

## 쓰지 않기로 한 것
- 대화에 없는 회의 내용, 추측한 이유
- 사진으로만 공유된 내용 (내보내기에 사진이 없음)
- 인터뷰 원자료와 참여자 정보 (공개 저장소)
- 이메일, 계정 ID, 초대 링크
- 다른 팀원의 이름으로 된 문서. 모두 `author: Namheon Kim`으로 쓰고 본문에서 실제로 일한 사람을 밝힘

## 단계
1. 저장소와 대화 기록 읽기, 빠진 부분 목록 만들기
2. 폴더 설계: `00-overview`, `research`, `meetings`, `data-model`, `architecture`, `prototype` 추가
3. 문서 작성 (주제 하나에 파일 하나)
4. 검사: 머리말, 깨진 연결, 이메일·링크 유출
5. 팀 검토 → PR

## 위험
- **소급 문서를 당시에 쓴 것처럼 보이게 하면 안 됩니다.** `date`는 쓴 날, `event_date`는 일이 있었던 날, 본문 첫머리에 근거 표시
- 다른 사람이 한 일을 잘못 옮길 수 있음 → 팀원 검토 필요 (체크리스트 문서)
- 코드 설명은 코드가 바뀌면 낡음 → 기준 커밋을 적어 둠

## 완료 조건
- 모든 새 문서에 머리말과 5줄 이상의 실제 내용
- `TO VERIFY` 항목을 한곳에 모은 체크리스트
- 개인정보 검사 통과
- 팀원 한 명 이상이 자기 부분을 읽고 확인
