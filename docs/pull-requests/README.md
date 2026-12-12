---
title: pull-requests 폴더 안내와 전체 목록
date: 2026-12-12
author: Namheon Kim
area: team
type: guide
status: final
summary_en: Index of the per-pull-request fact sheets generated from the merge commits on main.
related: [docs/commits/README.md, docs/guides/branch-and-pr-workflow.md]
---

# pull-requests 폴더 안내와 전체 목록

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

`main`에 병합 커밋으로 남은 PR 하나에 문서 하나입니다.

| PR | 브랜치 | 병합일 | 커밋 | 배경 |
|---|---|---|---|---|
| [#1](pr-01.md) | `supabase-schema` | 2026-11-25 | 1 |  |
| [#2](pr-02.md) | `audit-live-test` | 2026-11-25 | 1 |  |
| [#4](pr-04.md) | `docs/team-guide-v2` | 2026-12-02 | 1 |  |
| [#5](pr-05.md) | `feat/web-push-release` | 2026-12-04 | 2 | 11/30 회의 뒤 추가된 일 (푸시 알림) |
| [#6](pr-06.md) | `feat/app-redesign` | 2026-12-04 | 31 | 11/30 분담 2번 (UI 디자인), 11/30 파일럿 테스트 발견 |
| [#7](pr-07.md) | `feat/ai-api` | 2026-12-06 | 8 | 11/30 분담 3번 (실제 AI 연결) |
| [#8](pr-08.md) | `feat/ai-live` | 2026-12-06 | 1 | 12/5 ~ 12/6 사용성 테스트를 위해 AI 켜기 |
| [#9](pr-09.md) | `fix/ai-provider-errors` | 2026-12-06 | 1 | 12/6 한도 메시지 |
| [#10](pr-10.md) | `fix/ai-shopping-and-chat` | 2026-12-07 | 2 | 12/7 메모 (장보기 목록에 안 들어감, 대화가 사라짐) |
| [#11](pr-11.md) | `fix/camera-chrome` | 2026-12-11 | 3 | 사용성 테스트 2회차 1번 (Chrome에서 카메라 선택 없음) |
| [#12](pr-12.md) | `fix/voice-longer` | 2026-12-11 | 3 | 2회차 8번 (음성이 쉼에서 끊김, 녹음 표시 없음) |
| [#13](pr-13.md) | `feat/push-shortcut` | 2026-12-11 | 2 | 2회차 2번 (푸시 켜기를 찾기 어려움) |
| [#14](pr-14.md) | `feat/ai-add-entry` | 2026-12-11 | 2 | 12/8 참여자 의견 (물품 추가에서 도우미가 안 보임) |
| [#15](pr-15.md) | `feat/ai-app-guide` | 2026-12-11 | 2 | 2회차 4번, 5번 (집 ID 위치, 도우미가 앱을 모름) |
| [#16](pr-16.md) | `feat/multi-photo` | 2026-12-11 | 3 | 12/11 요청 목록 3번 (사진 여러 장) |
| [#17](pr-17.md) | `feat/notification-actions` | 2026-12-11 | 2 | 2회차 3번 ("나중에 알림"을 찾지 못함) |
| [#18](pr-18.md) | `docs/android-apk-plan` | 2026-12-11 | 3 | 12/8, 12/11 APK 요청 |
| [#19](pr-19.md) | `docs/2026-12-11-usability-fixes-session` | 2026-12-11 | 2 |  |
| [#20](pr-20.md) | `feat/shopping-reminder-time` | 2026-12-11 | 2 | 2회차 12번 (장보기 알림 시각 변경 불가) |
| [#21](pr-21.md) | `feat/ai-more-actions` | 2026-12-11 | 3 |  |
| [#22](pr-22.md) | `fix/live-test-bugs` | 2026-12-11 | 2 | 2회차 6번, 7번 (예상 기한 표시, 과거 날짜 경고) |
| [#23](pr-23.md) | `feat/ai-cross-off-shopping` | 2026-12-11 | 1 |  |
| [#25](pr-25.md) | `fix/assistant-composer` | 2026-12-11 | 1 | 12/7 메모 (키보드가 답을 가림) |
| [#26](pr-26.md) | `docs/2026-12-12-namheon-backfill` | 2026-12-12 | 2 | 12/12 문서 소급 정리 (Namheon) |

## 여기에 없는 PR
- #3 (`feat: add the Supabase web app`)은 하나의 커밋으로 합쳐져(squash) 들어가 병합 커밋이 없습니다. 커밋 문서에 있습니다.
- 번호가 비는 PR(#1, #2, #4, #24 등)은 main의 병합 기록에 없습니다. 닫혔거나 다른 방식으로 처리된 것으로 보이며 Git 기록만으로는 알 수 없습니다.

## 읽는 법
각 문서의 "이어진 배경"은 사용성 테스트 발견이나 회의 결정 중 이 PR과 대응되는 것을 `docs/research/usability-findings-tracker.md`에서 옮긴 것입니다.
