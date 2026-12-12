---
title: 전체 구조 (아키텍처)
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: How the PWA on GitHub Pages, the Supabase database and the two Edge Functions fit together.
related: [docs/architecture/data-access-layer.md, docs/architecture/assistant-request-flow.md, docs/architecture/push-delivery-flow.md, docs/data-model/README.md]
---

# 전체 구조 (아키텍처)

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

## 그림
```
사용자 폰/PC 브라우저
  └─ PWA (app/)  ← GitHub Pages가 정적 파일로 제공, 빌드 단계 없음
       ├─ js/app.js     화면 12개와 모든 동작
       ├─ js/api.js     데이터 접근 (Supabase 또는 ?mock 메모리)
       ├─ js/push.js    푸시 구독
       ├─ sw.js         오프라인 캐시 + 푸시 표시
       └─ js/i18n*.js   영어·한국어·러시아어
            │  supabase-js (CDN, 공개 키)
            ▼
Supabase
  ├─ Auth            익명(게스트) 로그인. Google 로그인은 준비 중
  ├─ Postgres        테이블 12개, 모든 테이블에 행 수준 보안(RLS)
  ├─ Edge Function "assistant"       세션·집 소속 확인 → 하루 사용량 확인 → AI 호출
  │        └─ POSTECH GenAI (OpenAI 호환 API, 키는 서버 Secrets)
  └─ Edge Function "send-reminders"  1분마다 Cron이 호출 → Web Push 전송
```

## 핵심 설계 선택
- **빌드 없음:** HTML, CSS, JavaScript 모듈 그대로. 수정 후 새로고침하면 반영됩니다.
- **비밀은 서버에만:** 브라우저 설정(`app/js/config.js`)에는 공개해도 되는 값만 있습니다. AI 키, VAPID 개인 키, 스케줄러 토큰은 Supabase Secrets에 있습니다.
- **집(household) 단위 격리:** 모든 데이터 행에 `household_id`가 있고, `is_household_member()`로 구성원만 읽고 씁니다.
- **AI는 서버가 다시 확인:** 도우미가 고칠 수 있는 물품 목록은 요청에서 받지 않고 서버가 DB에서 직접 읽습니다.
- **가짜 데이터 모드:** 주소에 `?mock`을 붙이면 DB 없이 메모리에서만 동작해서 테스트가 가능합니다.

## 프로토타입과의 차이
| | 프로토타입 (`apps-script/`) | 현재 앱 |
|---|---|---|
| 저장 | Google Sheets 한 장 | Postgres 테이블 |
| 접근 | ID만 알면 누구나 | 로그인한 집 구성원만 |
| 동시 사용 | 전체 잠금, 서로 막힘 | 행 단위 |
| 배포 | 소유자 계정으로만 재배포 | PR 병합 → Pages |
| 알림 | 앱을 열어야 보임 | 서버가 푸시 전송 |
