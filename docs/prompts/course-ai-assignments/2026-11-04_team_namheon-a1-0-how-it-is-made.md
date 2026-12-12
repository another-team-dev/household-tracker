---
title: "Course prompt: how the context analysis report is produced"
date: 2026-12-13
author: Namheon Kim
area: team
type: prompt
status: final
summary_en: Assignment 1 of 4 Nov by Namheon: the note that explains how one report is turned into a Word, an Excel and a PowerPoint file by three markdown files.
event_date: 2026-11-04
related: [docs/prompts/course-ai-assignments/README.md]
---

# Course prompt: how the context analysis report is produced

**한국어 요약:** Namheon의 11/4 과제 1. 보고서 하나에서 Word, Excel, PPT를 md 세 개로 뽑는 방법을 적은 메모입니다.

Added to the repository on 13 Dec 2026 by Antonina from the shared course folder. The text below is the file as its author wrote it.

---

# 소비기한 앱 분석 보고서 만드는 법

수업 과제(User/Contextual Analysis) 제출용. 보고서 하나에서 Word, Excel, PPT를 같이 뽑는다.

## 원본
- 보고서 원본은 Docs 문서 하나. 여기서 MD로 내보냄.
- MD 3개가 각각 결과물 하나씩 만든다.

| MD | 결과물 | 용도 |
| --- | --- | --- |
| 1_docx_report.md | Context_Analysis_Report.docx | 제출용 보고서 전체 |
| 2_xlsx_data.md | Context_Analysis_Data.xlsx | 표, 숫자 모음 |
| 3_pptx_slides.md | Context_Analysis_Summary.pptx | 발표 9장 |

## 보고서 순서
서론 → 1부 인터뷰(공급자 3, 사용자 8) → 2부 직접 관찰 → 3부 페르소나·맥락 → 부록 A~D

## 지킬 것
- 영어로 쓴다.
- 사람 이름 대신 P1~P9, 공급자는 A/B/C.
- 근거 등급, 한계, "읽을 때 주의할 점"은 안 쓴다.
- 인터뷰 날짜, 출처 괄호, 업체 내부 사정(매출·인력·재무)은 뺀다.
- 인터뷰하지 않은 건 한 것처럼 쓰지 않는다. 관찰은 카드소팅 7명 + P9 앱 화면만.
- 숫자는 "8명 중 5명"처럼 분모를 같이 적는다.

## 만드는 순서
1. Docs에서 MD로 내보낸다.
2. docx: MD를 pandoc으로 변환하고 글꼴(Arial), 표 폭, 머리글 색만 손본다.
3. xlsx: MD의 표를 시트로 나눈다. 개수는 체크 표시에서 COUNTIF로 계산.
4. pptx: 슬라이드 MD 보고 pptxgenjs로 만든다.
5. 열어서 확인한다. 쪽수, 표 잘림, 숫자가 세 파일에서 같은지.

## 확인할 숫자
- 사용자 8명, 공급자 3곳
- 목록·앱을 안 써본 사람 7/8
- 개봉일 기록 안 함 5/8
- 카드소팅 종류별 5/7, 행동별 2/7

## 아직 남은 것
- 한국어판
- 대면 인터뷰였는지 확인
- 기존 앱 관찰 2~3명 추가하면 2부 보강
