---
title: findings 폴더 안내: 사용성 발견 사항 하나에 문서 하나
date: 2026-12-12
author: Namheon Kim
area: team
type: guide
status: final
summary_en: Index of the per-finding documents from the pilot, the 7-8 Dec notes and usability session 2, with status counts.
related: [docs/research/usability-findings-tracker.md, docs/research/usability-test-script/severity-scale.md]
---

# findings 폴더 안내: 사용성 발견 사항 하나에 문서 하나

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

추적표(`../usability-findings-tracker.md`)의 줄 하나하나를 문서로 풀어 쓴 것입니다. 각 문서에 관찰, 분류, 처리 상태와 근거, 배울 점이 있습니다.

## 상태 집계 (2026-12-13 수정)
| 상태 | 개수 |
|---|---|
| 처리 | 20 |
| 보류 (추가 조사) | 4 |
| 일부 | 3 |

전체 27개.

## 11/30 파일럿 사용성 테스트 (1명)
| # | 발견 | 분류 | 상태 |
|---|---|---|---|
| 1 | ["전체 물품" 타일이 목록으로 가는 길로 보이지 않음](pilot-01-all-items-tile-not-seen.md) | 중요 | 처리 |
| 2 | [이미 있는 물품을 또 만듦](pilot-02-duplicate-item-created.md) | 중요 | 처리 |
| 3 | ["나중에 알림"을 찾기 어려움 (파일럿)](pilot-03-remind-later-not-found-pilot.md) | 중요 | 일부 |
| 4 | [미래의 시작일을 넣을 수 없음](pilot-04-future-start-date-not-possible.md) | 참고 | 처리 |
| 5 | [집 ID로 들어온 사람이 집 이름을 못 바꿈](pilot-05-member-cannot-rename-home.md) | 참고 | 처리 |
| 6 | [시연용 도우미가 헷갈림](pilot-06-assistant-demo-confusing.md) | 참고 | 처리 |

## 12/7 ~ 12/8 사용성 메모
| # | 발견 | 분류 | 상태 |
|---|---|---|---|
| 1 | [도우미가 장보기에 넣었다고 답했지만 안 들어감](notes-01-assistant-said-added-but-did-not.md) | 중요 | 처리 |
| 2 | [앱에 다시 들어오면 대화가 사라짐](notes-02-chat-lost-after-reopen.md) | 중요 | 처리 |
| 3 | [도우미가 알림도 다뤘으면](notes-03-assistant-should-manage-reminders.md) | 제안 | 처리 |
| 4 | [도우미가 답하면 키보드가 열려 답이 가려짐](notes-04-keyboard-covers-answer.md) | 중요 | 처리 |
| 5 | [Google 로그인이 안 되는데 버튼이 비활성으로 보이지 않음](notes-05-google-button-not-looking-disabled.md) | 작음 | 일부 |
| 6 | [도우미 화면 가운데 시연용 버튼이 남아 있음](notes-06-demo-buttons-left-in-assistant.md) | 작음 | 처리 |
| 7 | ["유통기한: 24개월"을 넣을 방법이 없음](notes-07-shelf-life-in-months.md) | 중요 | 보류 (추가 조사) |
| 8 | ["물품 추가"를 누르면 도우미로 추가하는 선택지가 없음](notes-08-add-item-does-not-offer-assistant.md) | 중요 | 처리 |

## 12/10 사용성 테스트 2회차
| # | 발견 | 분류 | 상태 |
|---|---|---|---|
| 1 | [Android Chrome에서 사진 추가가 갤러리만 열고 카메라가 없음](session2-01-chrome-camera-gallery-only.md) | 급함 | 처리 |
| 2 | [푸시 켜기를 찾기 어려움](session2-02-push-switch-hard-to-find.md) | 중요 | 처리 |
| 3 | ["나중에 알림"을 또 못 찾음](session2-03-remind-later-not-found-again.md) | 중요 | 처리 |
| 4 | [두 번째 기기용 집 ID를 찾기 어려움](session2-04-home-id-hard-to-find.md) | 중요 | 처리 |
| 5 | [도우미가 앱을 모름](session2-05-assistant-does-not-know-the-app.md) | 중요 | 처리 |
| 6 | [날짜 칸이 헷갈림](session2-06-date-fields-confusing.md) | 중요 | 일부 |
| 7 | [과거 날짜에 경고가 없음](session2-07-no-warning-for-past-date.md) | 중요 | 처리 |
| 8 | [음성 입력이 쉼에서 끊기고 녹음 표시가 없음](session2-08-voice-cuts-off-at-pause.md) | 중요 | 처리 |
| 9 | [(i) 도움말을 못 봄](session2-09-info-hints-not-noticed.md) | 작음 | 보류 (추가 조사) |
| 10 | ["1개 사용"과 "다 씀"의 차이가 불분명](session2-10-used-one-versus-used-up.md) | 작음 | 보류 (추가 조사) |
| 11 | ["알림 변경"에 저장 버튼이 없어 불안](session2-11-no-save-button-in-reminders.md) | 작음 | 보류 (추가 조사) |
| 12 | [장보기 목록에서 알림 시각을 바꿀 수 없음](session2-12-shopping-reminder-time-fixed.md) | 작음 | 처리 |
| 13 | [전반적으로 온보딩이 필요](session2-13-onboarding-needed.md) | 작음 | 처리 |

## 읽는 법
- "보류 (추가 조사)"는 한 사람의 관찰이라 바로 고치지 않고 더 많은 사용자로 확인하기로 한 것입니다 (`docs/plans/2026-12-12_team_findings-for-further-research.md`). 2026-12-13에 Antonina의 답으로 "미확인" 여섯 가지를 정리했습니다.
- 두 세션에서 연달아 나온 것은 "나중에 알림" 하나입니다 (`pilot-03`, `session2-03`).
- 새 발견이 나오면 여기에 파일을 하나 추가하고 추적표에도 한 줄을 더합니다.
