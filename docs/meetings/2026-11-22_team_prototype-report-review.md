---
title: 보고서 검토: Prototype with Alternatives (11/21 ~ 11/22)
date: 2026-12-12
author: Namheon Kim
area: team
type: meeting
status: final
summary_en: How the team reviewed and submitted the Prototype with Alternatives report on 21-22 Nov.
event_date: 2026-11-22
related: [docs/prototype/version-history.md]
---

# 보고서 검토: Prototype with Alternatives (11/21 ~ 11/22)

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록을 근거로 정리했고, 대화에 없는 내용은 쓰지 않았습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

채팅으로 진행한 비동기 검토입니다.

## 과제가 권장한 목차 (Beomsoon이 11/21에 공유)
표지, 목차, 1. 서론, 2. 목적, 3. 범위, 4. 필요성 정립(4.1 배경 및 요구사항, 4.2 현재 역량 분석, 4.3 요구되는 역량 분석), 5. 디자인 대안 및 추천 대안, 6. 프로토타입 설명, 7. 결론, 부록 A(디자인 대안 그림), 부록 B(프로토타입 그림), 참고문헌.

## 진행
| 시각 | 일 |
|---|---|
| 11/21 15:44 | Beomsoon: 팀 보고서 하나만 내는지 확인 → 그렇다고 판단 |
| 11/21 19:40 | Beomsoon: Namheon이 제안한 4개 영역은 개발 분담용이고 Park 교수님 과제에 맞는 듯하다. 이번 보고서에도 적용할지 질문 |
| 11/21 20:30 | Antonina: 초안 작성 중. 스크린샷을 위해 앱 새 버전 배포가 필요 |
| 11/21 21:17 | Namheon: 4개 영역은 최종 프로젝트용. 이번 과제는 마감 전 마지막 버전을 쓰면 된다 |
| 11/21 22:16 | Antonina: 초안 공유. **5.4의 가중치는 내 판단이니 모두 동의해야 한다** |
| 11/22 18:54 | Beomsoon 검토: 평가 기준 가중치 타당. 개인정보·보안 가중치가 낮지만 프로토타입 단계라 괜찮음. A, B, C 점수도 타당. 여러 쪽에 "Reference source not found" 오류 |
| 11/22 19:17 | Antonina: 내 파일에서는 정상 → Word 버전 차이로 판단, PDF로 변환해 제출하기로 |
| 11/22 19:19 | Antonina: 보안 가중치를 낮게 둔 이유. 민감한 영역이 아니고 인터뷰한 사람 다수가 "숨길 것이 없다"고 함. 다만 앞으로 키울 영역 |
| 11/22 19:41 ~ 19:48 | Namheon, Jihan: 동의 |
| 11/22 19:57 | 최종 PDF 공유, 링크 확인 |
| 11/22 22:21 | Beomsoon: 문제없음, 제출 |

## 보고서에 쓴 방법 (Antonina 정리)
Affinity diagram, Impact/effort matrix, MoSCoW 우선순위, 기능·비기능 요구사항과 추적성, MVP 정의, 경쟁 분석, UML use case diagram과 명세, use case 흐름도, 가중 설계 기준, Morphological chart, 가중 의사결정 행렬과 효과-비용 비교.

## 기록해 둘 점
- 보안 가중치를 낮게 본 판단은 사흘 뒤 감사(`docs/audit-v1.3.3.md`)에서 "ID만 알면 누구나 남의 목록을 보고 지울 수 있다"(A1)가 나오면서 다시 평가됐고, Supabase 이전의 이유 중 하나가 됐습니다.
- 보고서 본문은 이 저장소에 없습니다(팀 Drive와 PLMS).
