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

## 2026-12-14 추가: 설정한 내용
같은 날 Namheon이 Claude와 함께 브라우저에서 설정했다. 비밀값은 Namheon이 직접 입력했고 여기에 적지 않는다.

| 곳 | 설정 | 상태 |
|---|---|---|
| Supabase Auth | Allow manual linking | 켬 |
| Supabase Auth | Allow anonymous sign-ins | 그대로 켜져 있음 |
| Supabase Auth | Site URL | `http://localhost:3000` → 공개 앱 주소 |
| Supabase Auth | Redirect URLs | 공개 앱 주소(`/household-tracker/**`), 로컬 미리보기 두 개(`127.0.0.1:8000`, `localhost:8000`) |
| Supabase Auth | Google provider | 켬 (client ID, client secret 입력됨) |
| Google Cloud | 프로젝트 "Household Tracker" | 새로 만듦 (팀원 개인 계정 소유) |
| Google Cloud | OAuth 동의 화면 | 앱 이름 "Household Tracker", 외부, 게시 상태 "테스트 중" |
| Google Cloud | OAuth client | 웹 애플리케이션, redirect URI는 Supabase callback |
| Google Cloud | 테스트 사용자 | 1명 |

### 확인한 것
Supabase의 authorize 주소를 Google provider로 열면 Google 계정 선택 화면까지 간다. `redirect_uri_mismatch` 오류는 없었다.

### 아직 확인하지 않은 것
- 계정을 고른 뒤 앱으로 돌아와 로그인이 끝나는 것. `docs/tests/2026-12-14_platform_google-sign-in-human-checks.md`의 목록 전부.
- 테스트 사용자가 1명이라 다른 사람은 로그인할 수 없다. 팀원과 평가자 계정을 추가하거나 앱을 게시해야 한다.
- client secret이 작업 중 한 번 노출됐다. 새 secret으로 바꾸는 일이 남아 있다. `TO VERIFY`
