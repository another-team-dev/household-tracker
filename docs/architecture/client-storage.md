---
title: 브라우저에 저장하는 것
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: What the app keeps in the browser (session, onboarding step, chat) and what that means for privacy and sign-in changes.
related: [docs/bugs/2026-12-07_api-ai_shopping-list-and-lost-chat.md]
---

# 브라우저에 저장하는 것

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

자료의 원본은 Supabase에 있지만, 몇 가지는 브라우저의 `localStorage`에 둡니다.

## 목록
| 키 | 내용 | 넣는 곳 |
|---|---|---|
| (Supabase가 관리) | 로그인 세션 | `supabase-js` |
| `ht-onboarding:<사용자>` | 온보딩 단계 번호 또는 `done` | `setOnboardingStep` |
| `ht-chat:<사용자>:<집>` | 도우미 대화 기록 | `saveChat` |
| IndexedDB `ht-unsent` | 도우미가 답하지 못한 메시지(글, 사진). 다시 보내기, 대화 지우기, 로그아웃 시 삭제, 최대 7일 | `js/unsent.js` |
| `ht-lang` | 화면 언어 | `i18n.js`의 `setLang` |
| `ht-date` | 날짜 형식 | `i18n.js`의 `setDateFormat` |
| `ht-version` | 이 기기에서 마지막으로 본 앱 버전 (2026-12-12 추가) | `app.js`의 `checkVersion` |
| `ht-google` (sessionStorage) | Google로 떠나기 전에 적는 요청 종류 `signin` 또는 `link`, 돌아오면 바로 지움 (2026-12-14 추가) | `app.js`의 `googlePending` |
| `ht-update` (sessionStorage) | 이번에 이미 물어본 새 버전 (2026-12-12 추가) | `app.js`의 `checkVersion` |

언어와 날짜 형식은 로그인 전 첫 화면에서도 필요해서 DB(`user_settings`)와 별도로 브라우저에도 기억합니다.

## 대화 기록
- 12/7 Jihan과 Antonina가 "앱에 다시 들어오면 대화가 사라진다"를 발견 → PR #10에서 저장하도록 수정
- 사용자와 집마다 따로 저장. 다른 집으로 들어가면 다른 대화
- 글자가 없는 항목은 불러올 때 버림
- `forgetChats()`: `ht-chat:`으로 시작하는 것을 모두 지움
- **DB에는 저장하지 않습니다.** 기기를 바꾸면 대화는 따라오지 않습니다

## 저장이 안 될 때
모든 접근을 `try/catch`로 감쌉니다 (주석: "저장소가 가득 찼거나 사생활 보호 모드"). 저장에 실패해도 앱은 동작하고, 그 기능만 기억을 못 합니다.

## 게스트에게 이것이 뜻하는 것
게스트의 "계정"은 사실상 이 브라우저의 세션입니다.
- 브라우저 자료를 지우거나 로그아웃하면 같은 사용자로 돌아올 수 없음
- 그래서 **집 ID를 적어 두라**고 안내합니다 (12/8 테스트 안내문에도 있음). 집 ID로 들어오면 새 게스트가 같은 집의 구성원이 됨
- 이때 새 사용자이므로 개인 설정과 대화 기록은 비어 있고, 집의 owner도 아닙니다 (파일럿 5번의 "이름을 못 바꾼다"가 이 경우)
- 커밋 `fix(household): preserve home ID typed after signing out`: 로그아웃 뒤 입력한 집 ID가 지워지지 않게

## Google 로그인이 푸는 문제
위의 "돌아올 수 없음"이 Google 로그인의 직접적인 이유입니다. 계정이 있으면 기기를 바꿔도 같은 사용자, 같은 owner, 같은 설정입니다.

## 로그인 방식이 바뀔 때 주의
키에 사용자 ID가 들어 있으므로, 게스트를 Google 계정에 **연결**(같은 사용자 ID 유지)하면 온보딩 상태와 대화가 그대로 남고, **새 계정**이 되면 온보딩이 처음부터 다시 나옵니다.
