---
title: 카드 소팅: 방법, 카드 16장, 도구
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: The card-sorting method used in the interviews: the sixteen cards, the web tool Antonina built and how results were recorded.
event_date: 2026-10-12
related: [docs/research/interviews/guide-block-5-card-sorting.md, docs/research/interviews/card-sorting-synthesis.md]
---

# 카드 소팅: 방법, 카드 16장, 도구

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

## 방식
**열린 카드 소팅.** 그룹을 미리 주지 않고, 참여자가 직접 그룹을 만들고 이름을 붙입니다. 카드를 빼거나 새로 만들 수 있습니다.

## 카드 16장 (모든 참여자에게 같은 묶음, 영어 / 한국어 병기)
| 영역 | 카드 |
|---|---|
| 먹는 것 | 우유, 통조림 |
| 약 | 진통제, 안약, 반창고 |
| 바르는 것, 씻는 것 | 선크림, 얼굴 크림, 샴푸 |
| 욕실·주방 소모품 | 칫솔, 수건, 수세미, 청소 스프레이 |
| 교체 부품 | 정수기 필터, 공기청정기 필터, 리모컨 건전지, 화재감지기 건전지 |

위의 "영역"은 이 문서에서 읽기 쉽게 묶은 것이고, 참여자에게는 **묶지 않은 채** 보여 줬습니다. 카드 구성은 식품에 치우치지 않게, 기한이 있는 것과 주기적으로 바꾸는 것이 섞이게 되어 있습니다.

## 도구
- 가이드는 인쇄한 카드를 전제로 썼지만, Antonina가 10/12에 **웹 페이지 하나로 된 도구**(`card_sorting.html`)를 만들어 Drive에 올렸습니다 (10/13 채팅: "card sorting thing을 만들었다. 써 보고 결과를 남겨 달라").
- 기능 (녹취와 결과 파일에서 확인되는 것): 카드를 끌어 그룹에 놓기, 그룹(행·열) 추가와 이름 붙이기, 새 카드 추가, 빼 두는 곳(Set aside), 처음으로(Reset), 내보내기(Export: 글 복사 또는 CSV)
- 원격 인터뷰(P-03)에서는 링크를 보내 참여자가 자기 화면에서 조작

## 결과가 남는 형식
```
Card sorting result
<날짜 시각>
Group: <이름>
 - <카드>
Not placed yet
Set aside
```
P-04의 결과는 표(group, position, card_en, card_ko, order_in_group)로 남았습니다. 그룹 안에서의 **순서**까지 기록됩니다.

## 진행하며 지킬 것 (가이드)
- 그룹을 제안하지 않는다
- 분류하며 **소리 내어 말하게** 한다
- 결과를 찍기 전에 묻는다
- 끝나면 "어떻게 정했나, 각 그룹을 뭐라고 부르겠나"를 묻는다

## 도구에서 드러난 문제
P-03이 버튼의 뜻을 묻고, 결과가 자동 전송되는 줄 알았습니다. 다음에 쓴다면 내보내기를 한 번에 끝나게 하거나 진행자가 화면을 넘겨받는 것이 좋습니다.

## 실시 현황
| 참여자 | 날짜 | 방식 |
|---|---|---|
| P-01 | 10/13 | 웹 도구 (인터뷰 다음 날) |
| P-02 | 10/13 | 웹 도구 |
| P-04 | 10/14 | 웹 도구 (CSV) |
| P-03 | 10/15 | 웹 도구, 원격 |
