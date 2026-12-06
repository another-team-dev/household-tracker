---
title: 음성 입력: 마이크는 켜지는데 아무 반응 없음
date: 2026-12-05
author: Jihan Im
area: api-ai
type: bug
status: final
summary_en: Voice input gave no feedback because no-speech and empty results were ignored silently and the recognition language followed the English screen.
related: [docs/sessions/2026-12-05_api-ai_merge-main-and-supabase-checks.md]
---

# 음성 입력: 마이크는 켜지는데 아무 반응 없음

## 증상
"음성으로 추가"를 누르면 마이크는 켜지지만 말해도 아무 반응이 없었다. 콘솔에 `[voice] error: no-speech`, `heard: ""` 가 반복.

## 근본 원인
- 확인됨: `no-speech` 와 빈 결과를 조용히 무시해서 실패해도 안내가 없었다.
- 추정: 화면이 영어면 인식 언어가 en-US 라 한국어를 못 알아들었다.
- 사용자 PC: 마이크 설정 문제로 소리가 안 들어감 (사용자가 설정 후 해결)

## 해결
- 화면 또는 브라우저가 한국어면 ko-KR, 러시아어 화면은 ru-RU
- 듣기 시작 안내, 오류별 안내(권한 거부, 마이크 없음, 인터넷, 무음), 중간 결과도 멈출 때 전송

## 검증
E2E 가짜 인식기로 무음·중간 결과·미지원 브라우저 확인. 사용자 PC에서 "응 이제 된다" 확인.
