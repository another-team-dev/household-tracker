---
title: api 폴더 안내
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: Index of the server-side interfaces: two Edge Functions and five database functions.
related: [docs/architecture/data-access-layer.md]
---

# api 폴더 안내

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

서버 쪽에서 부를 수 있는 것들을 하나씩 설명합니다. 브라우저 쪽 인터페이스(`api.js`)는 `docs/architecture/data-access-layer.md`에 있습니다.

## Edge Function (HTTP)
| 문서 | 누가 부르나 |
|---|---|
| `assistant.md` (기존, Jihan·Antonina) | 앱 (로그인한 구성원) |
| `send-reminders.md` | Supabase Cron (비밀 토큰) |

## DB 함수 (RPC)
| 문서 | 누가 부르나 |
|---|---|
| `rpc-create-household.md` | 로그인 사용자 |
| `rpc-join-household.md` | 로그인 사용자 |
| `rpc-rotate-join-code.md` | 집 owner |
| `rpc-reserve-assistant-request.md` | 서버만 |
| `rpc-claim-push-reminders.md` | 서버만 |

## 규칙 (팀 가이드)
- 동작 하나에 파일 하나
- 동작이 바뀌면 새 파일을 만들지 말고 **기존 파일을 고칩니다**
- 요청, 응답, 오류, 부수 효과를 적습니다
