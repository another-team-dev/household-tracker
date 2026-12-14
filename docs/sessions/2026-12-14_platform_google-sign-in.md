---
title: 세션: Google 로그인 구현
date: 2026-12-14
author: Namheon Kim
area: platform
type: session
status: final
summary_en: Session record of implementing Google sign-in with Claude: what was done, which checks ran, and what is left for humans.
related: [docs/prompts/2026-12-14_platform_google-sign-in.md, docs/decisions/2026-12-14_platform_google-sign-in-pkce-and-linking.md, docs/implementation/2026-12-14_platform_google-sign-in.md, docs/tests/2026-12-14_platform_google-sign-in-human-checks.md, docs/guides/2026-12-14_platform_google-sign-in-dashboard-setup.md, docs/bugs/2026-12-14_platform_settings-group-count-tests.md]
---

# 세션: Google 로그인 구현

Claude와 한 작업. 브랜치 `feat/google-sign-in`, 기준은 PR #50까지 들어간 `origin/main`.

## 한 일
1. Supabase 문서에서 확인: anonymous 사용자를 영구 계정으로 바꾸려면 `linkIdentity`와 manual linking 설정이 필요하고, PKCE를 지원한다.
2. `api.js`, `app.js`, i18n 두 파일, `sw.js`, version 두 파일 수정. 내용은 implementation 문서.
3. 검사 두 개가 설정 그룹 수 때문에 실패 → 수정(bug 문서).
4. 문서 작성: prompt, decision, implementation, test, guide, bug, session, daily log. plan 문서와 architecture 두 문서 갱신.

## 실행한 검사 (모두 mock back end, Chrome)
- `python3 tests/e2e.py`: PASS 197, FAIL 0, console error 0
- `python3 tests/pilot_e2e.py`: PASS 11
- `node --test tests/assistant_logic.test.mjs`: 29 pass
- `node tests/push.mjs`: PASS
- `node --test tests/log.test.mjs tests/textlogic.test.mjs`: 12 pass

## 실행하지 않은 것
- 실제 Google 화면, 실제 Supabase project, 실제 기기, 설치된 PWA. Google 로그인은 dashboard 설정 전이라 실제로는 한 번도 끝까지 가 보지 않았다.

## 남은 일 (사람)
- dashboard 설정, 사람 확인 목록, pull request 열기와 merge.
- merge 뒤 생성 문서 다시 만들기, `app_guide.js`에 새 버튼 이름 넣기.
