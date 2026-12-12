---
title: 파일럿 사용성 테스트 (11/30, 1명)
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Results of the pilot usability test Antonina ran on 30 Nov with one participant, and what happened to each finding.
event_date: 2026-11-30
related: [docs/research/usability-findings-tracker.md, docs/research/2026-12-10_team_usability-session-2.md]
---

# 파일럿 사용성 테스트 (11/30, 1명)

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 방법
- 진행: Antonina
- 참여자 1명, 약 26분, 소리 내어 생각하기(think-aloud)
- 실제 앱 + 미리 준비한 테스트용 집
- 진행 안내서는 팀 Drive에 있고, 다른 팀원도 같은 방식으로 해 달라고 요청함

## 대본
파일럿 뒤에 고친 본 대본이 `docs/research/usability-test-script/`에 과제별로 정리돼 있습니다.

## 도움 없이 해낸 과제
집 ID로 공유된 집 열기, 급한 것 확인, 물품 추가, 다 쓴 물품 처리, 가게에서 재고 확인, 새 기기로 옮기기.
도우미에 대한 반응: "아주 유용할 것 같다."

## 고칠 점
급한 것은 없음.

### 중요한 편
1. **"전체 물품" 타일이 전체 목록으로 가는 길로 보이지 않았다.** 상태 요약으로 읽고, 한 분류 안에서만 찾다가 이미 있는 물품을 놓침.
2. **중복을 막는 장치가 없다.** 이미 있는 정수 필터를 쓰지 않고 두 번째를 만듦. 제안: "이미 있습니다. 기존 것을 열까요?" 팝업.
3. **"나중에 알림"을 찾기 어려웠다.** "내일 사라고 알려 줘"를 원했는데 결국 약을 "다 씀"으로 처리해 알림을 잃음. 제안: 다 써서 보관함으로 갈 때 "장보기 목록에 추가" 팝업.

### 덜 중요하지만 참고
4. **미래의 시작일을 넣을 수 없다.** "필터는 다음 달에 설치할 때부터 시작"인데 개봉일은 미래가 안 됨.
5. **집 ID로 들어온 구성원은 집 이름을 못 바꿨고**, 이유가 화면에서 분명하지 않았음.
6. **도우미 데모가 헷갈렸다.** 원하지 않은 우유를 추가했고, 참여자는 글로 입력하기를 기대함. 실제 AI 연결 후에만 고칠 수 있음.

## 이후 커밋과의 대응 (12/03, Beomsoon의 재디자인)
| # | 커밋 메시지 |
|---|---|
| 1 | `fix(ui): emphasize the full inventory action on Home` |
| 2 | `fix(inventory): clarify duplicate item choices` |
| 3 | `feat(reminders): surface snooze and repurchase actions`, `feat(reminders): separate expiry snooze from repurchase reminders` |
| 4 | `feat(inventory): schedule replacement from planned installation` (`items.planned_install_on` 추가) |
| 5 | `fix(household): explain the owner-only rename rule` |
| 6 | `fix(assistant): confirm before saving demo items`, 이후 실제 AI 연결 (PR #7) |

커밋 메시지로 대응시킨 것이며, 각 수정이 참여자의 문제를 실제로 없앴는지는 2회차 테스트 결과로 봐야 합니다. 3번은 2회차에서도 다시 나왔습니다.
