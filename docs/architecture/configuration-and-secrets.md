---
title: 설정과 비밀 값: 무엇이 어디에 있나
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: Where every configuration value lives: public values in the repository, secrets in Supabase, and local developer settings.
related: [docs/decisions/2026-12-03_api-ai_key-on-server-side.md, docs/web-push.md, docs/assistant-setup.md]
---

# 설정과 비밀 값: 무엇이 어디에 있나

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

이 저장소는 공개입니다. 아래 구분이 깨지면 키가 노출됩니다. **이 문서에는 이름만 적고 값은 적지 않습니다.**

## 1. 저장소에 있어도 되는 값 (`app/js/config.js`)
| 이름 | 무엇 | 왜 공개해도 되나 |
|---|---|---|
| `SUPABASE_URL` | 프로젝트 주소 | 브라우저가 어차피 접속하는 주소 |
| `SUPABASE_KEY` | 공개용(publishable) 키 | RLS 규칙과 함께여야만 동작. 이 키로는 자기 집 자료만 |
| `PUSH_PUBLIC_KEY` | VAPID 공개 키 | 공개 키 |
| `LIVE_ASSISTANT` | 공개 앱에서 AI를 켤지 | 스위치 |

파일 첫 줄: "설계상 공개. 여기에 비밀 키를 절대 넣지 말 것."

## 2. Supabase Edge Function Secrets (서버에만)
| 이름 | 쓰는 곳 |
|---|---|
| `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL`, `AI_AUTH_HEADER` | `assistant` |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` | `send-reminders` |
| `PUSH_SCHEDULER_TOKEN` (32자 이상) | `send-reminders` |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | 두 함수 (Supabase가 제공) |

## 3. Supabase Vault (DB 안의 비밀 저장소)
`ht_project_url`, `ht_push_scheduler_token`: Cron 작업이 `send-reminders`를 부를 때 읽습니다.

## 4. 개발자 컴퓨터 (`.env`, Git에 올라가지 않음)
`.env.example`을 복사해 만듭니다: `AI_API_KEY`, `AI_BASE_URL`, `AI_AUTH_HEADER`, `AI_MODEL`, `PORT`.
`.gitignore`가 `.env`와 `.env.*`를 막고 `.env.example`만 허용합니다.

## 5. 프로토타입 (Apps Script의 Script Properties)
`OWNER_EMAIL`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `SUPPORT_EMAIL`, `SPREADSHEET_ID`, `ACTIVE_BUFFER`. 저장소에는 없습니다.

## 누가 무엇을 바꿀 수 있나
- 12/3: GitHub 조직은 네 명 모두 owner
- 12/4: Supabase는 초대 때 Developer 역할이었고, 푸시 작업을 위해 Beomsoon이 Owner로 바뀜. 나머지 팀원의 Supabase 역할은 `TO VERIFY`
- Google 로그인을 켜려면 Supabase의 Auth 설정을 바꿀 수 있는 역할이 필요합니다

## 문서를 쓸 때의 규칙 (팀 가이드)
- API 키, 토큰, 비밀번호, OAuth 비밀, `SPREADSHEET_ID`, 개인 ID, 개인정보를 어떤 파일에도 쓰지 않음
- 실수로 올렸으면: 즉시 팀에 알리고 → **키를 교체**하고(옛 커밋에 남아 있으므로) → 파일에서 지움

## Google 로그인이 추가할 것
- Google Cloud의 OAuth 클라이언트 ID와 비밀: **Supabase 대시보드에만** 입력. 저장소와 문서에는 넣지 않음
- 저장소에 들어갈 것은 없음 (리디렉션 주소는 비밀이 아님)
