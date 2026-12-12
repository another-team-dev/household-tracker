---
title: 커밋 2c631e1: fix(chat): start the voice demo inline
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit 2c631e1 (2026-12-04): fix(chat): start the voice demo inline
event_date: 2026-12-04
related: [docs/commits/README.md]
---

# 커밋 2c631e1: fix(chat): start the voice demo inline

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `2c631e1` (50번째 / 전체 97개) |
| 날짜 | 2026-12-04 |
| 작성자 | Beomsoon Park |
| 종류 | `fix`, 범위 `chat` |
| 크기 | 파일 6개, +60줄 / -19줄 |

## 커밋 메시지 (원문)
```
fix(chat): start the voice demo inline
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 39 | 12 |
| `app/js/i18n-ru.js` | 수정 | 1 | 1 |
| `app/js/i18n.js` | 수정 | 1 | 1 |
| `app/sw.js` | 수정 | 1 | 1 |
| `tests/e2e.py` | 수정 | 7 | 2 |
| `tests/pilot_e2e.py` | 수정 | 11 | 2 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `vAssistant`, `DEMO`, `A`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `demoVoiceReview` | I heard that you opened the milk today and it expires on {e}, and that you opened the eye  | 우유는 오늘 개봉했고 소비기한은 {e}, 안약은 어제 개봉했다고 들었어요. 재고에 저장할까요? |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `bef561b` chore(db): align redesign migrations with production
- 다음: `8c6622d` feat(shopping): add inline quantity controls
