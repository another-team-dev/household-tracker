---
title: 저장소 지도: 폴더와 파일
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: What every folder and important file in the repository is for.
related: [docs/00-overview/architecture.md]
---

# 저장소 지도: 폴더와 파일

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

## 최상위
| 경로 | 내용 |
|---|---|
| `README.md` | 저장소 소개, 배포 순서, 로컬 실행, 로컬 검사 |
| `TEAM_GUIDE_v2.md` | 문서 자동화 가이드 (영어 PART A, 한국어 PART B, Claude용 PART C) |
| `.env.example` | 로컬 도우미 서버 설정 견본. 실제 키는 넣지 않음 |
| `.gitignore` | `.env`, `node_modules/`, `supabase/.temp/` 등 제외 |
| `.nojekyll` | GitHub Pages가 Jekyll 처리를 하지 않게 함 |

## `app/` 현재 앱
| 파일 | 줄 수 | 내용 |
|---|---|---|
| `index.html` | 22 | 빈 껍데기. `#app`, `#modal`, `#toast` 자리만 있음 |
| `js/app.js` | 1,799 | 상태 `S`, 화면 함수 `v*`, 이벤트 처리, 도우미 채팅 |
| `js/api.js` | 147 | Supabase 구현과 mock 구현, 같은 인터페이스 |
| `js/config.js` | 30 | 공개 설정, 도우미 실행 위치 결정 |
| `js/push.js` | 38 | 푸시 상태 확인, 구독, 해지 |
| `js/i18n.js` | 226 | 영어·한국어 문구 |
| `js/i18n-ru.js` | 456 | 러시아어 문구 |
| `sw.js` | 57 | 서비스 워커 |
| `styles.css` | 478 | 전체 스타일 |
| `manifest.webmanifest` | | 설치형 앱 정보 (이름 "집기록") |

## `supabase/`
| 경로 | 내용 |
|---|---|
| `migrations/` | SQL 9개. 11/25에 4개, 12/03 ~ 12/04에 5개 |
| `functions/assistant/` | `index.ts`(입구), `logic.js`(프롬프트·검증), `app_guide.js`(앱 사용법 지식) |
| `functions/send-reminders/` | 푸시 전송 |
| `functions/_shared/push.mjs` | 푸시 주소 검증, 알림 문구 |
| `config.toml` | Supabase CLI 설정 |

## `apps-script/` 프로토타입 v1.3.3
`Code.gs`(1,281줄), `Index.html`(702줄), `appsscript.json`. 기준선으로 보관하며 고치지 않습니다.

## `tests/`
| 파일 | 내용 |
|---|---|
| `e2e.py` | Playwright 브라우저 검사 |
| `pilot_e2e.py` | 파일럿 테스트에서 나온 흐름의 회귀 검사, 화면 크기별 배치 |
| `assistant_logic.test.mjs` | 도우미 서버 로직 단위 테스트 (Node) |
| `push.mjs` | 푸시 알림 내용·주소 검증 테스트 |

## `scripts/`
`serve-local.py`: 로컬 미리보기 서버 (항상 최신 파일 제공).

## `docs/`
문서 폴더별 설명은 `docs/README.md`에 있습니다.
