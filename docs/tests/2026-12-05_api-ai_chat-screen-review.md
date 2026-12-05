---
title: main에서 할 채팅 화면 검토 체크리스트
date: 2026-12-05
author: Jihan Im
area: api-ai
type: test
status: final
summary_en: Checklist for reviewing the photo preview, photos in chat bubbles, the Heard-as line and the test-mode warning on main.
related: [docs/implementation/2026-12-05_api-ai_chat-screen-on-redesign.md, docs/implementation/2026-12-05_api-ai_test-mode-warning.md]
---

# 채팅 화면 검토 (팀 결정 4번)

병합 후 main에서 `http://127.0.0.1:8000/?mock&ai=local` (또는 `?mock&assistant` 로 AI 없이) 확인. 320/390/768px, 한/영/러.

## 사진 첨부 미리보기
- [ ] 📷 로 사진을 고르면 바로 보내지지 않고 입력줄 위에 썸네일 + "사진 첨부됨" + × 가 보임
- [ ] × 로 빼면 미리보기가 사라지고 아무것도 보내지지 않음
- [ ] 미리보기가 있어도 입력칸·보내기 버튼이 하단 탭과 겹치지 않음

## 말풍선 안 사진
- [ ] 보낸 사진이 내 말풍선 안에 썸네일(main의 `.chat-photo` 크기)로 보임
- [ ] 문구 없이 보내면 "이 사진 속 물품을 기록해 줘." 로 표시

## "들린 그대로" 줄
- [ ] 음성으로 보낸 말풍선에 🎤 음성 표시
- [ ] AI가 문장을 고친 경우 고친 문장 + 아래 작은 글씨 "들린 그대로: …"
- [ ] 고칠 것이 없으면 그 줄이 나오지 않음

## 시험 중 경고
- [ ] AI가 켜진 화면 맨 위에 주황색 경고, 시연 화면에는 없음

자동 확인: 위 동작은 `tests/e2e.py` 에서 확인됨. 디자인 적합성(크기, 색, 문구)은 사람이 판단.
