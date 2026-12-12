---
title: 커밋 648916e: fix(assistant): confirm before saving demo items
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit 648916e (2026-12-03): fix(assistant): confirm before saving demo items
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 648916e: fix(assistant): confirm before saving demo items

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `648916e` (26번째 / 전체 98개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `fix`, 범위 `assistant` |
| 크기 | 파일 3개, +17줄 / -5줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
fix(assistant): confirm before saving demo items
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 10 | 2 |
| `app/js/i18n.js` | 수정 | 5 | 1 |
| `tests/e2e.py` | 수정 | 2 | 2 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `A`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `demoConfirmTitle` | Save the example to your inventory? | 시연 물품을 내 재고에 저장할까요? |
| `demoConfirmPhoto` | This example adds a carton of milk to your real inventory. | 이 예시는 내 재고에 우유를 추가해요. |
| `demoConfirmVoice` | This example adds milk and adds or updates eye drops in your real inventory. | 이 예시는 내 재고에 우유를 추가하고 안약을 추가하거나 수정해요. |
| `demoConfirmSave` | Save example | 시연 물품 저장 |
| `demoNote` | Camera and microphone play prepared examples. You choose whether to save the example items | 카메라·마이크 버튼은 미리 준비된 시연이에요. 예시 물품을 내 재고에 저장할지 선택할 수 있어요. |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `7467a2c` feat(push): add device subscriptions and scheduled delivery
- 다음: `78d07b3` feat(assistant): add opt-in Gemini text chat with review
