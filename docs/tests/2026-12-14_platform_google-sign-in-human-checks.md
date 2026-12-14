---
title: 사람이 확인할 것: Google 로그인
date: 2026-12-14
author: Namheon Kim
area: platform
type: test
status: final
summary_en: Checks a human must do for Google sign-in, because the automated tests only cover the mock back end.
related: [docs/implementation/2026-12-14_platform_google-sign-in.md, docs/guides/2026-12-14_platform_google-sign-in-dashboard-setup.md]
---

# 사람이 확인할 것: Google 로그인

자동 검사는 mock back end만 지난다. 아래는 dashboard 설정(`docs/guides/2026-12-14_platform_google-sign-in-dashboard-setup.md`)을 마친 뒤 사람이 해야 한다. 아직 아무도 하지 않았다.

## 새 사용자
- [ ] 시작 화면 → Google로 계속하기 → 계정 선택 → 앱으로 돌아와 처음 사용 안내가 보인다.
- [ ] 주소에 `?code=`가 남지 않는다. 새로고침해도 로그인 상태다.
- [ ] 물품을 하나 추가하고 로그아웃 → 다시 Google로 계속하기 → 같은 물품이 보인다.
- [ ] 다른 기기(또는 다른 브라우저)에서 같은 계정으로 로그인 → 같은 물품이 보인다.

## 게스트 → 연결
- [ ] 게스트로 물품 추가 → 설정 → 계정 → 이 집을 Google 계정에 보관 → 돌아온 뒤 물품, 알림 설정, 집 ID가 그대로다.
- [ ] 설정 상단이 "로그인됨"으로 바뀌고 Google 계정 행이 보인다.
- [ ] 이미 집이 있는 Google 계정으로 연결 시도 → "이 Google 계정에는 이미 집이 있어요" 안내, 게스트 집은 그대로다. `TO VERIFY`: 오류 코드 이름.
- [ ] Google 창에서 취소 → 앱은 아무 오류 없이 원래 화면이다.

## 환경
- [ ] iPhone Safari, Android Chrome.
- [ ] 홈 화면에 설치한 앱(PWA)에서 Google로 갔다가 앱으로 돌아오는지. iOS는 다른 창에서 열릴 수 있다. `TO VERIFY`.
- [ ] 세 언어에서 새 문구가 잘리지 않는지(320px).
- [ ] Google consent screen이 "testing" 상태일 때 test user가 아닌 계정은 막힌다는 점을 팀이 알고 있는지.
- [ ] 로컬 미리보기 주소에서도 동작하는지(redirect URL 등록 필요).
