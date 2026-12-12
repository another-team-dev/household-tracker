---
title: 커밋 8c6622d: feat(shopping): add inline quantity controls
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Fact sheet for commit 8c6622d (2026-12-04): feat(shopping): add inline quantity controls
event_date: 2026-12-04
related: [docs/commits/README.md]
---

# 커밋 8c6622d: feat(shopping): add inline quantity controls

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `8c6622d` (50번째 / 전체 98개) |
| 날짜 | 2026-12-04 |
| 작성자 | Beomsoon Park |
| 종류 | `feat`, 범위 `shopping` |
| 크기 | 파일 7개, +118줄 / -11줄 |

## 커밋 메시지 (원문)
```
feat(shopping): add inline quantity controls
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/api.js` | 수정 | 6 | 4 |
| `app/js/app.js` | 수정 | 73 | 6 |
| `app/js/i18n-ru.js` | 수정 | 3 | 0 |
| `app/js/i18n.js` | 수정 | 3 | 0 |
| `app/styles.css` | 수정 | 4 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `tests/pilot_e2e.py` | 수정 | 28 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `diff`, `archiveItem`, `setRow`, `vMore`, `A`, `toggleShop`
- `app/js/api.js`: `supabaseApi`, `mockApi`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `shopQuantityMinus` | Decrease quantity for {name} | {name} 수량 줄이기 |
| `shopQuantityPlus` | Increase quantity for {name} | {name} 수량 늘리기 |
| `shopQuantityConflict` | The shopping list changed. Try adjusting the quantity again. | 장보기 목록이 바뀌었어요. 수량을 다시 조절해 주세요. |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `2c631e1` fix(chat): start the voice demo inline
- 다음: `f12322d` feat(api-ai): attach a photo, type a note, then send; show the photo in the chat
