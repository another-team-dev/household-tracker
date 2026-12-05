---
title: 사진 첨부 시 입력줄 배치가 깨짐
date: 2026-12-05
author: Jihan Im
area: api-ai
type: bug
status: final
summary_en: Adding flex-wrap for the photo preview broke the composer row until the text box got a flexible width.
related: [docs/sessions/2026-12-05_api-ai_merge-main-and-supabase-checks.md]
---

# 사진 첨부 시 입력줄 배치가 깨짐

## 증상
입력줄에 사진 미리보기를 넣으려고 `flex-wrap` 을 켜자 입력칸이 다음 줄로 밀려 버튼과 따로 놓였다.

## 근본 원인 (확인됨)
입력칸이 `width: 100%` 라서 줄바꿈이 허용되자 한 줄을 다 차지했다.

## 해결
병합 후 새 디자인에서는 사진이 있을 때만 줄바꿈: `.composer:has(.pending-photo) { flex-wrap: wrap }`, 입력칸 `flex: 1 1 0; width: auto; min-width: 0`, 미리보기는 `flex-basis: 100%`.

## 검증
390px 스크린샷에서 미리보기 한 줄 + 카메라·마이크·입력·보내기 한 줄 확인. `pilot_e2e.py` 의 320~1280px 레이아웃 검사 통과.
