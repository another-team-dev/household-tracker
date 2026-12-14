---
title: 버그: 설정 그룹을 추가하자 두 검사가 실패
date: 2026-12-14
author: Namheon Kim
area: platform
type: bug
status: final
summary_en: Adding the Account group to Settings broke two tests that had the number and names of groups written in them.
related: [docs/implementation/2026-12-14_platform_google-sign-in.md]
---

# 버그: 설정 그룹을 추가하자 두 검사가 실패

## 증상
- `tests/e2e.py`: `FAIL Settings: everyday settings first, tools for finding faults in their own last group`
- `tests/pilot_e2e.py`: `Locator expected to have count '5'`, 실제 6. 여기서 실행이 멈췄다(PASS 10개).

## 원인 (확인됨)
설정 화면에 "계정" 그룹을 넣어 그룹이 5개에서 6개가 됐다. 두 검사에는 그룹 이름 목록과 개수 5, 마지막 그룹의 위치 `nth(4)`가 적혀 있었다. 같은 `pilot_e2e.py`를 수정 전 코드에서 돌리면 통과(PASS 11)했으므로 이번 변경이 원인이다.

## 수정
- `e2e.py`: 목록에 `Account`를 넣고 문제 해결 그룹 위치를 `nth(5)`로.
- `pilot_e2e.py` 392행: 개수 6. 처음에 `sed` 패턴이 맞지 않아 바뀌지 않았고, 행 번호로 다시 고쳤다.

## 확인
`HT_BROWSER_CHANNEL=chrome python3 tests/e2e.py` PASS 197, FAIL 0. `python3 tests/pilot_e2e.py` PASS 11, exit 0.
