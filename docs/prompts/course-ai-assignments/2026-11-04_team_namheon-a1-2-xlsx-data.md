---
title: "Course prompt: context analysis data workbook (Excel)"
date: 2026-12-13
author: Namheon Kim
area: team
type: prompt
status: final
summary_en: Assignment 1 of 4 Nov by Namheon: the markdown source of the data workbook, one heading per sheet, taken from the context analysis report.
event_date: 2026-11-04
related: [docs/prompts/course-ai-assignments/README.md]
---

# Course prompt: context analysis data workbook (Excel)

**한국어 요약:** Namheon의 11/4 과제 1. 보고서의 표를 시트별로 나눈 Excel 통합 문서의 md 원본입니다.

Added to the repository on 13 Dec 2026 by Antonina from the shared course folder. The text below is the file as its author wrote it.

---

## **정보**

* Name: Namheon Kim(김남헌)  
* Dates: 2026.11.04.  
* Times: 11:58

---

## target: xlsx file: Context\_Analysis\_Data.xlsx font: Arial

# Context Analysis: Data Workbook

One `##` heading \= one sheet. Header row is dark blue with white bold text, frozen, with filters. Source: the Context Analysis report.

## Overview

| Sheet | What it holds |
| :---- | :---- |
| Participants | End-user profiles P1 to P9 |
| End-user findings | Count of each interview finding |
| Theme matrix | Ticks per participant |
| Provider methods | The three service providers |
| Provider findings | Ticks per provider |
| Personas | Four composite personas |
| Requirements | Requirements and evidence |
| User types | User groups and roles |
| Interview questions | Appendix A script |
| Observation tasks | Appendix C |
| Observation data | Appendix D |

Formulas on Overview: top finding \= Theme matrix J2 & " of " & K2; check \= SUM of Theme matrix J2:J14.

## Participants

*End-user profiles P1 to P9*

| ID | Age | Occupation | Education | Experience in a related field | App comfort (1 to 5\) | Lives with | Home | Interview language |
| :---- | :---- | :---- | :---- | :---- | :---: | :---- | :---- | :---- |
| P1 | 43 | Part-time worker and homemaker | Master's | No | 4 | Partner, children under and over 12 | Apartment | Korean, with an interpreter |
| P2 | 35 | Doctoral student | Doctorate | Yes | 5 | Alone | Studio | English |
| P3 | 21 | Undergraduate, business | Bachelor's (in progress) | Somewhat | 5 | Roommates | Dormitory | English |
| P4 | 23 | Job seeker, IT analyst | Bachelor's | No | 5 | Roommate | Apartment | English |
| P5 | 21 | Undergraduate, electrical engineering | Bachelor's (in progress) | Somewhat | 5 | Roommates (exchange semester) | Dormitory | English |
| P6 | 53 | Full-time employee, economics and finance | Master's | No | 5 | Children 12 or older | Apartment | Korean |
| P7 | 80 | Retired, education administration | Master's | Somewhat | 2 | Alone | Apartment or summer house, by season | Russian |
| P8 | 33 | Professional, sports | High school | Somewhat | 4 | Partner, child under 12 | Apartment | Korean |
| P9 | 53 | Self-employed, theology | Master's | No | 3 | Partner | House | No interview; screenshots only |

## End-user findings

*Count of each interview finding*

