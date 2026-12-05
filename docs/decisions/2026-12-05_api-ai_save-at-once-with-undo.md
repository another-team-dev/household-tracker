---
title: 저장 방식: 바로 저장 + 되돌리기
date: 2026-12-05
author: Jihan Im
area: api-ai
type: decision
status: final
summary_en: The assistant saves results immediately with Undo instead of main's confirm-before-save proposals.
related: [docs/sessions/2026-12-05_api-ai_merge-main-and-supabase-checks.md]
---

# 저장 방식: 바로 저장 + 되돌리기

## 배경
main의 도우미는 최대 5개 물품을 "제안"하고 사용자가 저장을 눌러야 저장했다. 우리 브랜치는 바로 저장하고 말풍선에 되돌리기를 붙였다.

## 선택지
1. 확인 후 저장 (main 방식): 안전하지만 사진·음성마다 한 번 더 눌러야 함
2. 바로 저장 + 되돌리기: 빠르고, 틀리면 한 번에 취소

## 결정
2번 (팀 결정 2번). main의 `saveAssistant`, `proposed`, "Save these items" 를 제거했다.

## 결과
- 되돌리기는 추가한 행 삭제 + 바꾼 필드 원래 값 복원
- `pilot_e2e.py` 의 글 입력 확인을 "바로 저장 + 되돌리기"로 변경
- 2026-12-05 실제 Supabase에서 추가·수정·되돌리기 확인
