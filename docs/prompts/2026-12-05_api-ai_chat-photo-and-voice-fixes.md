---
title: 채팅 사진 표시·문구 입력·음성 피드백·오인식 교정 요청
date: 2026-12-05
author: Jihan Im
area: api-ai
type: prompt
status: final
summary_en: Requests to show photos in the chat, let the user type a note before sending a photo, give voice feedback and correct misheard speech.
related: [docs/implementation/2026-12-03_api-ai_photo-voice-assistant.md, docs/bugs/2026-12-05_api-ai_voice-no-feedback.md]
---

# 요청: 사진·음성 입력 다듬기

## 요청 원문
> 일단 첫번째로, 사진을 업로드할때 이미지가 채팅창에 보였으면 좋겠어. 또한, 사진을 첨부했을때 바로 정해진 문구와 함께 전송이 되는것이 아니라, 내가 직접 문구를 타이핑 할수 있으면 좋겠어. 일단 이정도만 수정해봐

> add by voice에서 마이크는 켜지고 소리를 인식하는 것 같은데, 내가 말한 것에 대한 feedback이 아예 없어.

> 인식한 단어를 문맥에 맞게 재입력하도록 만들 수 있어? (해당 부분은 내가 유통기한이라 말했는데, 마이크가 홍기현이라고 인식했어)

## 목표
- 고른 사진은 바로 보내지 않고 미리보기로 붙이고, 사용자가 문구를 쓴 뒤 함께 보낸다
- 보낸 사진은 말풍선 안에 보인다
- 음성 인식 결과·실패를 화면에 알려 준다
- 잘못 들린 단어(홍기현 → 유통기한)를 AI가 문맥으로 고치고, 고친 문장과 "들린 그대로"를 함께 보여 준다

## 제약
- 화면 구조는 유지, 키는 서버 쪽에만
