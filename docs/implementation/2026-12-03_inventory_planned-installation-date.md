---
title: 설치 예정일: 아직 쓰지 않은 교체품
date: 2026-12-12
author: Namheon Kim
area: inventory
type: implementation
status: final
summary_en: Reconstruction from commits b83df9a of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-03
related: [docs/commits/2026-12-03_b83df9a_feat-inventory-schedule-replacement-from-planned.md]
---

# 설치 예정일: 아직 쓰지 않은 교체품

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`b83df9a`](../commits/2026-12-03_b83df9a_feat-inventory-schedule-replacement-from-planned.md) | feat(inventory): schedule replacement from planned installation | 3 files changed, 28 insertions(+), 6 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `feat(inventory): schedule replacement from planned installation`: 마이그레이션 한 개, `items.planned_install_on`과 제약(교체형이고 주기가 있을 때만)
- 새 문구: "Planned installation date", "For a filter or other replacement item…", "Enter the replacement interval to use…"

## 왜 그랬을까 (추정, 근거와 함께)
- 11/30 파일럿 4번과 직접 대응: "필터는 다음 달에 설치할 때부터 시작"인데 개봉일은 미래가 될 수 없었음. 참여자는 알림의 "반복" 설정으로 할 수 있다는 것을 알아채지 못함
- 개봉일(`opened_on`)을 미래로 허용하지 않고 **별도 칸**을 만든 것. SQL 주석: "미래의 설치는 실제 개봉일과 다르다"

## 작성자에게 물을 것
- 설치 예정일이 되면 자동으로 개봉 처리되는가, 사용자가 눌러야 하는가
- `due_date` 계산식에는 이 칸이 없음. 예정일 + 주기로 기한을 보여 주는 곳은 앱 쪽

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
