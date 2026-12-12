---
title: 사용성 발견 사항 추적표
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Tracker linking each usability finding (pilot, 7-8 Dec notes, session 2) to the pull request or commit that addressed it.
related: [docs/research/2026-11-30_team_pilot-usability-test.md, docs/research/2026-12-07_team_usability-notes.md, docs/research/2026-12-10_team_usability-session-2.md]
---

# 사용성 발견 사항 추적표

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

발견 → 수정의 연결을 한눈에 보기 위한 표입니다. "처리"는 main에 병합된 PR이나 커밋이 있다는 뜻이고, **실제 기기에서 문제가 사라졌는지 확인했다는 뜻은 아닙니다.**

## 2회차 (12/10)
| # | 발견 | 처리 | 근거 |
|---|---|---|---|
| 1 | Chrome에서 카메라 선택 없음 | 처리 | PR #11 `fix/camera-chrome` |
| 2 | 푸시 켜기를 못 찾음 | 처리 | PR #13 `feat/push-shortcut` (알림 화면에 상태와 "켜기") |
| 3 | "나중에 알림"을 못 찾음 | 처리 | PR #17 `feat/notification-actions` (알림의 버튼) |
| 4 | 집 ID를 못 찾음 | 처리 | PR #15 `feat/ai-app-guide` (도우미가 위치를 안내) |
| 5 | 도우미가 앱을 모름 | 처리 | PR #15 |
| 6 | 날짜 칸 혼동, 예상 기한 표시 | 일부 | PR #22: "오늘 개봉" 뒤 실제 기한 표시. 칸 이름 혼동은 `TO VERIFY` |
| 7 | 과거 날짜 경고 없음 | 처리 | PR #22 `fix/live-test-bugs` (과거 날짜 안내 문구) |
| 8 | 음성이 끊김, 녹음 표시 없음 | 처리 | PR #12 `fix/voice-longer`, PR #25 |
| 9 | (i) 도움말이 안 보임 | 보류 (추가 조사) | 코드 변경 없음. 한 명의 관찰 → `plans/2026-12-12_team_findings-for-further-research.md` |
| 10 | "1개 사용" / "다 씀" 혼동 | 보류 (추가 조사) | 코드 변경 없음. 같은 문서 |
| 11 | "알림 변경"에 저장 버튼 없음 | 보류 (추가 조사) | 코드 변경 없음. 같은 문서 |
| 12 | 장보기 알림 시간 변경 불가 | 처리 | PR #20 `feat/shopping-reminder-time` |
| 13 | 온보딩 필요 | 처리 | `feat(onboarding): guide new guests through the app` (Beomsoon, 12/11) |

## 12/11 요청 목록
| 요청 | 처리 | 근거 |
|---|---|---|
| 음성: 쉼에서 멈추지 않기 + 녹음 표시 | 처리 | PR #12 |
| 사진 여러 장 | 처리 | PR #16 `feat/multi-photo` (최대 4장) |
| APK | 계획만 | PR #18 (계획 문서). `feat/android-apk` 브랜치는 main에 병합 안 됨 |
| 알림 화면에서 푸시 켜기 | 처리 | PR #13 |
| 도우미에게 앱 가르치기 | 처리 | PR #15 |
| 도우미로 추가 가능함을 표시 | 처리 | PR #14 `feat/ai-add-entry` |

## 12/7 ~ 12/8 메모
| 발견 | 처리 | 근거 |
|---|---|---|
| 장보기 목록에 안 들어감, 대화가 사라짐 | 처리 | PR #10 |
| 키보드가 답을 가림 | 처리 | PR #25 `fix/assistant-composer` |
| "유통기한 24개월" 입력 방법 | 보류 (추가 조사) | 코드 변경 없음 (제조일 칸만 있음). 일지형 테스트에서도 1명이 언급 → 같은 문서 |
| 양식에서 도우미로 넘어가기 | 처리 | `feat(assistant): continue item forms in chat` (12/9), PR #14 |

## 파일럿 (11/30)
`2026-11-30_team_pilot-usability-test.md`의 대응 표를 보세요. 여섯 가지 모두 12/3 재디자인 커밋에 대응하는 항목이 있습니다.

## 남은 일
"보류 (추가 조사)" 네 가지는 고치지 않기로 했습니다 (Antonina, 2026-12-12: 한 사람의 말만으로 바꾸지 않고 더 많은 사용자로 확인한 뒤 결정). 목록과 확인 방법은 `docs/plans/2026-12-12_team_findings-for-further-research.md`에 있고, 최종 발표의 "앞으로의 개선 방향" 후보입니다.

과제별 결과(성공, 시간, SEQ, SUS): `docs/research/2026-12-12_team_usability-session-2-results.md`. 일지형 테스트 결과: `docs/research/2026-12-12_team_diary-study-results.md`.
