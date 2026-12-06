---
title: 사용성 테스트를 위해 공개 앱에서 AI 도우미 켜기
date: 2026-12-06
author: Jihan Im
area: api-ai
type: decision
status: final
summary_en: The real assistant was turned on in the public app (LIVE_ASSISTANT = true) for next week's usability tests, with the test-mode warning shown.
related: [app/js/config.js, docs/decisions/2026-12-05_api-ai_test-mode-warning-only.md, docs/decisions/2026-12-05_api-ai_skip-phone-photo-check.md, docs/assistant-setup.md]
---

# 공개 앱에서 AI 도우미 켜기

## 배경
- 팀원 의견: 다음 주 사용성 테스트에서 AI가 동작해야 한다. 도우미는 앱의 핵심 기능이다.
- 2026-12-05 Supabase 확인 통과: 배포 함수 → POSTECH 호출(글·음성·사진), 실제 DB 저장·수정·되돌리기.
- 실제 휴대폰 사진 날짜 검사는 생략하기로 했다 (`2026-12-05_api-ai_skip-phone-photo-check.md`).
- "시험 중" 경고는 이미 들어가 있다 (`2026-12-05_api-ai_test-mode-warning-only.md`).

## 선택지
1. 계속 꺼 두고 사용성 테스트는 시연으로 진행
2. 공개 앱에서 켜고, 경고로 시험 중임을 알림

## 결정
2번 (2026-12-06 사용자: "켜자 ㄱㄱ"). `app/js/config.js` 의 `LIVE_ASSISTANT = true`, 서비스 워커 캐시 v19.

## 결과
- 공개 사이트(`another-team-dev.github.io`)는 Supabase 함수 `assistant` 를 사용. `?mock` 은 여전히 시연
- 도우미 화면 맨 위에 주황색 "시험 중" 경고가 나온다
- 하루 한도: 사용자당 12회, 전체 100회. 사용성 테스트 참가자가 많으면 부족할 수 있음 (확인 필요, 한도는 `reserve_assistant_request` 의 숫자)
- 사진·메시지·최근 물품 목록이 POSTECH GenAI로 전달됨을 도우미 화면에 안내
- 되돌리려면 `LIVE_ASSISTANT = false` 로 바꿔 병합하면 시연으로 돌아감
