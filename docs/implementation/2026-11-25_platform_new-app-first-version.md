---
title: 새 앱의 첫 버전: 스키마, 감사, PWA, 자동 검사 (11/25 하루)
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Reconstruction from commits 4da5442, e5726f6, 2bef5b8, 622fa19 of what changed and the likely reasons, with open questions for the author.
event_date: 2026-11-25
related: [docs/commits/2026-11-25_4da5442_add-supabase-core-schema-and-audit-of-the-protot.md, docs/commits/2026-11-25_e5726f6_add-live-test-results-to-the-prototype-audit.md, docs/commits/2026-11-25_2bef5b8_add-the-new-app-installable-web-app-on-supabase.md, docs/commits/2026-11-25_622fa19_add-end-to-end-test-for-the-app.md]
---

# 새 앱의 첫 버전: 스키마, 감사, PWA, 자동 검사 (11/25 하루)

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Antonina Chibisova** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`4da5442`](../commits/2026-11-25_4da5442_add-supabase-core-schema-and-audit-of-the-protot.md) | Add Supabase core schema and audit of the prototype | 2 files changed, 477 insertions(+) |
| [`e5726f6`](../commits/2026-11-25_e5726f6_add-live-test-results-to-the-prototype-audit.md) | Add live-test results to the prototype audit | 1 file changed, 24 insertions(+) |
| [`2bef5b8`](../commits/2026-11-25_2bef5b8_add-the-new-app-installable-web-app-on-supabase.md) | Add the new app: installable web app on Supabase | 14 files changed, 867 insertions(+) |
| [`622fa19`](../commits/2026-11-25_622fa19_add-end-to-end-test-for-the-app.md) | Add end-to-end test for the app | 1 file changed, 87 insertions(+) |

## 무엇이 바뀌었나 (기록 그대로)
- `Add Supabase core schema and audit of the prototype`: 416줄짜리 첫 스키마와 `docs/audit-v1.3.3.md`가 한 커밋에
- `Add live-test results to the prototype audit`: 감사에 실제 앱에서 본 결과 추가
- `Add the new app: installable web app on Supabase`: `app/` 전체
- `Add end-to-end test for the app`: `tests/e2e.py`
- 네 커밋이 모두 11/25, 중간 발표 당일

## 왜 그랬을까 (추정, 근거와 함께)
- 순서가 **감사 → 스키마 → 앱 → 검사**. 무엇이 잘못됐는지를 먼저 적고(감사), 그 문제를 구조로 막는 스키마를 쓴 뒤 화면을 만듦. 감사 문서의 "Fix" 열이 새 스키마의 어느 부분이 그 문제를 다루는지 가리킴
- 17:38에 이전을 제안하고 20:29에 새 앱 주소를 공유했으므로, 제안 전에 이미 상당 부분을 만들어 둔 것으로 보임. 채팅: "인터페이스를 조금 바꿨다. 병합하지 않고 승인을 기다린다"
- 첫 커밋 메시지가 Conventional Commits 형식이 아님. 팀 가이드(12/2) 이전

## 작성자에게 물을 것
- Claude Code 세션으로 만들었는가. 당시의 프롬프트가 남아 있는가 (12/2 본인의 제안: "이전에 쓴 프롬프트도 넣어야 하지 않을까")
- 프로토타입의 자료를 옮겼는가, 빈 DB에서 시작했는가

## 작성자의 답 (Antonina, 2026-12-13)
- Claude Code 세션으로 만들었습니다. 첫 요청의 원문과 구조화한 판: `docs/prompts/2026-11-25_platform_move-to-github-and-supabase.md`
- 프로토타입의 자료는 옮기지 않았고 빈 DB에서 시작했습니다 (Antonina의 기억. 저장소에 자료를 옮기는 스크립트는 없습니다).

## 이 문서를 고치는 법
Antonina이(가) 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
