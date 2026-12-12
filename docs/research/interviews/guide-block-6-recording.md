---
title: 인터뷰 가이드 블록 6: 물건과 날짜를 기록하는 방법
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Block 6 of the interview script: how participants would record a new item, exact versus approximate dates, reactions to input methods and privacy limits.
event_date: 2026-10-12
related: [docs/research/interviews/guide-overview.md, docs/decisions/2026-11-30_api-ai_voice-with-web-speech-api.md]
---

# 인터뷰 가이드 블록 6: 물건과 날짜를 기록하는 방법

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

## 목적
참여자 **자신의 방법을 먼저** 듣고, 그다음에 구체적인 입력 방법에 대한 반응을 봅니다.

## 6.1 (필수) 새로 산 것을 어떻게 알리겠나
> Think about the last thing you bought that has a date or needs replacing. How would you tell someone who helps you that you have it now?

- 질문에 방법(음성, 글, 사진)을 늘어놓지 않는다. 그러면 그중 하나를 고른다.
- 파일럿에서 방법을 늘어놓았더니 참여자가 사진을 골랐다.

## 6.2 (필수) 정확한 날짜와 대략의 날짜
> If you had known the date only roughly, such as "around the first week of November", would that have been enough? When would it not?

파일럿에서 **일주일 범위를 더 좋아했다.** 다른 일정 때문에 정해진 하루는 지키기 어렵다는 이유.

## 6.3 방법 카드를 보여 주고 반응 묻기
말로 하기 / 물건이나 날짜 사진 / 영수증이나 주문 화면 사진 / 구매 목록 붙여 넣기 / 손으로 입력 / 도우미가 그룹으로 정리.
> 가장 약한 근거. 6.1과 6.2 뒤에만 보여 주고, 이야기와 **따로 분석**한다.

## 6.4 말하거나 찍고 싶지 않은 것이 있나
음성·사진 입력의 사생활 한계.

## 실제 답
| | P-01 | P-03 |
|---|---|---|
| 6.1 | (방법을 들은 뒤) 날짜를 **사진으로**. "한눈에 이틀 남았다고 보이게" | 룸메이트에게 문자를 보내거나 집에 오면 말함 |
| 6.2 | 정확한 날이 더 부담. **일주일**이 낫다 | 약이 아니면 달이나 대략의 날짜로 충분 |
| 6.3 | | 해 본 것: 말로 하기, 온라인 주문 목록 캡처 |
| 6.4 | | 한참 생각한 뒤 "없다" |

## 앱에 이어진 것
- 사진, 음성, 글 세 가지 입력 (11/9 유스케이스 범위 → 12월 구현)
- 날짜가 추정임을 표시 (`items.estimated`)
- 알림을 하루가 아니라 며칠 전부터, 그리고 처리할 때까지 매일 (기본 알림 두 개). "나중에 알림"
- 6.4와 관련해 11/29 계획 문서는 "14명 중 2명이 물품을 숨기거나 이름을 바꾸고 싶어 했다"고 적고 있습니다. 숨김 기능은 2026-12-12 기준 없습니다.
