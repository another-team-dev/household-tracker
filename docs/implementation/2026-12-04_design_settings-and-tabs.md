---
title: 설정 화면 정리와 하단 탭
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Reconstruction from commits 0601d48, 2fed1d0 of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-04
related: [docs/commits/2026-12-03_0601d48_feat-ui-unify-tab-selection-and-expose-settings.md, docs/commits/2026-12-04_2fed1d0_feat-ui-align-and-group-settings-controls.md]
---

# 설정 화면 정리와 하단 탭

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`0601d48`](../commits/2026-12-03_0601d48_feat-ui-unify-tab-selection-and-expose-settings.md) | feat(ui): unify tab selection and expose settings | 7 files changed, 72 insertions(+), 39 deletions(-) |
| [`2fed1d0`](../commits/2026-12-04_2fed1d0_feat-ui-align-and-group-settings-controls.md) | feat(ui): align and group settings controls | 7 files changed, 88 insertions(+), 30 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `feat(ui): unify tab selection and expose settings` (파일 7개, +72/-39): 새 문구 "Home", "Check expiry and shopping reminders here…"
- `feat(ui): align and group settings controls` (파일 7개, +88/-30): 새 문구 "guest mode", "Lists"
- 설정이 "앱 설정 / 알림 / 집과 가족 / 목록" 구역으로 나뉨 (현재 `vMore`의 문구에서 확인)

## 왜 그랬을까 (추정, 근거와 함께)
- "expose settings": 설정으로 가는 길을 드러냄. 파일럿에서 집 ID와 이름 바꾸기가 설정 안에 있었음
- "guest mode" 표시는 지금 계정 없이 쓰고 있다는 것을 사용자에게 알리는 것. Google 로그인이 들어오면 이 자리가 계정 표시가 됨

## 작성자에게 물을 것
- 2회차에서 푸시 스위치(설정 안)를 찾는 데 3분이 걸림. 구역 나눔이 도움이 됐는지, 오히려 한 단계 깊어졌는지
- 하단 탭이 세 개(홈, 도우미, 알림)로 정해진 이유

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
