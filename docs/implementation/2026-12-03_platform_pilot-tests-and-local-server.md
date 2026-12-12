---
title: 파일럿 흐름 자동 검사, 로컬 미리보기 서버, 배포 설명
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Reconstruction from commits 211a092, bad5585, 16d44f1, 49f9fe7 of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-03
related: [docs/commits/2026-12-03_211a092_test-cover-pilot-flows-mobile-layouts-and-push-l.md, docs/commits/2026-12-03_bad5585_fix-dev-serve-local-previews-with-fresh-assets.md, docs/commits/2026-12-03_16d44f1_docs-explain-app-deployment-and-local-checks.md, docs/commits/2026-12-03_49f9fe7_fix-pwa-limit-offline-fallbacks-to-app-navigatio.md]
---

# 파일럿 흐름 자동 검사, 로컬 미리보기 서버, 배포 설명

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`211a092`](../commits/2026-12-03_211a092_test-cover-pilot-flows-mobile-layouts-and-push-l.md) | test: cover pilot flows, mobile layouts and push links | 3 files changed, 248 insertions(+), 4 deletions(-) |
| [`bad5585`](../commits/2026-12-03_bad5585_fix-dev-serve-local-previews-with-fresh-assets.md) | fix(dev): serve local previews with fresh assets | 4 files changed, 63 insertions(+), 7 deletions(-) |
| [`16d44f1`](../commits/2026-12-03_16d44f1_docs-explain-app-deployment-and-local-checks.md) | docs: explain app deployment and local checks | 2 files changed, 32 insertions(+), 18 deletions(-) |
| [`49f9fe7`](../commits/2026-12-03_49f9fe7_fix-pwa-limit-offline-fallbacks-to-app-navigatio.md) | fix(pwa): limit offline fallbacks to app navigation | 1 file changed, 13 insertions(+), 3 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `test: cover pilot flows, mobile layouts and push links` (+248): `tests/pilot_e2e.py`, `tests/push.mjs`가 새로 생김
- `fix(dev): serve local previews with fresh assets`: `scripts/serve-local.py`가 새로 생김
- `docs: explain app deployment and local checks`: README 수정
- `fix(pwa): limit offline fallbacks to app navigation`: 서비스 워커

## 왜 그랬을까 (추정, 근거와 함께)
- 파일 이름이 `pilot_e2e`: 11/30 **파일럿 사용성 테스트에서 나온 흐름**을 자동 검사로 옮긴 것. 고친 문제가 다시 생기지 않게 하려는 것으로 읽힘
- 로컬 서버와 서비스 워커 수정은 같은 종류의 문제(옛 파일이 캐시에 남아 수정이 안 보임)를 개발 환경과 실제 앱 양쪽에서 다룬 것
- 재디자인으로 화면이 크게 바뀌는 날 검사를 함께 넣은 것은 순서상 자연스러움

## 작성자에게 물을 것
- 여러 화면 너비 검사에서 실제로 잡힌 문제가 있었는가 (같은 날 "작은 화면에서 탭 이름이 버튼 밖으로" 수정이 있음)
- 이 검사들을 PR마다 자동으로 돌릴 계획

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
