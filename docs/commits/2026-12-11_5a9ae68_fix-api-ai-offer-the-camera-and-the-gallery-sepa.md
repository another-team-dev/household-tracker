---
title: 커밋 5a9ae68: fix(api-ai): offer the camera and the gallery separately for photos
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit 5a9ae68 (2026-12-11): fix(api-ai): offer the camera and the gallery separately for photos
event_date: 2026-12-11
related: [docs/commits/README.md, docs/pull-requests/pr-11.md]
---

# 커밋 5a9ae68: fix(api-ai): offer the camera and the gallery separately for photos

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `5a9ae68` (66번째 / 전체 98개) |
| 날짜 | 2026-12-11 |
| 작성자 | Antonina Chibisova |
| 종류 | `fix`, 범위 `api-ai` |
| 크기 | 파일 5개, +18줄 / -4줄 |
| 들어간 PR | #11 |

## 커밋 메시지 (원문)
```
fix(api-ai): offer the camera and the gallery separately for photos

Chrome on Android opened only the gallery for a plain image input, so a
package could not be photographed (usability session 2). The photo button
now asks: Take a photo (capture input) or Choose from gallery.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 9 | 3 |
| `app/js/i18n-ru.js` | 수정 | 1 | 0 |
| `app/js/i18n.js` | 수정 | 1 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `tests/e2e.py` | 수정 | 6 | 0 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `toggleVoice`, `A`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `takePhoto` | Take a photo | 사진 찍기 |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `4760391` feat(onboarding): highlight AI chat, photos, and voice
- 다음: `892cff2` docs(api-ai): camera and gallery choice (bug, implementation, test checklist)
