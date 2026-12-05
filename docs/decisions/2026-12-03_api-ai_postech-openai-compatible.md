---
title: AI 서비스로 POSTECH GenAI의 OpenAI 호환 API를 쓴다
date: 2026-12-03
author: Jihan Im
area: api-ai
type: decision
status: final
summary_en: Use POSTECH GenAI's OpenAI-compatible endpoint with the x-api-key header and gemini-3.8-flash, all configurable in .env.
related: [docs/api/assistant.md, .env.example]
---

# AI 서비스로 POSTECH GenAI의 OpenAI 호환 API를 쓴다

## 배경
사진 속 물품과 날짜를 읽으려면 이미지 입력을 받는 멀티모달 모델이 필요하다. 팀은 POSTECH GenAI 키를 쓸 수 있다.

## 확인한 사실 (사용자 PC에서 직접 호출해 확인)
- POSTECH 포털의 "에이전트 API"에 **OpenAI Compatible API** 가 있다. 주소 `https://genai.postech.ac.kr/agent/openai_compatible/a1/v1/chat/completions`, 헤더 `X-Api-Key`.
- 일반 모델 이름(`gpt-4o`, `gpt-4.1` 등 13개)은 모두 `DeploymentNotFound`. POSTECH 안내 README(posicube-services/postech)의 **전용 모델 이름**을 써야 한다.
- `gemini-3.8-flash`, `claude-haiku-5-5`, `claude-sonnet-5-5`, `gpt-5.6-terra` 모두 텍스트 응답 성공. 학교 밖 네트워크에서도 응답이 왔다.
- 사진(`image_url` 의 base64 data URL) 입력: `gemini-3.8-flash`, `claude-haiku-5-5` 모두 성공. 시험 프롬프트에서는 날짜를 놓쳤는데, 연도 없는 날짜와 한국 포장 표기 규칙을 알려 주지 않았기 때문(프롬프트에 반영함).

## 선택지
1. "POSTECH AI" 에이전트(`/agent/api/a3/claude`): POSTECH 자체 형식으로 보이며 명세가 없다.
2. **OpenAI Compatible API**: 표준 형식이라 다른 서비스(OpenAI, Gemini 호환 API 등)로 바꿀 때 코드 수정이 거의 없다. ✅

## 결정
- 2번. 기본 모델은 `gemini-3.8-flash` (사진 입력 지원, 빠름, 이전 Apps Script 프로토타입과 같은 계열). 예비는 `claude-haiku-5-5`.
- 주소·헤더·모델은 모두 `.env` 값(`AI_BASE_URL`, `AI_AUTH_HEADER`, `AI_MODEL`)이라 코드 수정 없이 바꿀 수 있다.
- `temperature` 는 보내지 않는다: README에 따르면 Claude 계열은 1 미만이면 400 오류.
- JSON 모드 옵션에 기대지 않는다: 지원하지 않는 옵션은 오류 없이 무시된다고 README에 적혀 있다. 프롬프트로 JSON을 요청하고 서버가 검증한다.

## 남은 확인 (TO VERIFY)
- 실제 휴대폰 사진(고해상도)에서 날짜 인식 정확도. 개선된 프롬프트로는 아직 실제 POSTECH 호출 시험 전.
- POSTECH API의 사용량 제한·학교 외부 배포 서버(Supabase)에서의 호출 허용 여부.
