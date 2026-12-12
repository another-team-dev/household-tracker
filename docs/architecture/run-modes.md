---
title: 실행 모드: 주소 뒤에 붙이는 옵션
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: The URL parameters that switch between real data, mock data and the different assistant targets.
related: [docs/architecture/data-access-layer.md, docs/guides/2026-12-03_api-ai_local-assistant-setup.md]
---

# 실행 모드: 주소 뒤에 붙이는 옵션

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

같은 코드가 주소에 따라 다르게 동작합니다. 판단은 `app/js/config.js`와 `app/js/api.js`에 있습니다.

## 자료를 어디서 읽나
| 주소 | 자료 |
|---|---|
| (아무것도 없음) | 실제 Supabase |
| `?mock` | 브라우저 메모리. 새로고침하면 사라짐 |

## 도우미가 어디서 도나 (`ASSISTANT_TARGET`)
| 어디서 열었나 | 주소 | 도우미 |
|---|---|---|
| 공개 사이트 | (없음) | Supabase의 `assistant` 함수. `LIVE_ASSISTANT`가 `true`일 때만 |
| 공개 사이트 | `?mock` | 대상 없음(`null`). 화면에서 어떻게 보이는지는 `TO VERIFY` |
| 내 컴퓨터 | `?ai=local` | 내 컴퓨터의 Deno 서버 (`http://localhost:8787`, 키는 내 `.env`). 자료는 mock이어도 되고 실제여도 됨 |
| 내 컴퓨터 | `?ai=supabase` | 배포된 함수 + 실제 자료 (`?mock`과 함께는 안 됨) |
| 내 컴퓨터 | `?mock&assistant` | 화면 안의 정해진 답. AI 호출 없음 |
| 그 밖 | | 꺼짐 (`null`) |

"내 컴퓨터"는 주소가 `localhost` 또는 `127.0.0.1`일 때입니다. 주석: "정해진 선택지만, 자유로운 주소 입력은 없음." 공개 사이트에서 `?ai=local`을 붙여도 아무 일도 일어나지 않습니다.

## 정해진 답 (`?mock&assistant`)
화면 테스트용입니다 (`sampleAnswer`).
| 입력 | 답 |
|---|---|
| 사진 | "Seoul Milk" 1 carton 추가 |
| `add 이름` | 그 이름의 물품 추가 |
| `opened 이름` | 그 물품을 오늘 개봉으로 |
| `buy 이름` | 장보기 목록에 |
| `snooze all` | 모든 알림을 오늘 23:59까지 미룸 |
| 그 밖 | 받은 글을 그대로 돌려줌 |

## 공개 스위치 `LIVE_ASSISTANT`
- 12/5 팀 결정: 확인이 끝날 때까지 공개 앱에서는 꺼 둠
- 12/5 Antonina의 반대: 사용성 테스트에 AI가 있어야 한다. "시험 중" 경고를 붙이더라도
- 12/6: `true`로 켬 (`config.js` 주석: "사용성 테스트를 위해 2026-12-06에 켰다. 채팅에 시험 모드 경고를 보여 준다")
- `false`로 바꾸면 준비된 예시로 돌아갑니다

## 로컬 미리보기 주소
`python3 scripts/serve-local.py` → `http://127.0.0.1:8000/preview/?mock`. 이 서버는 `Cache-Control: no-store`로 항상 최신 파일을 줍니다.

## 테스트가 쓰는 환경 변수
`HT_URL`(검사할 주소), `HT_BROWSER_CHANNEL=chrome`(설치된 Chrome 사용), `HT_SCREENSHOTS=폴더`(화면 저장).
