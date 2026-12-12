---
title: 인터뷰 가이드 블록 4: 물건이 들어오는 길과 남는 흔적
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Block 4 of the interview script: what trace a purchase leaves (receipt, order record, packaging) and whether people look at it later.
event_date: 2026-10-12
related: [docs/research/interviews/guide-overview.md]
---

# 인터뷰 가이드 블록 4: 물건이 들어오는 길과 남는 흔적

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

## 목적
사람들이 직접 입력하지 않아도 **이미 남아 있는 구매 기록**이 무엇인지 알아봅니다. 입력의 수고를 줄일 수 있는 재료를 찾는 블록입니다.

## 4.1 (필수)
> After you buy something, what is left: a receipt, an order record, the packaging?

어디서 사는지는 사전 설문에 있습니다. 파일럿에서: 가게 영수증은 버리고, 온라인 주문 기록은 날짜 확인에 썼다.

## 4.2 (주문 기록이 나왔을 때만)
> Have you ever opened it to check something you have at home? For what?

가능한 앱을 설명하지 않는다.

## 실제 답
| | P-01 | P-03 |
|---|---|---|
| 종이 영수증 | 받지 않거나 바로 버림 | 대부분 버림. 교육비나 비싼 물건만 보관. 가능하면 전자 영수증 |
| 온라인 주문 기록 | **언제 쓰기 시작했는지 확인할 때 봄** | 온라인 장보기의 최종 목록 화면을 캡처해 룸메이트와 공유 |
| 포장 | | 약은 원래 상자에. 화장품은 겉상자를 버림 |

## 포장을 버리면 날짜도 버려진다 (P-03)
화장품의 제조일이 겉상자에만 있고 상자를 버렸다면 "그냥 기억한다." 약이 아니라면 **달이나 대략의 날짜만 알아도 괜찮다**고 답했습니다.

## 앱과 맞닿는 곳
- 10/8 회의의 차별화 방향 "영수증·장바구니 자동 인식"은 이 블록에서 확인하려던 것입니다.
- 실제 구현은 영수증이 아니라 **물건이나 날짜 사진**이 됐습니다. 다만 사용성 테스트 대본의 T10은 "영수증이나 포장 사진"을 모두 허용합니다.
- 날짜가 추정임을 표시하는 `items.estimated` 열이 "대략의 날짜도 괜찮다"는 답과 맞닿습니다.
- 주문 내역을 붙여 넣어 등록하는 기능은 없습니다. 가이드 6.3의 선택지에는 있었습니다.
