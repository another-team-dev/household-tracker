---
title: 11/29 준비 문서 2: Google 로그인
date: 2026-12-12
author: Namheon Kim
area: platform
type: plan
status: final
summary_en: Item 2 of the 29 Nov setup document: why Google sign-in comes next, the consent-screen and brand-verification blockers, and the planned steps Namheon will follow.
event_date: 2026-11-29
related: [docs/plans/2026-12-12_platform_google-sign-in.md, docs/plans/2026-11-29_platform_setup-overview.md]
---

# 11/29 준비 문서 2: Google 로그인

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

Namheon이 맡은 Google 로그인의 **사전 조사**에 해당하는 부분입니다. 구현 계획(`2026-12-12_platform_google-sign-in.md`)은 이 내용을 전제로 합니다.

## 왜
"지금은 모든 사용자가 익명 게스트이고, 브라우저 자료를 지우거나 폰을 바꾸면 물품을 잃는다. Google이 있으면 같은 집이 어느 기기에서든 열리고, **기존 게스트를 자료를 잃지 않고 Google에 연결할 수 있다.**"

## 막는 것 (11/29 기준 조사)
1. **Google Cloud 프로젝트가 필요.** OAuth 동의 화면과 클라이언트 ID. Supabase는 ID와 비밀만 보관.
2. **기본 범위는 심사가 없다.** 이름, 이메일, 프로필(openid, email, profile)만 쓰면 Google의 앱 인증이 필요 없다.
3. **그러나 우리 이름이 보이지 않는다.** 로그인 화면에 앱 이름과 로고가 나오려면 가벼운 "브랜드 인증"이 필요. 홈페이지, 거기서 연결된 개인정보 처리방침, 인증된 도메인이 있어야 하고 보통 2 ~ 3 영업일. 그 전에는 사용자가 "Household Tracker" 대신 **Supabase 프로젝트 주소**를 볼 가능성이 높다 ("우리 프로젝트에서는 아직 확인 안 함").
4. **개인정보 처리방침 페이지가 없다.**

## 계획한 단계
1. 한 명이 Google Cloud 프로젝트 "household-tracker" 생성. 한 사람에게 의존하지 않게 팀 계정으로(물음표가 붙어 있음)
2. 동의 화면: 사용자 유형 외부, 앱 이름, 지원 이메일, 범위 세 가지. **팀을 테스트 사용자로 추가**
3. OAuth 클라이언트(웹 애플리케이션) 생성. 승인된 리디렉션 주소 = Supabase의 Google 제공자 화면에 나오는 콜백 주소
4. 한 명이 클라이언트 ID와 비밀을 Supabase에 넣고, GitHub Pages 주소를 허용 리디렉션 주소에 추가
5. Claude가 "Google로 계속하기" 버튼과 더보기의 "이 게스트를 Google에 연결"을 추가
6. 나중에: 개인정보 처리방침 페이지, 브랜드 인증

## 선택 사항: 캡차
익명 로그인은 계정을 대량으로 만드는 데 악용될 수 있다. Supabase가 무료 캡차 서비스를 지원한다.

## 12/12 구현 계획에 반영할 점
| 11/29 문서 | 구현 계획에서 |
|---|---|
| 게스트를 Google에 연결 | "A안: 같은 사용자에 신원 연결"과 같은 방향 |
| 팀을 테스트 사용자로 추가 | **발표 수업의 다른 학생은 테스트 사용자가 아니다.** 동의 화면이 테스트 상태면 로그인이 막힐 수 있음 → "계정 없이 시작"을 반드시 유지 |
| 브랜드 인증 전에는 Supabase 주소가 보임 | 발표 때 설명할 것. 2 ~ 3 영업일이라 12/14까지 인증은 불가능 |
| 개인정보 처리방침 없음 | 앱 안에 짧은 페이지를 만드는 일이 따로 필요 |
| 누가 프로젝트를 만드나 | 회의에서 정할 항목. Namheon이 담당이므로 Namheon 또는 팀 계정 (`TO VERIFY`) |

## 회의 뒤
11/30 분담에서 Google 로그인은 Namheon(~ 12/14)에게 갔습니다. 12/3 Beomsoon의 재디자인에서 첫 화면에 "Google로 계속하기" 버튼 자리와 "준비 중" 문구가 먼저 들어갔습니다.
