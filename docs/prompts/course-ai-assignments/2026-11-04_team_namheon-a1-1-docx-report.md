---
title: "Course prompt: context analysis report (Word)"
date: 2026-12-13
author: Namheon Kim
area: team
type: prompt
status: final
summary_en: Assignment 1 of 4 Nov by Namheon: the markdown source of the User and Contextual Analysis report, with the target settings for the Word file.
event_date: 2026-11-04
related: [docs/prompts/course-ai-assignments/README.md]
---

# Course prompt: context analysis report (Word)

**한국어 요약:** Namheon의 11/4 과제 1. User and Contextual Analysis 보고서의 md 원본과 Word 파일 설정입니다.

Added to the repository on 13 Dec 2026 by Antonina from the shared course folder. The text below is the file as its author wrote it.

---

## **정보**

* Name: Namheon Kim(김남헌)  
* Dates: 2026.11.04.  
* Times: 11:45

---

## target: docx file: Context\_Analysis\_Report.docx font: Arial 10.5 pt, headings navy 1F3A5F page: US Letter, 2 cm margins

# User and Contextual Analysis Report: Use-by Date Tracking App

Oct 17, 2026

## Introduction

People need a way to know whether a food they have opened is still good to eat, and today neither the package nor existing apps tell them. This project designs a use-by date tracking service that answers that question for food after it has been opened.

### The situation

Korea introduced use-by date labeling (소비기한 표시제) on January 1, 2023, with full enforcement from January 1, 2024\. A use-by date is the last date a food is safe to eat if the labeled storage method is followed. It applies to unopened food. Once a package is opened, the printed date no longer describes the product, and neither the law nor manufacturers give clear guidance. Our interviews with three food makers confirmed that even manufacturers have no data on how products change after opening.

Existing apps cover only the simplest part of the job. Apps such as Wonder Fridge and Expiry Date Notifier let users enter a date and receive an alert. None of them separates "the taste is declining" from "this is no longer safe," and none asks whether the item has been opened.

### Aims and requirements of the service

1. **Judge opened food, not just printed dates.** One tap on "I opened it" applies a rule based on the opening date.  
2. **Tell quality from safety.** Alerts come at two levels: quality may decline, and safety date approaching.  
3. **Show where each date comes from.** Each date is labeled as manufacturer information, public reference value, or app general rule.  
4. **Keep input light.** Barcode scan, approximate dates ("around the first week of November"), and later receipt import, so that users do not give up entering items.  
5. **Stay a reference tool.** The app never says a food is "safe to eat" and never asks about health conditions.

### Types of users

| Group | Who they are | Role in the service |
| :---- | :---- | :---- |
| End users, primary | Single-person households and dual-income two-person households | Buy small packs, often leave opened items unfinished, shop frequently |
| End users, secondary | Homemakers and householders | Buy for a family, need sharing among members |
| Service providers | Food makers: roasters, granola makers, bakeries | Produce the shelf-life information and know how products behave |
| Administrators and maintainers | The app team | Maintain the rule data that turns product attributes into dates |

## Part I: Interviews

### I.1 Service providers

#### Methods

We interviewed three food makers who produce and maintain shelf-life information for their own products. The assignment asks for at least two; we used three because their product categories behave differently over time, and a service that tracks opened food has to handle all of them.

| Provider | Who we spoke to | Product and storage type | Why we chose them |
| :---- | :---- | :---- | :---- |
| A: Coffee roasting and blending company | CEO and production team lead | Dry, shelf-stable; drip bags, tea bags, liquid sticks | Their products change slowly and in taste first (aroma, acidity), and they set shelf life by comparison with similar recognized samples |
| B: Granola manufacturer | CEO | Dry, shelf-stable, high in fat (nuts, peanut butter); sold in barrier pouches and through made-to-order group buys | Fat-rich foods are the main spoilage risk after opening, and their group-buy model links purchase records to production dates |
| C: Meal-bread bakery brand | CEO and an attendee from their side | Fresh and frozen bread, plus fresh sandwiches assembled in store | Their products span fresh, frozen, thawed, and re-frozen states, and they keep process records in an ERP |

All three are owner-operators or production leads who decide shelf life for their own products. The meetings were tasting, collaboration, and company-operations conversations. Shelf-life topics came up inside them, and we extracted what bears on the service. Sensitive management information from Interview C is left out of this report.

