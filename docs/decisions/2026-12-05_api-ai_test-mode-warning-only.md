---
title: 사용성 테스트 대비: 경고만 넣고 AI는 꺼 둠
date: 2026-12-05
author: Jihan Im
area: api-ai
type: decision
status: final
summary_en: A test-mode warning was added to the assistant screen, but the assistant stays off in public until the team agrees.
related: [docs/sessions/2026-12-05_api-ai_merge-main-and-supabase-checks.md]
---

# 사용성 테스트 대비: 경고만 넣고 AI는 꺼 둠

## 배경
팀원 의견: 다음 주 사용성 테스트에서 AI가 동작했으면 좋겠다. "시험 중이라 실수할 수 있다"는 경고를 넣으면 되고, 도우미가 앱의 핵심이니 공개에서 완전히 빼는 건 좋지 않다.

## 선택지
1. 경고를 넣고 바로 `LIVE_ASSISTANT = true`
2. 경고만 넣고 켜는 것은 팀 합의 후

## 결정
2번 (사용자 지시: "ai를 켜지는 말고, 경고만 넣어줘").

## 결과
- AI가 켜진 화면 맨 위에 주황색 경고 (한/영/러)
- 켜면 경고가 자동으로 공개 앱에 나타남
- 확인 필요: 사용성 테스트 참가자가 많으면 하루 전체 100회 한도에 걸릴 수 있음