| What we heard | Count | Who | What it means for the service |
| :---- | :---: | :---- | :---- |
| Has never kept a list, note, or app for expiry or replacement | 7 of 8 | All but P4 | Any tool that starts with "build your list" will be abandoned |
| Says manual upkeep is more effort than the problem is worth | 5 of 8 | P1, P2, P3, P4, P5 | Entry must take one action, and the app should fill the rest |
| Notices at the moment of use, not on a schedule | 6 of 8 | P1, P2, P3, P5, P6, P8 | Alerts should reach people before the moment of use, in a form they will notice |
| Judges by condition (look, smell, function) as well as by date | 5 of 8 | P2, P3, P4, P5, P7 | Quality alerts should ask for a look or smell check, not only show a date |
| Does not record when an item was opened | 5 of 8 | P1, P2, P3, P5, P6 | The app must capture the opening date at the moment of opening |
| Would capture an item by photo | 5 of 8 | P1, P2, P3, P5, P7 | Photo-first capture; P4 screenshots order lists, P6 and P8 would simply tell someone |
| Accepts an approximate date | 6 of 8 | P2, P3, P4, P5, P6, P7 | Accept week or month ranges, with exact dates required only for medicine (P4) |
| Throws away receipts and most packaging soon after buying | 5 of 8 | P2, P3, P5, P6, P8 | The date on the package may be gone, so capture it at purchase |
| Ate or would eat food a day or more past its date | 3 of 8 | P2, P6, P8 | Past the date is not the same as unsafe; separate quality from safety |
| Another person notices, reminds, or does the replacing | 6 of 8 | P1, P2, P3, P4, P5, P7 | Sharing with a partner, roommate, or family member is a core need |
| Main pain is buying duplicates or too much, not expiry | 3 of 8 | P2, P4, P6 | Show what the household already has when someone is about to buy |
| Sorted cards by product type or room | 5 of 7 | P2, P4, P5, P6, P8 | The default view should group items by type |
| Sorted cards by what they do about the item | 2 of 7 | P1, P3 | Also let people view items as "check the date," "when it runs out," and "periodic" |

## Theme matrix

*Ticks per participant. Sheet adds Count \=COUNTIF(B:I,"✓"), Interviewed (n; 8, or 7 for card-sort rows), Share \=Count/n*

| Theme | P1 | P2 | P3 | P4 | P5 | P6 | P7 | P8 |
| :---- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Never kept a list, note, or app | ✓ | ✓ | ✓ |  | ✓ | ✓ | ✓ | ✓ |
| Manual upkeep not worth the effort | ✓ | ✓ | ✓ | ✓ | ✓ |  |  |  |
| Notices at the moment of use | ✓ | ✓ | ✓ |  | ✓ | ✓ |  | ✓ |
| Judges by condition as well as date |  | ✓ | ✓ | ✓ | ✓ |  | ✓ |  |
| Does not record the open date | ✓ | ✓ | ✓ |  | ✓ | ✓ |  |  |
| Would capture by photo | ✓ | ✓ | ✓ |  | ✓ |  | ✓ |  |
| Accepts an approximate date |  | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |  |
| Discards receipt and package early |  | ✓ | ✓ |  | ✓ | ✓ |  | ✓ |
| Ate food past its date |  | ✓ |  |  |  | ✓ |  | ✓ |
| Another person helps or reminds | ✓ | ✓ | ✓ | ✓ | ✓ |  | ✓ |  |
| Main pain is duplicates |  | ✓ |  | ✓ |  | ✓ |  |  |
| Card sort by type or room |  | ✓ |  | ✓ | ✓ | ✓ |  | ✓ |
| Card sort by action | ✓ |  | ✓ |  |  |  |  |  |

## Provider methods

*The three service providers*

| Provider | Who we spoke to | Product and storage type | Why we chose them |
| :---- | :---- | :---- | :---- |
| A: Coffee roasting and blending company | CEO and production team lead | Dry, shelf-stable; drip bags, tea bags, liquid sticks | Their products change slowly and in taste first (aroma, acidity), and they set shelf life by comparison with similar recognized samples |
| B: Granola manufacturer | CEO | Dry, shelf-stable, high in fat (nuts, peanut butter); sold in barrier pouches and through made-to-order group buys | Fat-rich foods are the main spoilage risk after opening, and their group-buy model links purchase records to production dates |
| C: Meal-bread bakery brand | CEO and an attendee from their side | Fresh and frozen bread, plus fresh sandwiches assembled in store | Their products span fresh, frozen, thawed, and re-frozen states, and they keep process records in an ERP |

