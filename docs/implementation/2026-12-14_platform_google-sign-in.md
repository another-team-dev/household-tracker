---
title: 구현: Google 로그인과 게스트 계정 연결
date: 2026-12-14
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: How Google sign-in and guest-to-Google linking were added to api.js, app.js, the three language files, the service worker and the tests.
related: [docs/prompts/2026-12-14_platform_google-sign-in.md, docs/decisions/2026-12-14_platform_google-sign-in-pkce-and-linking.md, docs/tests/2026-12-14_platform_google-sign-in-human-checks.md, docs/guides/2026-12-14_platform_google-sign-in-dashboard-setup.md, docs/plans/2026-12-12_platform_google-sign-in.md]
---

# 구현: Google 로그인과 게스트 계정 연결

브랜치 `feat/google-sign-in`. DB, RLS, Edge Function 변경은 없다.

## 바뀐 파일
| 파일 | 내용 |
|---|---|
| `app/js/api.js` | Supabase client를 PKCE로 생성. `signInWithGoogle()`, `linkGoogle()`을 Supabase 구현과 mock 구현 양쪽에 추가 |
| `app/js/app.js` | 시작 화면 버튼 활성화(`data-act="google"`), action `google`·`linkGoogle`, `takeGoogleReturn()`, `googleProblem()`, 설정의 "계정" 그룹, `friendly()`에 provider 꺼짐 안내 |
| `app/js/i18n.js`, `app/js/i18n-ru.js` | `googleSoon` 삭제, `googleNote` 등 새 문자열 14개를 세 언어로 |
| `app/sw.js` | cache `v41` → `v42` |
| `app/js/version.js`, `app/version.json` | `1.1.5` → `1.2.0`, 세 언어 release note |
| `tests/e2e.py` | 시작 화면 검사 수정, Google 검사 6개 추가, 설정 그룹 목록에 Account 추가 |
| `tests/pilot_e2e.py` | 설정 그룹 수 5 → 6 |

## 동작
1. **Google로 계속하기**: `api.signInWithGoogle()`이 브라우저를 Google로 보낸다. 돌아오면 Supabase client가 `?code=`를 session으로 바꾸고, 앱 시작 코드가 `api.user()`로 읽는다. 집이 없는 첫 로그인이면 기존 `enter()`가 집을 만들고 처음 사용 안내를 한 번 보여 준다. 다음부터는 같은 user id이므로 같은 집이 열린다.
2. **게스트 → Google 연결**: 설정 → 계정 → "이 집을 Google 계정에 보관". 확인 창 뒤 `api.linkGoogle()`. 돌아오면 같은 user가 `is_anonymous: false`가 되고 toast가 나온다.
3. **설정 화면**: 게스트에게는 연결 행, Google 사용자에게는 "Google 계정"과 Supabase가 돌려준 e-mail을 본인 화면에만 표시한다.
4. **실패**: 사용자가 Google 창을 닫으면(`access_denied`) 아무 말도 하지 않는다. 이미 집이 있는 계정이면 전용 안내, 그 밖에는 "바뀐 것은 없어요. 다시 시도해 주세요." dashboard에서 provider가 꺼져 있으면 "Google 로그인을 아직 쓸 수 없어요."

## mock (`?mock`)
redirect가 없으므로 두 method가 바로 끝나고 `true`를 돌려준다. 실제 구현은 페이지를 떠나므로 `false`다. action은 이 값으로 두 경우를 구분한다.

## 하지 않은 것
- 두 집 합치기, Google 연결 해제, 다른 로그인 provider.
- `supabase/functions/assistant/app_guide.js`에 새 버튼 이름을 넣지 않았다. 도우미는 아직 "Google 계정에 보관"을 설명하지 못한다(후속 작업).
- `docs/design/screens/`, `docs/api/client/`의 생성 문서는 손대지 않았다. merge 뒤 `python3 scripts/gen_code_docs.py .`로 다시 만든다.

## 실행한 검사
`docs/sessions/2026-12-14_platform_google-sign-in.md`에 적었다. 실제 Google 화면을 거치는 흐름은 자동 검사에 없다.
