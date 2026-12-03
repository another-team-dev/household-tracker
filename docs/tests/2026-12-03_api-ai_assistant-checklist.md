---
title: AI 도우미 확인 체크리스트
date: 2026-12-03
author: 확인 필요
area: api-ai
type: test
status: draft
summary_en: What was tested automatically and what a person must still check with a real POSTECH key.
related: [docs/guides/2026-12-03_api-ai_local-assistant-setup.md, docs/implementation/2026-12-03_api-ai_photo-voice-assistant.md]
---

# AI 도우미 확인 체크리스트

## 자동으로 확인한 것 (클라우드 세션, 실제 키 없음)
- [x] 서버 로직 단위 테스트 12개 통과 (`node --test tests/assistant_logic.test.mjs`)
- [x] 앱 E2E 80개 통과, 콘솔 오류 0 (`python3 tests/e2e.py`). 도우미 부분은 테스트가 AI 서버 자리에서 응답
- [x] 실제 Deno 서버(`deno run ... --env-file=.env ...`)를 가짜 AI 서비스에 연결해 브라우저 → Deno → AI 전 구간 확인: `x-api-key` 헤더 사용, `temperature` 미전송, 사진이 `image_url` data URL로 도착, 응답이 말풍선과 저장으로 이어짐
- [x] `deno check` 타입 검사 통과, `.env` 는 git 무시 / `.env.example` 은 포함 확인

## 사람이 확인해야 하는 것 (키가 있는 PC에서)
- [ ] 도우미 서버 실행 시 `Assistant is running on http://localhost:8787` 표시
- [ ] 글: "우유 샀어, 금요일까지" → 우유가 추가되고 날짜가 이번 주 금요일
- [ ] 사진: 날짜가 찍힌 포장(우유·약·화장품) → 이름과 기한이 맞게 저장. 틀리면 `raw_dates` 와 함께 알려 주기
- [ ] 사진: 날짜가 흐린 사진 → 말풍선으로 되묻는지, 답하면 그 물품이 수정되는지
- [ ] 음성(PC Chrome, 마이크 허용): "어제 안약 개봉했어" → 기존 안약의 개봉일이 어제로 바뀌는지
- [ ] 되돌리기: 추가는 사라지고, 수정은 원래 값으로 돌아오는지
- [ ] `.env` 의 `AI_MODEL` 을 `claude-haiku-5-5` 로 바꾸고 서버 재시작 → 같은 시험이 되는지
- [ ] 도우미 서버를 끄고 보내기 → "도우미 서버가 꺼져 있어요" 안내
- [ ] `git status` 에 `.env` 가 나오지 않는지
- [ ] (선택) Android 휴대폰 + `chrome://inspect` 포트 포워딩으로 카메라 촬영·음성 시험

## 아직 확인 안 됨 (TO VERIFY)
- 실제 POSTECH 모델로 개선된 프롬프트의 날짜 인식 정확도
- `?mock` 없이 실제 Supabase DB에 저장되는 흐름 (이 세션은 Supabase 접속 불가)
- iPhone Safari 음성 인식
