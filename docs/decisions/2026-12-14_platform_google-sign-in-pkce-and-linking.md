---
title: 결정: Google 로그인은 PKCE 흐름과 identity linking으로
date: 2026-12-14
author: Namheon Kim
area: platform
type: decision
status: final
summary_en: Google sign-in uses the PKCE flow and links a guest to Google with linkIdentity so the user id and data stay the same.
related: [docs/plans/2026-12-12_platform_google-sign-in.md, docs/implementation/2026-12-14_platform_google-sign-in.md, docs/architecture/data-access-layer.md]
---

# 결정: Google 로그인은 PKCE 흐름과 identity linking으로

## 배경
앱은 `#/home` 같은 hash router를 쓰고, 지금까지 로그인은 Supabase의 anonymous(게스트) 로그인 하나뿐이었다. 데이터는 `household_members`를 통해 user id에 묶여 있다.

## 결정 1: PKCE 흐름
- 선택지 A, implicit 흐름: Google에서 돌아올 때 token이 주소의 `#` 뒤에 붙는다. 앱의 `#/route`와 같은 자리를 쓴다.
- 선택지 B, PKCE 흐름: `?code=`가 query에 붙고 hash는 그대로 남는다.
- **B를 골랐다.** `createClient(..., { auth: { flowType: 'pkce', detectSessionInUrl: true } })`.
- 결과: 돌아온 뒤 `takeGoogleReturn()`이 `code`와 오류 parameter를 주소에서 지운다(`history.replaceState`). 새로고침해도 같은 code를 다시 쓰지 않는다.

## 결정 2: 게스트는 새 계정이 아니라 연결(link)
- 선택지 A, Google로 새로 로그인하고 게스트 데이터를 복사: 복사용 서버 코드가 필요하고, 집 ID와 알림 구독이 바뀐다.
- 선택지 B, `auth.linkIdentity({ provider: 'google' })`: 같은 user id에 Google identity를 붙인다.
- **B를 골랐다.** user id가 그대로라서 집, 물품, 설정, RLS, migration을 하나도 바꾸지 않아도 된다.
- 결과: Supabase Auth 설정에서 "manual linking"을 켜야 한다(Supabase 문서 확인). 이미 다른 집이 있는 Google 계정으로 연결하려 하면 Supabase가 거절하고, 앱은 "이 Google 계정에는 이미 집이 있어요"라고 안내한다. 두 집을 합치는 기능은 만들지 않았다.

## 결정 3: 게스트 로그인 유지
계정 없이 바로 써 보는 흐름은 usability test에서 쓰던 그대로 둔다. 시작 화면의 버튼은 여전히 두 개다.

## 결정 4: 요청을 탭 안에만 기억
Google로 떠나기 전에 `sessionStorage`의 `ht-google`에 `signin` 또는 `link`를 적는다. 돌아왔을 때 어떤 안내(처음 사용 안내, 연결 완료 toast, 오류 문구)를 보일지 정하는 데만 쓰고 바로 지운다.

## TO VERIFY
- 거절될 때의 오류 코드 이름(`identity_already_exists`)은 문서 기준이다. 실제 project에서 한 번 확인해야 한다. 코드가 달라도 일반 실패 안내는 나온다.
