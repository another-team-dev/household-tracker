---
title: 테이블: user_settings (사용자별 설정)
date: 2026-12-12
author: Namheon Kim
area: design
type: api
status: final
summary_en: The user_settings table: home layout, language, date format and the reminder-template scope.
related: [docs/data-model/reminder-rules.md]
---

# 테이블: user_settings (사용자별 설정)

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

집이 아니라 **사람**에게 붙는 설정입니다. 같은 집을 쓰는 가족이라도 각자 다르게 볼 수 있습니다.

## 열
| 열 | 값 | 설명 | 추가 |
|---|---|---|---|
| `user_id` | uuid | 기본 키 | 11/25 |
| `home_layout` | jsonb | 홈 화면 구역의 순서(`order`)와 숨김(`hidden`) | 11/25 |
| `language` | `en`, `ko`, `ru` | 화면 언어. `ru`는 12/4 추가 | 11/25 |
| `date_format` | `ymd.`, `ymd-`, `dmy.`, `dmy/`, `mdy/` | 날짜를 입력하고 보여 주는 방식 | 11/25 |
| `template_scope` | `all`, `new`, `new_and_empty` | 알림을 기본으로 만들 때의 적용 범위. NULL이면 매번 물음 | 11/25 |

## 홈 화면 구역
`app.js`의 `SECTIONS`: `attention`(확인 필요), `shopping`, `categories`, `recent`, `low`. 저장된 순서에 없는 새 구역은 뒤에 붙습니다 (`enter()`).

## 날짜 형식을 사람마다 고르게 한 이유
SQL 주석: "한국 2026.12.13, 러시아 13.12.2026". 팀에 러시아어 사용자가 있고 테스트 참여자도 세 언어를 썼습니다.

## 언어가 서버에서도 쓰이는 곳
푸시 알림 문구. `claim_push_reminders()`가 이 테이블에서 언어를 읽어 `send-reminders`가 그 언어로 제목과 버튼을 만듭니다. 설정이 없으면 영어.

## 권한
자기 설정만 읽기·추가·수정. 서버(`service_role`)는 읽기만.

## 앱에서
`api.settings(userId)`, `api.saveSettings(userId, patch)` (upsert).

## Google 로그인과의 관계
설정이 `user_id`에 붙어 있으므로, 게스트에서 Google 계정으로 **같은 사용자를 이어 가야** 설정이 유지됩니다. 계획 문서의 "신원 연결" 방식을 택한 이유 중 하나입니다.
