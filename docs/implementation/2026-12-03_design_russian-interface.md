---
title: 러시아어 화면 추가
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Reconstruction from commits 5df5284 of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-03
related: [docs/commits/2026-12-03_5df5284_feat-i18n-add-russian-interface-and-preferences.md]
---

# 러시아어 화면 추가

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`5df5284`](../commits/2026-12-03_5df5284_feat-i18n-add-russian-interface-and-preferences.md) | feat(i18n): add Russian interface and preferences | 6 files changed, 438 insertions(+), 12 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `feat(i18n): add Russian interface and preferences`: 파일 6개, +438. `i18n-ru.js`가 새로 생김
- 마이그레이션: `user_settings.language`에 `ru` 허용
- 새 문구 "Offline"

## 왜 그랬을까 (추정, 근거와 함께)
- 팀에 러시아어 사용자(Antonina)가 있고, Antonina가 모집하는 테스트 참여자가 세 언어를 씀. 12/8 안내문: "앱과 설문은 영어·한국어·러시아어"
- 러시아어만 별도 파일인 것은 기존 `i18n.js`가 [영어, 한국어] 두 칸 배열 구조라 세 번째 언어를 끼워 넣기 어려웠기 때문으로 보임

## 작성자에게 물을 것
- 번역을 누가 검수했는가
- 도우미의 앱 가이드(`app_guide.js`)가 세 언어 이름을 모두 싣게 된 것은 이 구조의 결과
- 커밋 작성자는 Beomsoon인데 러시아어 문구의 출처

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
