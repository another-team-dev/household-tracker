---
title: 음성은 브라우저 Web Speech API로, 사진은 멀티모달 AI로
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: decision
status: final
summary_en: The processing flows for photo and voice input that Beomsoon outlined on 30 Nov: multimodal AI for photos, the browser's Web Speech API for voice.
event_date: 2026-11-30
related: [docs/implementation/2026-12-03_api-ai_photo-voice-assistant.md, docs/decisions/2026-12-03_api-ai_key-on-server-side.md, docs/decisions/2026-12-11_api-ai_voice-pause-four-seconds.md]
---

# 음성은 브라우저 Web Speech API로, 사진은 멀티모달 AI로

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 배경
11/30 회의의 할 일에는 "AI API → mp3 인식 → 글 (또는 스마트폰 기기 기능)"으로 두 길이 열려 있었습니다. 회의 뒤 Beomsoon이 담당자 Jihan에게 생각한 흐름을 설명했습니다.

## 사진 처리 흐름 (Beomsoon 제안)
1. API 키는 `.env` 파일에 (GitHub에 올라가지 않게)
2. 코드에 실제 API 연결. 일반적인 멀티모달 API는 사진을 지원
3. 입력: 사진 + 프롬프트 ("사진에 보이는 내용을 우리 재고 데이터 구조에 맞는 JSON으로 꺼내 달라")
4. 받은 JSON으로 자동 저장

## 음성 처리 흐름 (Beomsoon 제안)
1. 브라우저 내장 **Web Speech API (SpeechRecognition)** 사용
2. 무료이고 구현이 간단
3. 저장된 mp3 파일은 인식 못 하고 마이크의 실시간 음성만 되지만, 우리에게는 충분
4. 우리 앱은 스마트폰 브라우저로 여는 웹 앱이라 문제없음
5. 음성 → 글이 되면 그 글을 AI API에 보내 **사진 흐름과 똑같이** 처리. 입력 종류(글/사진)에 따라 코드에서 분기

## 고려했지만 택하지 않은 것
- 오디오 입력을 받는 멀티모달 모델(mp3 직접 인식), 전용 음성 인식 서비스 → "이 정도까지는 필요 없을 듯"
- 시스템이 음성으로 대답하기 → "사용자는 음성으로 입력하고 시스템은 말풍선으로 답해도 충분"

## 실제 구현에서 확인되는 것
- `app/js/app.js`의 `toggleVoice()`가 `window.SpeechRecognition || window.webkitSpeechRecognition`을 씁니다.
- Jihan의 12/5 요약: "음성은 브라우저의 Web Speech API. 잘못 들린 말은 문맥으로 교정 (예: '홍기현' → '유통기한')."
- 키 위치는 제안의 `.env`에서 한 걸음 더 나아가 **서버 쪽에만** 두기로 했습니다 (`docs/decisions/2026-12-03_api-ai_key-on-server-side.md`).

## 이 선택의 결과로 생긴 문제
브라우저 음성 인식은 말이 잠깐 멈추면 끝난 것으로 봅니다. 2회차 사용성 테스트에서 "문장 중간에 끊긴다"가 나왔고, 12/11에 쉼을 4초까지 기다리도록 고쳤습니다.
