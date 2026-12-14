---
title: 계획: Google 로그인
date: 2026-12-12
author: Namheon Kim
area: platform
type: plan
status: final
summary_en: Plan for adding Google sign-in on top of the existing guest (anonymous) sign-in so that each account keeps its own data across devices.
related: [docs/architecture/client-storage.md, docs/data-model/household-members.md, docs/decisions/2026-11-30_team_final-sprint-roles-and-timeline.md]
---

# 계획: Google 로그인

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

담당: Namheon (11/30 분담 1번, 일정표 5번). 상태: **계획만. 코드는 아직 쓰지 않았습니다.** 실제 설정은 2026-12-13에 진행할 예정입니다.

## 사전 조사
11/29 준비 문서의 2번 항목이 이 작업의 사전 조사입니다: `docs/plans/2026-11-29_platform_setup-google-sign-in.md`. 동의 화면, 브랜드 인증(2 ~ 3 영업일, 그 전에는 Supabase 주소가 보임), 개인정보 처리방침, 캡차가 거기 정리돼 있습니다.

## 문제
- 지금은 게스트(익명) 로그인뿐입니다. 게스트는 **이 브라우저에서만** 같은 사용자입니다.
- 브라우저 자료를 지우거나 기기를 바꾸면 돌아올 수 없고, 집 ID로 들어와도 새 사용자라 owner가 아닙니다.
- 12/7 테스트: "Google 로그인이 아직 안 되는데 버튼이 비활성으로 보이지 않는다."
- 12/8 Namheon이 팀에 설명한 목표: "Google로 로그인하면 집 ID가 각 사용자의 Google 계정에 자동으로 연결된다."

## 사용자 이야기
- 새 사용자로서, Google 계정으로 시작해 다른 기기에서도 같은 집과 설정을 보고 싶다.
- 이미 게스트로 물품을 넣은 사용자로서, 자료를 잃지 않고 Google 계정으로 바꾸고 싶다.

## 현재 코드 (2026-12-12)
| 위치 | 상태 |
|---|---|
| `app.js` `vWelcome` | Google 버튼이 `disabled`, 아래에 "Google 로그인은 준비 중이에요" (`googleSoon`) |
| `api.js` | `user()`, `signInGuest()`, `signOut()`만 있음 |
| DB | 모든 권한이 `auth.uid()` 기준. **로그인 방식과 무관** |
| `enter()` | 집이 없으면 자동으로 만들고, 있으면 첫 번째 집을 엶 |

DB가 "누가 로그인했는지"만 보므로, **스키마 변경 없이** 로그인 방식만 더하면 됩니다.

## 범위
### 포함
1. 첫 화면의 "Google로 계속하기" 동작
2. 게스트 → Google 연결 (설정 화면에 "Google 계정 연결")
3. 로그인 뒤 돌아왔을 때 원래 보던 곳으로
4. mock 구현과 테스트

### 제외
- Google 외의 로그인
- 계정 삭제, 구성원 내보내기
- 두 계정의 자료 합치기

## 단계
1. **Google Cloud**: OAuth 동의 화면, 웹 클라이언트 ID 생성. 승인된 리디렉션 주소에 Supabase의 콜백 주소
2. **Supabase 대시보드 → Auth**: Google 제공자 켜기, 클라이언트 ID와 비밀 입력. 허용 리디렉션 주소에 공개 앱 주소와 로컬 주소 추가. 익명 사용자 연결을 위해 수동 신원 연결 허용
3. **`api.js`**: `signInWithGoogle()`(`signInWithOAuth`), `linkGoogle()`(`linkIdentity`) 추가. mock에는 가짜 구현
4. **`app.js`**: 버튼 활성화, `googleSoon` 문구 제거, 설정 화면에 연결 항목, 이미 연결된 계정이면 이메일 표시
5. **돌아온 뒤 처리**: 해시 주소(`#/home`)를 쓰는 앱이라 로그인 뒤 주소에 붙는 값과 충돌하지 않는지 확인
6. **문구**: 영어·한국어·러시아어 세 파일
7. **검사**: `e2e.py`의 첫 화면 검사 갱신 (지금은 버튼이 비활성임을 전제로 할 수 있음)
8. **문서**: 결정, 구현, 테스트 체크리스트, `app_guide.js`(도우미가 로그인 위치를 안내하도록)

## 미리 정해야 할 것
| 질문 | 선택지 | 제안 |
|---|---|---|
| 게스트가 Google로 바꿀 때 | A) 같은 사용자에 Google 신원을 **연결** / B) 새 Google 사용자를 만들고 집 ID로 참여 | A. 사용자 ID가 유지되어 owner, 설정, 온보딩, 대화가 그대로 |
| 그 Google 계정이 이미 다른 사용자로 있으면 | 연결 실패 | 안내 문구: "이 Google 계정에는 이미 다른 집이 있습니다. 로그아웃 후 Google로 로그인하세요" |
| 게스트 로그인을 남길까 | 남김 / 없앰 | 남김. 발표 수업에서 15분 안에 써 보려면 계정 없이 시작이 가장 빠름 |

## 위험
- **`households.created_by`가 cascade입니다.** B 방식으로 가서 옛 게스트 사용자를 지우면 집 전체가 지워집니다. 옛 사용자는 지우지 않습니다.
- 리디렉션 주소 설정이 틀리면 로그인 뒤 빈 화면. 공개 주소(`/household-tracker/app/`)와 로컬 미리보기(`/preview/`) 둘 다 등록
- 설치형 앱(홈 화면에 추가)에서 로그인 창이 바깥 브라우저로 열려 돌아오지 못하는 경우. 실제 폰에서 확인 필요
- 서비스 워커 캐시 버전을 올리지 않으면 옛 화면이 남음
- 발표 이틀 전 변경. **draft PR로 올리고, 실제 폰 확인 뒤에만 병합**

## 완료 조건
- [ ] 새 브라우저에서 Google로 시작 → 집이 만들어지고 홈이 보임
- [ ] 다른 기기에서 같은 Google 계정 → 같은 집, 같은 설정, owner
- [ ] 게스트로 물품 3개 → Google 연결 → 물품과 설정 유지
- [ ] 로그아웃 → Google로 다시 → 그대로
- [ ] "계정 없이 시작"과 "집 ID로 열기"가 전과 같이 동작
- [ ] 자동 검사 통과, 세 언어 문구

## 확인이 필요한 것 (`TO VERIFY`)
- `signInWithOAuth`, `linkIdentity`의 정확한 사용법과 수동 연결 설정 위치: 구현 전에 Supabase 공식 문서로 확인
- Supabase 대시보드에서 Auth 설정을 바꿀 수 있는 역할을 Namheon이 갖고 있는지
- Google 동의 화면이 "테스트" 상태일 때 수업의 다른 학생 계정으로 로그인이 되는지 (테스트 사용자 목록 제한)

## 2026-12-14 추가: 구현됨
이 계획은 `feat/google-sign-in` 브랜치에서 구현됐다. PKCE와 identity linking을 고른 이유는 `docs/decisions/2026-12-14_platform_google-sign-in-pkce-and-linking.md`, 바뀐 코드는 `docs/implementation/2026-12-14_platform_google-sign-in.md`에 있다. dashboard 설정과 실제 기기 확인은 아직 남아 있다.
