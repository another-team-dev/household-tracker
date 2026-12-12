---
title: 커밋 a2c73d8: feat(design): say on the new item form and on Home that the assistant 
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Fact sheet for commit a2c73d8 (2026-12-11): feat(design): say on the new item form and on Home that the assistant adds items from a photo or by voice
event_date: 2026-12-11
related: [docs/commits/README.md, docs/pull-requests/pr-14.md]
---

# 커밋 a2c73d8: feat(design): say on the new item form and on Home that the assistant 

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `a2c73d8` (74번째 / 전체 97개) |
| 날짜 | 2026-12-11 |
| 작성자 | Antonina Chibisova |
| 종류 | `feat`, 범위 `design` |
| 크기 | 파일 6개, +14줄 / -4줄 |
| 들어간 PR | #14 |

## 커밋 메시지 (원문)
```
feat(design): say on the new item form and on Home that the assistant adds items from a photo or by voice

A participant typed an item by hand while wishing she could scan it; the
assistant already does that, but the entry only said "Add with Assistant".
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 2 | 1 |
| `app/js/i18n-ru.js` | 수정 | 2 | 1 |
| `app/js/i18n.js` | 수정 | 2 | 1 |
| `app/styles.css` | 수정 | 4 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `tests/e2e.py` | 수정 | 3 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `vEdit`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `addWithAssistantSub` | Take a photo of the package or a receipt, or just say it. The assistant fills in the detai | 포장이나 영수증을 찍거나 말로 알려 주세요. 도우미가 내용을 대신 채워요. |
| `assistCard` | Add things with a photo, your voice or a short text | 사진, 음성, 짧은 글로 물품을 추가해요 |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `005c7ad` docs(platform): phone notification state on the reminder screens (implementation, test checklist)
- 다음: `6a9e439` docs(design): assistant entry on the new item form (implementation, test checklist)
