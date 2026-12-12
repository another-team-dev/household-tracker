---
title: 자동 검사 네 가지
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: The four automated test suites, what each covers, how to run them and what none of them can check.
related: [README.md, docs/architecture/run-modes.md]
---

# 자동 검사 네 가지

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

## 한눈에
| 파일 | 도구 | 대상 | 필요한 것 |
|---|---|---|---|
| `tests/e2e.py` (474줄) | Python + Playwright | 화면 전체 흐름 | 로컬 서버, Chromium |
| `tests/pilot_e2e.py` (431줄) | Python + Playwright | 파일럿 테스트에서 나온 흐름, 화면 크기별 배치 | 로컬 서버, Chromium |
| `tests/assistant_logic.test.mjs` (319줄, 테스트 29개) | Node 내장 테스트 | 도우미 서버 로직 | Node |
| `tests/push.mjs` (60줄) | Node | 푸시 알림 내용과 주소 검증 | Node |

## 실행
```sh
python3 scripts/serve-local.py          # 다른 창에서 켜 두기
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/e2e.py
python3 tests/pilot_e2e.py
node --test tests/assistant_logic.test.mjs
node tests/push.mjs
```

## 브라우저 검사가 DB 없이 도는 이유
`?mock` 주소로 열어 "계정 없이 시작"을 누르고 온보딩을 건너뛴 뒤 진행합니다 (`start`, `skip_onboarding`). 자료는 메모리에만 있습니다.

## `pilot_e2e.py`의 구성
- `onboarding`: 온보딩 흐름
- `pilot`: 11/30 파일럿 테스트의 과제 흐름
- `assistant`: 도우미 (정해진 답 모드)
- `check_nav`: 하단 탭
- `welcome_layouts`, `layouts`: 여러 화면 너비에서의 배치. `HT_SCREENSHOTS`를 주면 화면을 저장

사용성 테스트에서 나온 문제를 고친 뒤 **같은 문제가 다시 생기지 않는지** 지키는 역할입니다.

## 도우미 로직 테스트가 지키는 것
- 요청 검사, 프롬프트, 모델 답의 정리(`normalize`)
- **앱 가이드의 화면·버튼 이름이 `i18n` 파일과 같은지.** 버튼 이름을 바꾸고 가이드를 안 고치면 테스트가 실패합니다 (`app_guide.js` 주석)

`logic.js`를 TypeScript가 아닌 일반 JavaScript로 둔 이유가 이것입니다: Deno(서버)와 Node(테스트)가 같은 파일을 씁니다.

## 기록된 실행 결과
12/11 세션 기록: 여덟 브랜치를 로컬에서 모두 합친 상태로 브라우저 검사 130개, 단위 테스트 26개, 푸시 테스트, 파일럿 묶음 통과. 12/5 Jihan의 요약: 단위 14개 + E2E 88개 통과. 이후 추가된 PR 뒤의 숫자는 다시 돌려 봐야 합니다.

## 자동 검사가 못 하는 것 (세션 기록에 "돌리지 않음"으로 명시된 것)
- 실제 폰에서의 동작
- 실제 음성
- 실제 AI 모델의 답
- 실제 푸시 전송
- `deno check` (세션 환경에 Deno가 없었음)
- 실제 DB의 제약과 RLS (mock은 흉내 내지 않음)

## CI
2026-12-12 기준 main에 GitHub Actions 작업 파일이 없습니다. 검사는 각자 로컬에서, 또는 Claude Code 세션 안에서 돌립니다. PR마다 자동으로 도는 검사는 없습니다.

2026-12-13 수정 (Antonina): PR #24로 `.github/workflows/android-apk.yml`이 들어왔습니다. APK를 빌드하는 작업이고 위의 검사를 돌리지는 않습니다. 검사 수는 2026-12-13 기준 `e2e.py` 176개, 단위 테스트 29개입니다.
