---
title: 세션 기록 – 도우미에 실제 AI(POSTECH) 연결
date: 2026-12-03
author: Jihan Im
area: api-ai
type: session
status: draft
summary_en: Session log for connecting the assistant to POSTECH GenAI with photo, voice and text input, kept local until the user asks to share.
related: [docs/decisions/2026-12-03_api-ai_postech-openai-compatible.md, docs/decisions/2026-12-03_api-ai_key-on-server-side.md, docs/implementation/2026-12-03_api-ai_photo-voice-assistant.md]
---

# 세션 기록 – 도우미에 실제 AI 연결

## 목표
데모뿐이던 도우미를 실제 AI로 연결한다. 사진 → AI → 물품 JSON → 자동 저장, 음성은 Web Speech API로 글로 바꿔 같은 흐름.

## 요청 흐름 (요약)
1. 현재 진행 상황·앱 상태 확인 → E2E 70개 통과, 도우미는 데모 상태임을 확인.
2. 사용자 제안: ".env 에 키 → 멀티모달 API → JSON → 자동 저장 / 음성은 Web Speech API, 답은 말풍선".
3. "키를 노출 없이 내 로컬에서만" → 정적 앱에선 `.env` 도 노출되므로 로컬 서버 함수(Deno)로 결정.
4. AI 서비스: POSTECH GenAI. 포털 캡처와 POSTECH README로 주소·헤더·모델 이름 확인. 사용자 PC에서 PowerShell로 텍스트·사진 호출 성공.
5. "기존 UI는 모두 유지, AI 적용에만 집중", "GitHub에는 아무것도 공유하지 않기" 지시 반영.

## 결과물
- `supabase/functions/assistant/` (logic.js, index.ts), `.env.example`
- `app/js/` 도우미 연결 (화면 구조 유지), 테스트 `tests/assistant_logic.test.mjs`, `tests/e2e.py` 도우미 부분 교체
- 문서: 가이드, API, 결정 2건, 구현, 테스트 체크리스트, 이 세션 기록

## 문제와 해결
| 문제 | 해결 |
|---|---|
| PowerShell에서 git 미인식 | 설치 후 창을 새로 열어야 PATH 반영 |
| 모델 이름 13개 모두 DeploymentNotFound | POSTECH README의 전용 모델 이름 사용 |
| PowerShell 응답 한글 깨짐 | Windows PowerShell 5.1 표시 문제. 바이트를 UTF-8로 디코딩해서 해결. 앱과는 무관 |
| 시험 프롬프트에서 우유 날짜를 못 읽음 | 연도 없는 날짜 규칙, 한국 포장 표기, 위/아래 날짜 관례를 프롬프트에 추가 |
| 기존 `.gitignore` 를 실수로 덮어씀 | 즉시 원래 내용으로 복구하고 두 줄만 추가 |

## 2026-12-05: main 병합
- 팀 결정에 따라 `origin/main`(디자인 개편, 웹 푸시, 러시아어, 장보기 수량)을 `feat/ai-api` 에 병합. 충돌 7개 파일 해결.
- 서버 함수 = main의 안전장치 + POSTECH + 사진. 공개 앱은 `LIVE_ASSISTANT = false` 로 시연만. 개발자 확인용 `?ai=local`, `?ai=supabase`.
- 테스트 전부 통과 (단위 17, e2e 102, pilot 전부, push).
- 다음: 브랜치를 main에 병합한 뒤, 도우미 담당 개발자가 확인 3가지 수행 → 통과하면 `LIVE_ASSISTANT = true` → 사용자가 main에서 화면 검토.

## 미해결 / 다음 할 일
- 사용자 PC에서 실제 POSTECH 키로 체크리스트 수행 (`docs/tests/2026-12-03_api-ai_assistant-checklist.md`)
- 사용자가 지시하면 GitHub 브랜치에 push → PR
- 휴대폰용: Supabase Edge Function 배포와 Secrets 등록
- ~~문서 작성자 이름 확인~~ → 2026-12-05 Jihan Im 으로 기록
