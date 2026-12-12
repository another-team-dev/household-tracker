---
title: 커밋 dcc4989: feat(api-ai): turn on the assistant in the public app
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit dcc4989 (2026-12-06): feat(api-ai): turn on the assistant in the public app
event_date: 2026-12-06
related: [docs/commits/README.md, docs/pull-requests/pr-08.md]
---

# 커밋 dcc4989: feat(api-ai): turn on the assistant in the public app

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `dcc4989` (58번째 / 전체 98개) |
| 날짜 | 2026-12-06 |
| 작성자 | Claude Code 세션 (커밋 작성자 이름이 Claude로 남음) |
| 종류 | `feat`, 범위 `api-ai` |
| 크기 | 파일 5개, +45줄 / -8줄 |
| 들어간 PR | #8 |

## 커밋 메시지 (원문)
```
feat(api-ai): turn on the assistant in the public app

LIVE_ASSISTANT = true for the usability tests. The chat shows the
test-mode warning; ?mock still plays the examples. Cache v19.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/config.js` | 수정 | 4 | 4 |
| `app/sw.js` | 수정 | 1 | 1 |
| `docs/assistant-setup.md` | 수정 | 4 | 3 |
| `docs/decisions/2026-12-06_api-ai_turn-on-assistant-for-usability-tests.md` | 새 파일 | 32 | 0 |
| `docs/members/jihan-im/2026-12-05_daily-log.md` | 수정 | 4 | 0 |

## 살펴볼 점
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 문서가 함께 들어갔습니다: `docs/assistant-setup.md`, `docs/decisions/2026-12-06_api-ai_turn-on-assistant-for-usability-tests.md`, `docs/members/jihan-im/2026-12-05_daily-log.md`

## 앞뒤 커밋
- 이전: `083708a` docs(api-ai): add prompt, plan, decision, bug, test, session and daily logs
- 다음: `8b82c79` fix(assistant): keep undo on partial saves and hold uncertain dates
