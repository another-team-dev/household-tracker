---
title: 프롬프트: Google 로그인 구현
date: 2026-12-14
author: Namheon Kim
area: platform
type: prompt
status: final
summary_en: The request that started the Google sign-in work, quoted exactly, with goal and constraints.
related: [docs/plans/2026-12-12_platform_google-sign-in.md, docs/implementation/2026-12-14_platform_google-sign-in.md]
---

# 프롬프트: Google 로그인 구현

## 요청 (그대로 인용)
> 좋아. 이제 구글 계정 로그인 및 개인 계정을 만들어 두면 그 구글계정에 대해서 계정 데이터를 보존해서 다음번에 들어왔을 때도 그 구글 계정으로 로그인하면 데이터가 남아있는 것을 만들고 싶어. 진행

## 목표
- 시작 화면의 "Google로 계속하기" 버튼이 실제로 동작한다.
- 같은 Google 계정으로 다시 로그인하면(다른 기기 포함) 같은 집과 물품이 보인다.
- 이미 게스트로 쓰던 사람은 물품을 잃지 않고 Google 계정에 연결할 수 있다.

## 제약
- 발표일(2026-12-14)이므로 `main`과 공개 앱은 건드리지 않고 `feat/google-sign-in` 브랜치에서만 작업한다.
- OAuth client secret 등 비밀값은 저장소와 문서에 쓰지 않는다. Google Cloud와 Supabase dashboard 설정은 사람이 직접 한다.
- 게스트 로그인은 그대로 둔다. 문자열은 영어, 한국어, 러시아어 세 언어로 넣는다.
- 적용된 migration은 고치지 않는다. 이번 작업에는 DB 변경이 없다.
