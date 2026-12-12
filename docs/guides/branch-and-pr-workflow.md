---
title: 브랜치와 PR로 일하는 법 (이 저장소의 실제 흐름)
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: The branch and pull-request workflow as the team actually used it, with the conflicts that occurred and how they were handled.
related: [TEAM_GUIDE_v2.md, docs/sessions/2026-12-11_platform_usability-session-2-fixes.md]
---

# 브랜치와 PR로 일하는 법 (이 저장소의 실제 흐름)

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 기본 흐름
1. 최신 `main`을 받는다
2. 일 하나에 브랜치 하나를 만든다
3. 코드 커밋과 문서 커밋을 따로 한다
4. 올리고(push) PR을 만든다
5. 병합한다 → GitHub Pages가 `app/`을 새로 내보낸다

## 브랜치 이름 (실제로 쓴 것)
| 접두사 | 예 |
|---|---|
| `feat/` | `feat/ai-api`, `feat/app-redesign`, `feat/web-push-release`, `feat/multi-photo` |
| `fix/` | `fix/camera-chrome`, `fix/voice-longer`, `fix/live-test-bugs` |
| `docs/` | `docs/team-guide-v2`, `docs/android-apk-plan` |

## PR 기록 (main, 2026-12-11까지)
| PR | 브랜치 | 날짜 |
|---|---|---|
| #3 | Supabase 웹 앱 | 12/02 |
| #5 | `feat/web-push-release` | 12/04 |
| #6 | `feat/app-redesign` | 12/04 |
| #7 ~ #10 | `feat/ai-api`, `feat/ai-live`, `fix/ai-provider-errors`, `fix/ai-shopping-and-chat` | 12/06 ~ 12/07 |
| #11 ~ #18 | 사용성 테스트 2회차 수정 8개 | 12/11 |
| #19 ~ #25 | 문서, 장보기 알림 시각, 도우미 동작 추가, 실기기 버그, 입력창 (#24는 main 병합 기록에 없음) | 12/11 |
| #26 | `docs/2026-12-12-namheon-backfill`: 문서 소급 정리 386개 | 12/12 |

## 실제로 있었던 충돌과 교훈
### 1. 오래 떨어져 있던 브랜치 (12/5)
`feat/ai-api`는 재디자인(#6)과 웹 푸시(#5) **이전**에 갈라졌습니다. 병합을 시도하니 7개 파일이 충돌했고, main에는 이미 다른 방식의 도우미 함수가 있었습니다.
- 처리: 최신 main 위에 다시 세우고, 팀이 세 가지를 결정(AI 서비스, 저장 방식, 화면 검토)
- 교훈: Beomsoon의 12/4 안내 그대로 **"다음 작업 전에 최신 main을 받을 것."** 브랜치는 며칠씩 두지 않습니다.

### 2. 같은 줄을 고친 여러 브랜치 (12/11)
여덟 브랜치 중 둘이 입력창 템플릿의 같은 줄을, 셋째가 바로 옆 줄을 고쳤습니다.
- 처리: 코드를 바꿔 서로 다른 곳을 고치게 함(카메라 입력은 필요할 때 따로 만들고, 녹음 띠는 함수가 붙임). 그 뒤로는 어떤 조합으로도 병합됨
- 교훈: 독립된 PR 여러 개로 나눌 때는 **미리 전부 합쳐 보는 검사**가 필요합니다.

### 3. 같은 숫자를 올린 브랜치 (12/11)
서비스 워커 캐시 버전을 두 브랜치가 각각 올림 → 한쪽을 다른 쪽과 같은 값으로 맞춤.

### 4. 테스트 파일 끝에 덧붙이기 (12/11)
두 브랜치가 같은 테스트 파일의 끝에 추가 → 한쪽을 관련 테스트 옆으로 옮김.

### 5. 커밋 작성자 정보가 임시 값 (12/12)
PR #26의 커밋 두 개가 Claude 세션의 임시 이메일로 만들어졌고, 일반 병합이라 그대로 main에 남았습니다. 내용에는 문제가 없지만 GitHub가 그 커밋을 작성자 계정과 연결하지 못합니다.
- 처리: 되돌리지 않음(강제 푸시 금지). 병합 커밋은 Namheon 계정
- 교훈: Claude가 만든 브랜치는 **Squash and merge**로 병합하거나, 커밋 전에 작성자 이메일을 GitHub의 noreply 주소로 맞춥니다.

## draft PR이라는 선택
12/11 Antonina의 방식: "지금 시작하되 배포하지 않을 수 있게" → 수정마다 브랜치 하나, **draft PR**로 올려 팀이 전부·일부·아무것도 안 받을 수 있게 함. 발표 직전처럼 위험을 줄이고 싶을 때 쓸 만한 방법입니다.

## 병합 전에 확인할 것
- 브라우저 검사와 단위 테스트 (`docs/architecture/testing.md`)
- DB가 바뀌면: 마이그레이션을 **먼저** Supabase에 적용
- 껍데기 파일이 바뀌면: 서비스 워커 캐시 버전
- 문서에 비밀 값이나 개인정보가 없는지

## 문서만 올리는 경우 (Claude Code 클라우드 세션 없이)
`TEAM_GUIDE_v2.md` 12번의 "Option 2": 일반 Claude 대화에서 md 파일을 만들어 내려받고, github.com에서 새 브랜치 → Add file → Upload files로 폴더째 끌어다 놓은 뒤 PR을 만듭니다. 이 문서 묶음(2026-12-12)이 그 방식으로 올라갈 수 있게 폴더 구조를 그대로 유지해 만들었습니다.
