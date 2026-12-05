---
title: AI 도우미 확인 체크리스트
date: 2026-12-03
author: Jihan Im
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

## main 병합 후 공개 전 확인 3가지 (2026-12-05 팀 결정)
공개 앱의 AI는 아래 3가지가 통과할 때까지 꺼 둔다 (`LIVE_ASSISTANT = false`). 방법은 `docs/assistant-setup.md` 의 "Checks before turning it on".
- [ ] 실제 휴대폰 사진에서 날짜를 정확히 읽는지 (흐린 날짜는 추측하지 않고 되묻는지) — **2026-12-05 사용자 결정으로 생략**. 실제 사용 중 틀린 날짜가 보이면 사진·저장값·실제값을 모아 프롬프트를 고친다.
- [x] Supabase에 저장되는지 — 2026-12-05 `?ai=supabase` 로 확인: 글·음성·사진으로 `items` 행 추가, 되돌리기로 행 삭제, "우유 오늘 개봉했어" 는 새 행 없이 기존 행 `opened_on` 만 변경되고 되돌리기로 복원
- [x] Supabase 함수에서 POSTECH 호출이 되는지 — 2026-12-05 통과: 내 PC 서버를 끈 상태에서 글·음성·사진 모두 답변. "금요일까지" → 2026-12-11(금) 정확. `assistant_request_counts` 에 사용자·global 카운트 기록 확인

### 배포 기록 (2026-12-05)
- Edge Function Secrets: `AI_API_KEY`, `AI_BASE_URL`, `AI_AUTH_HEADER`, `AI_MODEL` (사용자가 대시보드에서 직접 입력)
- `npx supabase functions deploy assistant` (feat/ai-api 코드, `index.ts` + `logic.js`)
- 사용 한도 마이그레이션 `20261203072919` 은 DB에 없어서 SQL Editor로 이 파일만 실행. 테이블·함수 생성 확인
- 주의: 원격 DB의 마이그레이션 적용 기록에 `20261125000001`~`04`, `20261203072919` 이 빠져 있음 (실제 테이블은 있음). `supabase db push` 는 쓰지 말고, 팀과 상의 후 `supabase migration repair --status applied ... --remote` 로 기록만 맞출 것

## 병합 후 자동 확인 (2026-12-05)
- [x] 단위 테스트 17개 (`node --test tests/assistant_logic.test.mjs`)
- [x] `python3 tests/e2e.py` 102개, 콘솔 오류 0. main의 시연 확인 + `?ai=local` 실제 흐름 확인
- [x] `python3 tests/pilot_e2e.py` 전부 통과 (글 입력은 바로 저장 + 되돌리기로 변경)
- [x] `node tests/push.mjs` 통과, `deno check` 통과
- [x] Deno 서버 로컬 모드를 가짜 AI에 연결해 응답 확인. Supabase 모드는 로그인 없이 401, GET 405 확인 (실제 Supabase 접속은 이 세션에서 불가)

## 아직 확인 안 됨 (TO VERIFY)
- 실제 POSTECH 모델로 개선된 프롬프트의 날짜 인식 정확도
- 실제 휴대폰 사진의 날짜 인식 정확도 (생략하기로 함)
- iPhone Safari 음성 인식
