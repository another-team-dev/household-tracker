---
title: 인터뷰 P-03: 함께 사는 사람과 나누는 방식
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: How P-03 and a roommate divide, remind and update each other about household items, and what that means for the household-sharing design.
event_date: 2026-10-15
related: [docs/research/interviews/p03-summary.md, docs/data-model/households.md, docs/api/rpc-join-household.md]
---

# 인터뷰 P-03: 함께 사는 사람과 나누는 방식

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

가이드 3.5("함께 사는 사람이 있다면 어떻게 나누나")는 주제가 나왔을 때만 묻는 질문입니다. P-03은 룸메이트와 살고 있어 이 부분이 자세히 나왔습니다. 집 단위 공유 기능의 근거가 되는 자료입니다.

## 나누는 방식
- 공용 물건을 **반으로 나눠** 각자 맡는다: "She tracks one half of them and I track the other."
- 개인 물건(화장품 등)은 각자
- 약은 공용 선반에 두고 P-03이 한두 달에 한 번 점검 (둘의 건강과 관련되므로)

## 서로 알리는 방식
- 지난 것을 발견하거나 무언가를 바꾸면 **바로 말하거나 메신저로** 알림
- 새로 산 것도 같은 방식: "I just text my roommate or just say it when she comes home."
- 온라인 장보기는 최종 주문 목록 화면을 캡처해 공유
- 함께 주문하거나 같이 사러 가기로 이야기하기도 함

## 잘 안 되는 부분
- "Sometimes we are forgetting about it."
- 이미 있는 것을 또 삼 (슈가 파우더)
- 상대가 맡은 것을 놓쳐도 화내지는 않지만 "이야기해야 한다"고 느낌

## 설계에 주는 의미
| 관찰 | 앱에서 |
|---|---|
| 같은 물건 목록을 둘이 봐야 함 | 집(household) 단위 목록, 집 ID로 참여 |
| 변경을 바로 알림 | 한 사람이 고치면 같은 집의 다른 사람에게도 보임 (같은 DB 행) |
| 주문 목록 캡처 공유 | 도우미에 사진으로 여러 물품 추가 (최대 4장) |
| 반씩 나눠 맡음 | **없음.** 물품에 담당자를 지정하는 기능은 없습니다 |
| 개인 물건은 각자 | **없음.** 집 안에서 "나만 보는 물품"은 없습니다. 11/29 계획의 "비공개 물품"(14명 중 2명 요청)이 가까운 후보 |
| 누가 바꿨는지 | `activity_log`에 기록되지만 누가 했는지(사용자)는 열에 없습니다 |

## 푸시 알림과의 관계
`claim_push_reminders()`는 알림을 **집의 모든 구성원의 기기**로 보냅니다. P-03처럼 반씩 나눠 맡는 집에서는 내가 맡지 않은 물건의 알림도 받게 됩니다. 담당자 개념이 없는 지금 구조의 결과이며, 사용성 테스트에서 이 점이 문제로 나왔다는 기록은 아직 없습니다.

## 사용성 테스트로 이어진 것
대본의 T1이 바로 이 상황입니다: "플랫메이트가 이 앱으로 공용 물건을 관리한다. 같은 것을 볼 수 있게 코드를 줬다. 공유된 집을 열어라."