#### Results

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

What the providers told us, in order of importance for the service:

1. **Opened and unopened products have different shelf lives.** Interview A named opening as an important criterion, so the app must record it.  
2. **Taste goes first.** Past the date, food is not necessarily inedible, but its taste is badly damaged. Aroma and acidity fade, and lighter roasts change more. Interview B put taste and quality ahead of shelf life in business decisions. Interview C said that freezing, thawing, and re-freezing causes no safety problem but changes the taste a lot.  
3. **Form, type, and ingredients drive shelf life.** Drip bags, tea bags, and liquid sticks differ. Made-to-order items must be sold the day they are made. Bread without a printed date is good through that day. Fat-rich products such as peanut butter are the main concern for rancidity. An aluminum barrier pouch with silica gel gives about 10 to 12 months unopened.  
4. **Frozen sales extend shelf life sharply**, and the state at the time of purchase (refrigerated, frozen, thawed) must be known.  
5. **Nobody has post-opening data.** Interview B said how much taste changes over time has to be checked directly. Interview A sets dates by following similar recognized samples.  
6. **Makers are ready to share records.** Group-buy orders carry purchase dates close to production dates, and Interview C keeps process records in an ERP.

### I.2 End users

#### Methods

**Who we chose and why.** The service is for people who buy and keep consumables at home, so we interviewed adults who do at least part of that buying themselves. The assignment asks for eight end users; we interviewed eight (P1 to P8) and a ninth (P9) contributed screenshots of an app he already uses. We chose people who differ in the things that change how someone keeps track of items: household type (alone, with roommates, family with children), age (21 to 80), and comfort with apps (2 to 5 on a five-point scale). A service that works only for one of these groups would miss the others. Because food shelf life is one case of a wider habit of replacing things at home, the interview covered food, medicine, cosmetics, filters, and batteries, and we point out which findings are about food.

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

**What we asked and how.** Before the interview each participant filled in an intake form with four consent items, background, household, purchasing channels, and the apps they use, and some sent photos of the places where they keep these items. The interview followed the script in Appendix A, one question at a time, about "the last time" rather than "usually." Audio was recorded after spoken consent. The app idea was not mentioned during the interview. Near the end each participant sorted 16 cards of household items into groups of their own choosing with a small web tool, naming the groups and adding or removing cards as they liked; this is also the observation reported in Part II. Before these eight interviews the script was piloted once with a graduate student.

#### Results

The table counts how many of the eight interviewees (P1 to P8) gave each answer. Where a topic was not asked or not answered, the participant is not counted.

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

Three stories show how this looks in practice. P5, a student on an exchange semester, said: "the only time I actually realize that something is expired is if I'm about to consume it, usually, or use it in any way." He bought yogurt, forgot that his dorm has no fridge, and found it unusable at breakfast. P3 judges by sight and smell: "I think first of all I look at the condition of the product. Doesn't matter if it's cosmetic or food." She throws away the package, and with it the date, on the first day. P2 is open to a tool but sets a limit: "Maybe it's good for management, the date part. But if it's too difficult to use, I think I don't do it."

For food in particular, P2 said milk one or two days past the date is fine, P6 ate tofu past its date because throwing it away felt wasteful, and P8 ate an item whose date had slightly passed. P5 finds fruit the most frustrating item because he cannot tell how long it lasts or where it should be stored. P4 and P7 both separate the sealed shelf life from the shorter life after opening; P7 mentioned a year sealed and three months once opened for medicines and eye drops, and keeps that in her head.

The interview did not ask directly about the age of the person tracking. Still, the one participant aged 80 (P7) differs in method rather than concern: she keeps order by routine, with seasonal clear-outs, storage by purpose, and a notebook for health records, and she does not use apps for this.

### I.3 How the two sets of interviews fit together

Providers and users describe the same gap from two sides. Providers said that customers ask about the date after opening and that the printed date is a sealed-pack date; users said they do not record the opening date and notice only at the moment of use. Providers can print a clear sealed date, but only the user's side can capture the opening date and the storage place, so the app has to fill that gap. Providers also want customers to treat a date as guidance and not as a verdict, which matches users who judge by look and smell and sometimes eat past the date. The app should therefore show a source for each date (manufacturer, public reference, or app rule) and separate quality alerts from safety alerts.

