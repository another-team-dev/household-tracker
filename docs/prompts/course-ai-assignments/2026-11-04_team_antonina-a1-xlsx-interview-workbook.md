---
title: "Course prompt: interview data workbook (Excel)"
date: 2026-12-13
author: Antonina Chibisova
area: team
type: prompt
status: final
summary_en: Assignment 1 of 4 Nov: a markdown prompt that asks Claude in Excel for a workbook in which every count in the results is a formula traced to a participant.
event_date: 2026-11-04
related: [docs/prompts/course-ai-assignments/README.md]
---

# Course prompt: interview data workbook (Excel)

**한국어 요약:** 11/4 과제 1. Excel 안의 Claude에게 모든 숫자가 참여자까지 추적되는 통합 문서를 만들게 한 md 프롬프트입니다.

Added to the repository on 13 Dec 2026 by Antonina from the shared course folder. The text below is the file as its author wrote it (its opening comment read: Antonina 2026/11/04 12:15).

---

# **Interview data workbook: can every number in our results be traced to a participant?**

## **Task**

* Build the workbook in the Excel file that is open now.  
* The workbook keeps all our interview data in one traceable place.  
* Every count in our slides and brief must come from a formula here.  
* The readers are our team and professor, who check the numbers.

## **Background**

* We are a 4-person team in the Human-Centered Design Studio (CITE405).  
* Our service concept tracks household items of two types:  
  * expiring items: food, medicines, cosmetics, household chemicals;  
  * replaceable items: filters, batteries, sponges, toothbrushes.  
* Our data come from 14 end users, 1 pilot, 3 providers and 11 card sorts.  
* Our 12 requirements (R1–R12) are grouped into 5 themes:  
  * input: R1, R11;  
  * dates: R2, R3, R4;  
  * reminders: R5, R8;  
  * overview: R6, R9;  
  * social: R7, R10, R12.

## **Sources**

* Use only the attached files as the source of facts.  
* Use report sections 1.4, 4, 5 and Appendix D as the main source.  
* Enter values exactly as the report states them.  
* Leave a cell empty when the report gives no value.  
* Mark any doubtful value as "not verified" in a Notes column.

## **Sheets**

Create these sheets in this order.

1. Summary  
   * Title cell: one sentence  
   * Key numbers: a small table linked by formula to the other sheets.  
   * Chart: one bar chart of the 10 finding counts.  
2. Participants  
   * Rows: one per person, 14 end users plus the pilot.  
   * Columns: ID, name, age, occupation, lives with, home, app comfort (1–5), interviewer, mode, date.  
   * Counted column: "yes" for end users, "no" for the pilot.  
3. Findings  
   * Rows: the 14 end users; columns: the 10 findings in report section 5\.  
   * Cells: 1 if the report names the person, 0 if not.  
   * Bottom rows: count and percentage of 14, both by formula.  
   * Photo finding: note the one "partly" participant, who the report does not name.  
4. CardSort  
   * Raw table: participant, group name, card, added by participant (yes/no), set aside (yes/no).  
   * Pair matrix: 16 × 16 cards; each cell counts participants who grouped both cards together.  
   * Check cell: pain reliever \+ eye drops must equal 11\.  
5. Requirements  
   * Rows: R1–R12.  
   * Columns: ID, requirement, theme, evidence, participants, count.  
   * Count: link to the Findings sheet where a matching finding exists.

## **Sheet rules**

* Tables: format each data range as an Excel Table with a header row.  
* Formulas: compute every count and percentage; never type a total.  
* Layout: freeze header rows, avoid merged cells, use one accent color.  
* Terms: always use "end users", "providers", "items", "expiring items", "replaceable items".  
* Names: use participant names as written in the report.

## **Output**

* After building, list the sheets and what each one holds.  
* Compare the Findings counts with report section 5 and list any mismatch.  
* Then list every value marked "not verified".
