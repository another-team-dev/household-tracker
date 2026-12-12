---
title: 프로토타입: 발표 당일 물품이 보이지 않음
date: 2026-12-12
author: Namheon Kim
area: inventory
type: bug
status: final
summary_en: On the day of the progress presentation Antonina's items did not show in the prototype; the same-day audit explains the likely cause.
event_date: 2026-11-25
related: [docs/audit-v1.3.3.md, docs/meetings/2026-11-25_team_progress-presentation.md]
---

# 프로토타입: 발표 당일 물품이 보이지 않음

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 증상
11/25 11:55, 중간 발표 직전 Antonina가 화면 사진 2장과 함께 "지금 내 물품이 안 보인다"고 올렸습니다. 사진 내용은 채팅 내보내기에 없어 어떤 화면이었는지는 알 수 없습니다.

## 원인
채팅에서는 원인을 밝히지 않았습니다. 다만 **같은 날** 작성된 감사 문서의 첫 항목이 같은 종류의 문제입니다.

> R1 (Antonina 보고): 새 물품이 홈에 나타나지 않고, 어떤 곳에는 보이고 어떤 곳에는 안 보인다.

감사가 코드에서 찾은 이유:
- 홈은 기한이 알림 범위 안(`daysLeft <= reminderDays`)인 물품만, 그것도 위에서 5개만 보여 줌. 기한이 멀거나 날짜가 없는 물품은 홈에 절대 안 나옴.
- 목록 탭은 마지막 필터와 분류를 기억함. "임박" 카드를 누른 뒤에는 필터가 그대로 남아, 나중에 목록을 열면 나머지가 숨겨짐.

발표 당일의 증상이 정확히 R1이었는지는 `TO VERIFY`입니다 (감사 문서도 "실행 중인 앱에서 재현하지는 않았다"고 적고 있음).

## 새 앱에서의 처리 (코드 근거)
- 홈에 "전체 물품"으로 가는 길을 둠
- `render()`에서 **목록을 떠나면 필터와 검색어를 항상 지움**: "잊어버린 필터 때문에 숨겨지는 것이 없도록" (app.js 주석)
- 상태 색이 알림 설정에 좌우되지 않음

## 확인 방법
`tests/e2e.py`, `tests/pilot_e2e.py`가 물품 추가 후 목록에서 찾는 흐름을 검사합니다. 어떤 검사가 이 경우를 직접 다루는지는 `TO VERIFY`.

## 의미
발표 직전에 시연용 데이터가 안 보이는 일을 겪은 것이, 그날 저녁 새 구조로 옮기자는 제안의 배경 중 하나로 보입니다(추정).