## Provider findings

*Ticks per provider. Sheet adds Providers (of 3\) \=COUNTIF(B:D,"✓")*

| Finding | A | B | C |
| :---- | :---: | :---: | :---: |
| Shelf life differs by product form or food type | ✓ | ✓ | ✓ |
| Shelf life depends on whether the product has been opened | ✓ |  |  |
| Taste declines before the food becomes unsafe | ✓ | ✓ | ✓ |
| Packaging and ingredients (especially fat) govern storage life |  | ✓ |  |
| Storage state (frozen, thawed, re-frozen) changes shelf life and taste |  |  | ✓ |
| Dates are set from similar recognized samples rather than measured separately | ✓ |  |  |
| No data exists on how the product changes after opening |  | ✓ |  |
| Purchase or production records are already structured |  | ✓ | ✓ |

## Personas

*Four composite personas*

|  | Minjae, the solo researcher | Alex, the dorm student | Sunhee, the household manager | Galina, the long-time home keeper |
| :---- | :---- | :---- | :---- | :---- |
| Age and home | 35, studio, lives alone | 21, shared dormitory room, often a short stay | 43 to 53, apartment with a partner and children | 80, lives alone, apartment or summer house by season |
| App comfort | High (5) | High (5) | Medium to high (4 to 5\) | Low (2) |
| Buys | Groceries, a few household items, delivery orders | Snacks, fruit, drinks, cosmetics, small amounts often | Large weekly shop, bulk household goods, medicine for several people | A little at a time, familiar shops, seasonal stock |
| How they track now | Nothing written; sees the date when he opens the item | Looks and smells; throws the package away on day one | Memory and habit; another family member sometimes reminds | Routine, seasonal clear-outs, storage by purpose, a notebook for health |
| Main pain | Buys duplicates, forgets what is in the fridge | Forgets there is no fridge, finds spoiled items at the moment of use | Too many items and people to track; waste | Remembering opened-versus-sealed life of medicine and drops |
| What they want from an app | Almost no setup, honest dates | Photo in, reminder out, shared with roommates | Shared household view, buy-before-you-run-out | Simple, large text, no account; help from family |
| Evidence | P2, P4 | P3, P5 | P1, P6, P8 | P7 |

## Requirements

*Requirements and evidence*

| Requirement | Comes from | Persona |
| :---- | :---- | :---- |
| One-tap or photo capture, dates read by the app | Pain of manual upkeep; wet hands; packaging thrown away | Alex, Minjae |
| Open-date capture at the moment of opening | Five of eight never record it | All |
| Quality and safety alerts shown separately, with a look and smell prompt | Judging by condition; eating past dates | Sunhee, Minjae |
| Shared household view with an owner for each item | Six of eight rely on another person | Alex, Sunhee, Galina |
| Show what is already owned before a purchase | Duplicates are the main pain for three of eight | Minjae, Sunhee |
| Group by type by default, with an action view | Five sorted by type; two by action | All |
| Large text and family setup | Low app comfort at age 80 | Galina |
| Editable storage place, typical life for fruit and vegetables | No fridge in a dorm; no printed date | Alex |

## User types

*User groups and roles*

| Group | Who they are | Role in the service |
| :---- | :---- | :---- |
| End users, primary | Single-person households and dual-income two-person households | Buy small packs, often leave opened items unfinished, shop frequently |
| End users, secondary | Homemakers and householders | Buy for a family, need sharing among members |
| Service providers | Food makers: roasters, granola makers, bakeries | Produce the shelf-life information and know how products behave |
| Administrators and maintainers | The app team | Maintain the rule data that turns product attributes into dates |

## Interview questions

*Appendix A script*