## Part II: Direct Observation

### II.1 Methods

**What we observed.** We watched people use two existing tools, not our own. The first is the card-sorting web page that every end-user participant (P1 to P8) used during the interview: a screen of 16 cards of household items that the participant drags into groups, names, adds to, and removes from. It is a close stand-in for the first thing our app asks of a new user, which is to place everyday items into a structure of their own. We watched seven of the eight sessions (P7 did not do the sort). The second is the car-maintenance app that P9 already uses to track when parts and fluids need replacing; we studied its screens as an example of an existing tracker in daily use.

**Tasks.** In the card sort each participant was asked to (1) group the 16 cards in any way that makes sense to them, (2) name each group, (3) say what they would add or remove, and (4) talk aloud while doing so. We noted how they grouped, which cards they set aside, and what they added.

**What we recorded.** Audio of the session and the final screen of each sort. Participants' own words are used as quotes, and names are replaced by the codes from Part I.2.

### II.2 Why these tasks

Our app will ask a new user to put items into groups, so the way people group the same 16 items is a direct input to the home screen. Looking at a tracker that a person already uses (P9's car app) shows what an existing reminder habit looks like in daily life.

### II.3 Results

**Card sorting.** Seven participants produced seven different structures from the same 16 cards. Five (P2, P4, P5, P6, P8) grouped by product type or room, with categories such as food, medicine, bathroom and kitchen goods, and electronics. Two grouped by what they do about the item: P1 by trigger (random, when it runs out, check the date, periodic) and P3 by checking behavior (do not check, check, look at conditions). One participant set aside eye drops and a pain reliever as a separate pair because they are used differently from the rest.

Several people changed the set. P5 added antibiotics, toothpaste, dish soap, and fruit, and created groups for health, tech, self-care, cleaning, and food and drink. Another participant added vegetables and lipstick. These additions show items people think about that the card set missed: fruit and vegetables (short shelf life), antibiotics (a short, fixed course), and daily-use hygiene items.

The pattern for design is that a default grouping by type will fit most people, while a minority think in terms of action and will want a second view.

**P9's car app.** P9 already uses a tracker for the replacement of car consumables, so this user accepts a rule-based reminder for a costly, safety-related item. The screens we saw are used as an example of the kind of schedule-based reminder our app will extend to food and household goods.

## Part III: Personas and Context Analysis

### III.1 Personas

The four personas below are composites built from the eight interviews in Part I.2 and the providers in Part I.1. Names are invented. The participants whose answers each persona draws on are listed in the last row.

|  | Minjae, the solo researcher | Alex, the dorm student | Sunhee, the household manager | Galina, the long-time home keeper |
| :---- | :---- | :---- | :---- | :---- |
| Age and home | 35, studio, lives alone | 21, shared dormitory room, often a short stay | 43 to 53, apartment with a partner and children | 80, lives alone, apartment or summer house by season |
| App comfort | High (5) | High (5) | Medium to high (4 to 5\) | Low (2) |
| Buys | Groceries, a few household items, delivery orders | Snacks, fruit, drinks, cosmetics, small amounts often | Large weekly shop, bulk household goods, medicine for several people | A little at a time, familiar shops, seasonal stock |
| How they track now | Nothing written; sees the date when he opens the item | Looks and smells; throws the package away on day one | Memory and habit; another family member sometimes reminds | Routine, seasonal clear-outs, storage by purpose, a notebook for health |
| Main pain | Buys duplicates, forgets what is in the fridge | Forgets there is no fridge, finds spoiled items at the moment of use | Too many items and people to track; waste | Remembering opened-versus-sealed life of medicine and drops |
| What they want from an app | Almost no setup, honest dates | Photo in, reminder out, shared with roommates | Shared household view, buy-before-you-run-out | Simple, large text, no account; help from family |
| Evidence | P2, P4 | P3, P5 | P1, P6, P8 | P7 |

**Minjae's day.** He gets home with delivery boxes and puts food away without looking at dates. A week later he opens the milk, smells it, and drinks it. He would use a tool that fills in the dates for him, and would drop it the first time it asks him to type a list: "if it's too difficult to use, I think I don't do it."

**Alex's day.** He buys yogurt, forgets his room has no fridge, and finds it unusable at breakfast. He wants to take a photo of the item, have the app guess the date, and let his roommates see what is shared.

**Sunhee's day.** She buys for several people. She learns an item is expired when someone is about to use it, and she sometimes eats food past its date because throwing it away feels wasteful. She wants a view that shows what the household already has before she shops, and one place the whole family can see.

**Galina's day.** She keeps order by routine and by season, and holds the sealed and opened shelf life of her medicines in her head. She does not need many features; she needs a few clear reminders that a family member can set up for her.

### III.2 Context analysis

#### Physical context

The items sit in three kinds of places: the kitchen (fridge, pantry), the bathroom, and a medicine or storage area. The storage photos show crowded shelves, items kept in their original packages, medicine in a cabinet or on a shelf with little organization, and cosmetics grouped in a bag or a drawer. This leads to four design constraints.

- The user has wet or full hands in the kitchen and bathroom, and the phone is usually in a pocket, so capture must work with one hand and one tap.  
- Dates are printed on the package in small type, often on the bottom or crimp, so the camera must read them at an angle and in poor light.  
- Dormitories and shared flats may have no fridge, so storage place should be an editable attribute and not assumed.  
- Fruit and vegetables have no printed date, so the app should offer a typical life with a storage tip.

#### Social context

Six of eight participants said another person notices, reminds, or does the replacing, and five live with a partner, roommates, or children. Buying and discarding are shared decisions, and a shared item can expire because each person assumes someone else knows. Roommates split costs but not responsibility. In families, one person (often not the one who bought) discovers the problem. The service therefore needs a shared household space, a visible owner for each item, and a way to say "I'm using this up" without an argument.

#### Cultural context

The interviews span Korean, Russian-speaking, and English-speaking participants and several attitudes to waste. Korean participants described reluctance to throw food away even after its date, which fits the 2023 change to use-by labeling that told consumers the date is the last day of safe consumption, not of sale. Interviews in Russian and English described a stronger reliance on look and smell. A global product therefore needs to show whether a date is a quality hint or a safety limit, in local terms, and avoid scolding people for eating past a date. Language support also matters: the intake form and the interviews were done in three languages, and the older participant used Russian only.

### III.3 Requirements from the analysis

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

## Appendices

### Appendix A: Interview Questions (end users)

One question at a time, asked about "the last time" rather than "usually." Questions marked \* were asked of every participant. Age, occupation, education, household, where they buy, apps used, and comfort with apps were collected in the intake form and not asked again. The app idea was not mentioned, and no question touched health conditions.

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

The questions were piloted with one graduate student before the eight interviews. After the pilot we dropped the suggested feelings in 2.1, replaced the cost-time-stress question in 2.4 with a simpler one, and stopped listing input methods in 6.1.

### Appendix B: Detailed Interview Data

The table gives, for each interviewee, the answers behind the counts in Part I.2. A tick means the participant gave that answer. The full audio is submitted separately as raw material.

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

**Quotes used in the report.** P5: "the only time I actually realize that something is expired is if I'm about to consume it, usually, or use it in any way." P3: "I think first of all I look at the condition of the product. Doesn't matter if it's cosmetic or food." P2: "Maybe it's good for management, the date part. But if it's too difficult to use, I think I don't do it."

**Card sorting, final groups.** P1: random, when it runs out, check the date, periodic. P2, P4, P5, P6, P8: product type or room (food, medicine, bathroom and kitchen goods, electronics, cosmetics). P3: do not check, check, look at conditions. P5 added antibiotics, toothpaste, dish soap, fruit. P7 did not sort.

### Appendix C: Observation Tasks and Sites Observed

Sites and tools observed: (1) the card-sorting web page used in the interviews; (2) the car-maintenance app that P9 uses.

| Tool | Task given | What we noted |
| :---- | :---- | :---- |
| Card-sort page | Group the 16 cards in any way you like | Basis of grouping, order, cards set aside |
| Card-sort page | Name each group | Words used for the groups |
| Card-sort page | Say what you would add or remove | Added and removed items |
| Card-sort page | Think aloud | Reasons for placing items |
| Car-maintenance app | Review the screens of the existing reminder setup | How reminders and schedules are shown |

Recorded per session: audio and the final screen. Photos and audio are submitted separately as raw material.

### Appendix D: Detailed Observation Data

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
