---
title: "Course prompt: users and context deck from two workbooks"
date: 2026-12-13
author: Antonina Chibisova
area: team
type: prompt
status: final
summary_en: Assignment 2 of 4 Nov: a markdown prompt that asks for 8 slides built from the screening workbook and the official statistics on single-person households.
event_date: 2026-11-04
related: [docs/prompts/course-ai-assignments/README.md]
---

# Course prompt: users and context deck from two workbooks

**한국어 요약:** 11/4 과제 2. 스크리닝 응답과 1인 가구 통계 두 통합 문서로 8장 발표 자료를 만들게 한 md 프롬프트입니다.

Added to the repository on 13 Dec 2026 by Antonina from the shared course folder. The text below is the file as its author wrote it (its opening comment read: Antonina 2016/11/04 12:58).

---

# **Users and context deck: who are our users, and how large is their group in Korea?**

## **Task**

* Build 8 slides in the presentation that is open now.  
* Take all data from the two open workbooks: HCD\_Screening.xlsx and KOSIS\_SinglePerson.xlsx.  
* The deck shows who we interviewed and why our primary persona matters.  
* The audience is our HCD class and professor.

## **Background**

* We are a 4-person team in the Human-Centered Design Studio (CITE405).  
* Our service concept tracks household items that expire or need replacing.  
* Our primary persona is a young adult who lives in their own place and has no household routine yet.  
* The two workbooks play different roles:  
  * HCD\_Screening.xlsx: our screening form, 15 responses (14 end users plus pilot);  
  * KOSIS\_SinglePerson.xlsx: official statistics on single-person households in Korea.  
* The KOSIS table has three rows: all ages (전체), ages 20–39 (20-30대), ages 60–79 (60-70대).  
* Each value is the share of all households, not the share of people in that age group:  
  * formula: single-person households of the age group ÷ all general households × 100;  
  * example: "12.4" means 12.4% of all households are people in their 20s–30s living alone.

## **Sources**

* Use only the two open workbooks as the source of facts.  
* Do not change either workbook.  
* Count findings out of 14 end users; do not count the pilot.  
* Use the English part of bilingual answers, e.g. "Alone" from "Alone / 혼자".  
* Mark any value you cannot read or place as "not verified".

## **Storyline**

Follow this order; each slide title must be supported by its data.

1. Opening  
   * Title slide: one sentence about our users and their context.  
   * Summary slide: the 3 main findings, one line each.  
2. Context in Korea (KOSIS\_SinglePerson.xlsx)  
   * Trend slide: line chart of the "all ages" row, 2000–2025.  
   * Age slide: line chart of the 20–30대 and 60–70대 rows, 2000–2025.  
   * Age slide note: compute what share of single-person households are in their 20s–30s (20–30대 ÷ all ages).  
   * Year axis: years before 2015 are 5 years apart; space them by real time, not evenly.  
3. Our users (HCD\_Screening.xlsx)  
   * Household slide: bar chart of end users by household type (alone, roommates, partner, family with children, parents).  
   * Technology slide: app comfort (1–5) and the most used digital tools, as two small bar charts.  
4. Implications  
   * Design slide: 3–4 lines on what the data mean for input, reminders and sharing.  
   * Limits slide: 14 end users, several countries, KOSIS as context and not a benchmark.

## **Slide rules**

* Title: a full sentence that states the slide's message, not a label. It should be an intro, not a summary.  
* Body: one chart or at most 5 bullets.  
* Charts: native PowerPoint charts built from the workbook data, with a full-sentence title.  
* Bullets: one line each, in the same grammatical form.  
* Numbers: write counts as "6/14" and shares as whole percentages.  
* Source line: small text under each chart, e.g. "Source: screening form, n \= 14" or "Source: KOSIS".  
* Terms: always use "end users", "single-person households", "household type".  
* Privacy: never show names; use IDs only.  
* Speaker notes: 3–5 sentences per slide that say what I explain.  
* Design: 16:9, one accent color, text of at least 20 pt, no decorative pictures.

## **Output**

* After building, list all slide titles in order.  
* List every count you computed from HCD\_Screening.xlsx, with the participant names behind it.  
* Then list every point marked "not verified".