| \# | Question |
| :---- | :---- |
| 0.1 \* | Before we start, is it okay if I record audio now? I will also ask before I take any photo. |
| 1.1 \* | Think about things at home that you replace sometimes, or that can expire. What comes to your mind? |
| 1.2 | Anything else? For example in the bathroom, the kitchen, your bag, or among electronics? |
| 1.3 \* | Where do you keep these things? |
| 2.1 \* | Think about the last time you found something expired, running out, or overdue to replace. What happened? How did you notice? What did you do next? How did you feel about it? |
| 2.2 \* | Tell me about the last time you replaced something, like a filter, batteries, or a toothbrush. How did you know it was time? |
| 2.3 | Was there a time when you needed something at home and it was missing or could not be used? |
| 2.4 | What happened because of that? |
| 3.1 \* | How do you know when something needs to be thrown away or replaced? What do you look at? What makes you check in the first place? |
| 3.2 \* | Have you ever kept a list, a note, a calendar entry, or an app for this? What happened with it? What happened in the first week? And after two months? |
| 3.3 \* | Has anyone (family, friends, videos, anyone) taught you or reminded you how to look after these things? Who? How often? |
| 3.4 | When you start using something new, how do you know the day you started or opened it? |
| 3.5 | If someone else at home notices or buys these things: how do you and that person share this? |
| 4.1 \* | After you buy something, what is left: a receipt, an order record, the packaging? |
| 4.2 | If order history came up: have you ever opened it to check something you have at home? For what? |
| 5.1 \* | (Card sorting) Here are cards with things people keep at home. Please put them into groups in a way that feels natural for checking or restocking. You can remove cards or add new ones. |
| 5.2 \* | How did you decide on these groups? What would you call each one? |
| 5.3 | Is anything missing? Could any card go in two groups? |
| 6.1 \* | Think about the last thing you bought that has a date or needs replacing. How would you tell someone who helps you that you have it now? |
| 6.2 \* | Think of something you recently threw away or replaced. If you had known the date only roughly, such as "around the first week of November," would that have been enough? When would it not? |
| 6.3 | (Show cards: say it aloud, photograph the item or its date, photograph a receipt or order screen, paste a list of purchases, type it by hand, a helper sorts items into groups.) Have you done any of these? What would worry you? |
| 6.4 | Is there anything you would not want to say aloud or photograph? |
| 7.1 \* | Which part of all this is hardest for you, or the part you tend to put off? |
| 7.2 \* | Is there something I should have asked but did not? |
| 7.3 | Who else could tell me about this? |

## Observation tasks

*Appendix C*

| Tool | Task given | What we noted |
| :---- | :---- | :---- |
| Card-sort page | Group the 16 cards in any way you like | Basis of grouping, order, cards set aside |
| Card-sort page | Name each group | Words used for the groups |
| Card-sort page | Say what you would add or remove | Added and removed items |
| Card-sort page | Think aloud | Reasons for placing items |
| Car-maintenance app | Review the screens of the existing reminder setup | How reminders and schedules are shown |

## Observation data

*Appendix D*

| Session | Tool observed | Task | What happened |
| :---- | :---- | :---- | :---- |
| P1 | Card-sort page | Group, name, add or remove | Grouped by action trigger: random, when it runs out, check the date, periodic |
| P2 | Card-sort page | Group, name, add or remove | Grouped by product type |
| P3 | Card-sort page | Group, name, add or remove | Grouped by checking behavior: do not check, check, look at conditions |
| P4 | Card-sort page | Group, name, add or remove | Grouped by product type or room |
| P5 | Card-sort page | Group, name, add or remove | Product type, plus added antibiotics, toothpaste, dish soap, fruit |
| P6 | Card-sort page | Group, name, add or remove | Grouped by product type |
| P8 | Card-sort page | Group, name, add or remove | Grouped by product type or room |
| P9 | Car-maintenance app screens | Review of existing reminder screens | Rule-based replacement reminders in daily use |

&nbsp;
