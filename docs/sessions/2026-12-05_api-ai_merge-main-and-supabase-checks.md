---
title: 세션: main 병합, Supabase 배포와 확인
date: 2026-12-05
author: Jihan Im
area: api-ai
type: session
status: final
summary_en: Session log: merged main into feat/ai-api, deployed the assistant to Supabase, passed the save and POSTECH checks and added a test-mode warning.
related: [docs/prompts/2026-12-05_api-ai_merge-main-team-decisions.md, docs/plans/2026-12-05_api-ai_merge-main.md, docs/tests/2026-12-03_api-ai_assistant-checklist.md]
---

# 세션 기록: main 병합과 Supabase 확인

## 목표
팀 결정 4가지 반영: main 최신화, POSTECH, 바로 저장 + 되돌리기, 공개 앱 AI 꺼둔 채 확인 3가지.

## 프롬프트 (순서대로)
1. 팀 결정 4가지 (영어) → 병합 진행
2. "내가 해야할 일 (api키를 넣어야하지 않아?)" → `.env` 와 Supabase Secrets 안내
3. "너가 했던 과정을 설명해줘", "내가 해야할 일 및 검사법"
4. `fatal: not a git repository` → 새 폴더로 clone
5. Secrets 직접 입력 → 함수 배포 → `db push` 실패 → `migration list` → SQL Editor로 사용량 적용
6. `?ai=supabase` 확인 → 사진·수정·되돌리기 확인, 휴대폰 사진 검사 생략
7. PR 설명, 팀원용 영어 글, 사용성 테스트 의견 → "ai를 켜지는 말고, 경고만 넣어줘"
8. 가이드 6.5 마무리 요청 → 스타터 키트 미적용 확인, 빠진 문서 작성

## 결과물
- 커밋: `0ceeeed`(병합), `b091bac`(확인 기록), `cef8385`(시험 중 경고), 이 문서 묶음
- Supabase: Secrets, `assistant` 함수 배포, 사용량 테이블·함수
- 테스트: 단위 17, e2e 102, pilot·push 통과

## 문제와 해결
`docs/bugs/2026-12-05_api-ai_*` 6개 참고.

## 열린 질문
- 사용성 테스트에서 AI를 켤지 (팀 합의)
- 원격 마이그레이션 기록 맞추기 (`migration repair`)
- 하루 100회 전체 한도를 사용성 테스트용으로 올릴지
- 스타터 키트(CLAUDE.md, `count_docs.py`) 부트스트랩: 조직 `another-team-dev` 의 Owner가 할 일

## 다음 할 일
PR `feat/ai-api` → `main` (요청 시) → 병합 → 화면 검토 → 팀 합의 후 `LIVE_ASSISTANT = true`
