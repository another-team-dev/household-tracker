---
title: 가이드: Google 로그인 dashboard 설정
date: 2026-12-14
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: Steps a human does in Google Cloud and the Supabase dashboard so that Google sign-in works; no secret values are written here.
related: [docs/implementation/2026-12-14_platform_google-sign-in.md, docs/tests/2026-12-14_platform_google-sign-in-human-checks.md, docs/plans/2026-11-29_platform_setup-google-sign-in.md]
---

# 가이드: Google 로그인 dashboard 설정

코드만으로는 동작하지 않는다. 아래는 사람이 직접 한다. 비밀값은 이 저장소 어디에도 쓰지 않는다(이름만: Google OAuth client ID, client secret).

## 1. Google Cloud
1. OAuth consent screen을 만든다. 상태가 "testing"이면 test user로 등록한 계정만 로그인된다. 팀원과 시연용 계정을 등록한다.
2. Credentials → OAuth client ID → 종류 "Web application".
3. Authorized redirect URI에 Supabase dashboard의 Auth → Providers → Google에 표시되는 callback URL을 그대로 넣는다.

## 2. Supabase dashboard (Auth)
1. Providers → Google을 켜고 client ID와 client secret을 넣는다.
2. "manual linking"을 켠다. 꺼져 있으면 게스트 → Google 연결이 거절되고 앱은 "Google 로그인을 아직 쓸 수 없어요"를 보인다.
3. URL configuration의 redirect URLs에 공개 앱 주소(`https://another-team-dev.github.io/household-tracker/app/`)와 로컬 미리보기 주소를 넣는다.
4. Anonymous sign-ins는 계속 켜 둔다.

## 3. 순서
설정 → `docs/tests/2026-12-14_platform_google-sign-in-human-checks.md` 확인 → 그 다음에 pull request를 merge한다. 설정 전에 merge하면 버튼은 눌리지만 안내 문구만 나온다.

## 알아 둘 점
- 2026-11-29 사전 조사에 따르면 brand verification 전에는 Google 화면에 앱 이름 대신 Supabase 주소가 보인다. 검증에 2~3 business days가 걸린다고 적혀 있다. `TO VERIFY`: 현재 상태.
- privacy policy 페이지가 없다는 점도 같은 조사에 적혀 있다.
