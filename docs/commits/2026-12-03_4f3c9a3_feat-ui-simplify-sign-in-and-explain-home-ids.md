---
title: 커밋 4f3c9a3: feat(ui): simplify sign-in and explain home IDs
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Fact sheet for commit 4f3c9a3 (2026-12-03): feat(ui): simplify sign-in and explain home IDs
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-06.md]
---

# 커밋 4f3c9a3: feat(ui): simplify sign-in and explain home IDs

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `4f3c9a3` (39번째 / 전체 97개) |
| 날짜 | 2026-12-03 |
| 작성자 | Beomsoon Park |
| 종류 | `feat`, 범위 `ui` |
| 크기 | 파일 7개, +58줄 / -32줄 |
| 들어간 PR | #6 |

## 커밋 메시지 (원문)
```
feat(ui): simplify sign-in and explain home IDs
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/icons/google-g.png` | 새 파일 | - | - |
| `app/js/app.js` | 수정 | 19 | 7 |
| `app/js/i18n-ru.js` | 수정 | 5 | 7 |
| `app/js/i18n.js` | 수정 | 6 | 4 |
| `app/styles.css` | 수정 | 12 | 6 |
| `app/sw.js` | 수정 | 2 | 2 |
| `tests/e2e.py` | 수정 | 14 | 6 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `nav`, `A`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `withGoogle` | Continue with Google | Google로 계속하기 |
| `googleSoon` | Google sign-in is coming soon. | Google 로그인은 준비 중이에요. |
| `haveCode` | Open with a home ID | 집 ID로 열기 |
| `homeIdHelp` | What is a home ID? | 집 ID가 무엇인가요? |
| `homeIdPrivacy` | Anyone with the ID can open that home, so share it only with people you live with. | ID를 아는 사람은 같은 집을 열 수 있으니 함께 사는 사람에게만 공유해 주세요. |
| `tip_code` | A home ID lets you reopen the same inventory on another phone or after signing out. Find i | 집 ID를 입력하면 다른 휴대폰이나 로그아웃한 뒤에도 같은 집의 물품 목록을 열 수 있어요. {settings} → 집 ID에 |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `bad5585` fix(dev): serve local previews with fresh assets
- 다음: `703136b` fix(ui): keep the home ID help toggle stable while typing
