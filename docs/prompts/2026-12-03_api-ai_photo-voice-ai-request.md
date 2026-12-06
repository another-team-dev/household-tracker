---
title: 도우미를 실제 AI에 연결해 달라는 요청
date: 2026-12-03
author: Jihan Im
area: api-ai
type: prompt
status: final
summary_en: The original request to connect the assistant to a real multimodal AI for photo and voice input, keeping the key on the user's PC.
related: [docs/decisions/2026-12-03_api-ai_key-on-server-side.md, docs/implementation/2026-12-03_api-ai_photo-voice-assistant.md]
---

# 요청: 사진·음성 → AI → 물품 자동 저장

## 요청 원문 (요약 인용)
> .env 파일에 API key (github에 올라가지 않도록) … Web Speech API … 채팅 말풍선으로 대답 …
> 내가 지금까지 보냈던 내용과 이것을 종합하여 전체 프로세스를 요약하고, 내가 해야할 일을 알려줘
> 진행하면서 github의 처음 타입의 UI는 모두 유지하고, AI의 api 적용에만 신경써줘
> postech ai를 쓸거야

## 목표
- 사진 → 멀티모달 AI → 물품 형식 JSON → 자동 저장
- 음성 → Web Speech API → 글 → 같은 흐름. 답은 채팅 말풍선으로만
- AI는 POSTECH GenAI (OpenAI 호환 API)

## 제약
- API 키는 사용자 PC의 `.env` 에만. 브라우저 코드, GitHub, 채팅, 스크린샷에 노출 금지
- 기존 화면(UI)은 유지하고 AI 연결만 바꾼다
- 처음에는 GitHub에 아무것도 올리지 않다가, 지시가 있을 때 올린다 (이후 브랜치 업로드 지시로 해제)
