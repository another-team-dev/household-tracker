---
title: 검토 체크리스트: 소급 문서의 확인 필요 항목
date: 2026-12-12
author: Namheon Kim
area: team
type: test
status: final
summary_en: Checklist for teammates to verify the TO VERIFY items in the 12 Dec documentation backfill, grouped by who can answer.
related: [docs/plans/2026-12-12_team_documentation-backfill.md]
---

# 검토 체크리스트: 소급 문서의 확인 필요 항목

소급 문서는 대화·커밋·코드만 보고 썼습니다. 아래는 그것만으로는 확정할 수 없었던 것들입니다. **아는 사람이 확인하고, 해당 문서의 `TO VERIFY`를 사실로 바꾸거나 지워 주세요.** 아직 아무도 확인하지 않았습니다.

## 모두
- [x] 최종 발표 날짜: 12/14인가 12/15인가 (`00-overview/timeline.md`) → 12/14 (Antonina 확인, 12/12)
- [ ] 자기 이름이 나오는 문서를 읽고 틀린 곳 알려 주기
- [x] 10/19 발표는 누가 했나 (`meetings/2026-10-17_team_persona-meeting.md`) → 네 명이 함께, 주 발표자는 Namheon (Antonina, 12/13)
- [x] 11/25 Namheon의 "Connecting to Health data" 메모의 맥락 → 발표 때 Park 교수님이 한 제안을 Namheon이 적어 둔 것 (Namheon 확인 12/12, Antonina의 수업 노트로 보완 12/13)
- [x] 수업 과제의 정확한 이름과 평가 항목 (`00-overview/project-overview.md`) → CITE405 Human-Centered Design Studio. 평가 항목 문서는 없고, 수업에서 말로 알려 준 것은 `plans/2026-12-13_team_final-presentation-and-report-requirements.md`에 정리 (Antonina, 12/13)

## Antonina
- [x] 11/25 "내 물품이 안 보인다"가 감사 R1과 같은 문제였나 (`bugs/2026-11-25_inventory_items-missing-on-presentation-day.md`) → 같은 문제 (Antonina, 12/13)
- [x] 12/2 피드백 뒤 테스트에 "대상 밖" 참여자가 포함됐나 (`research/2026-12-02_…`) → 포함됨. 일지형 테스트의 D-03, 부분적으로 D-01 (Antonina, 12/13)
- [x] 일지형 테스트 결과를 저장소에 올릴 것인가 (`research/2026-12-08_…`) → 올림: `research/2026-12-12_team_diary-study-results.md` (Antonina, 12/12). 시작일도 12/7로 수정
- [x] 2회차 9, 10, 11번과 "24개월" 입력이 처리됐나 (`research/usability-findings-tracker.md`) → 처리하지 않음. 한 사람의 의견만으로 바꾸지 않고 추가 조사 대상으로 둠: `plans/2026-12-12_team_findings-for-further-research.md` (Antonina, 12/12)
- [x] 12/7의 "가운데 데모 버튼"이 지금 없어졌나 → AI가 켜져 있으면 나오지 않음 (코드 확인, 12/13)
- [x] `feat/android-apk` 브랜치를 병합할 계획인가 → 12/12에 병합 (PR #24)

## Beomsoon
- [ ] 11/21 권한 승인이 왜 빠져 있었나 (`bugs/2026-11-21_…`)
- [ ] Google 버튼이 언제 비활성 표시로 바뀌었나
- [ ] `team guide v2` 커밋을 누가 올렸나
- [ ] `rotate_join_code`를 부르는 화면이 있나 (`api/rpc-rotate-join-code.md`)
- [ ] `notifications` 테이블을 쓰는 곳이 있나 (`data-model/notifications.md`)
- [ ] 교체 주기(`interval_days`)로 다음 날짜를 채우는 코드의 위치 (`data-model/due-date-rule.md`)
- [ ] 공개 사이트에서 `?mock`일 때 도우미 화면 (`architecture/run-modes.md`)
- [ ] 다른 팀원의 Supabase 역할 (`architecture/configuration-and-secrets.md`)

## Jihan
- [ ] 전체 한도에 걸렸을 때 개인 횟수도 올라가는가 (`api/rpc-reserve-assistant-request.md`)
- [ ] 되돌리기를 누르면 `activity_log`는 어떻게 되나 (`data-model/activity-log.md`)
- [x] `i18n.js`가 언어를 브라우저에 따로 기억하나 → 기억함 (`ht-lang`, `ht-date`), 코드에서 확인

## Beomsoon (2차 묶음에서 추가)
- [ ] `docs/implementation/2026-12-0*`의 재디자인·푸시·온보딩 문서 17개: "왜 그랬을까 (추정)"을 읽고 맞는지 확인, "작성자에게 물을 것"에 답하기
- [ ] 12/3의 작업에 쓴 도구와 프롬프트를 `docs/prompts/`, `docs/sessions/`에 남길 수 있는가
- [ ] P-05, P-06 인터뷰의 메모 (`research/interviews/p05-existing-tool.md`)

## Antonina (2차 묶음에서 추가)
- [x] `research/interviews/`의 익명 번호와 진행자가 맞는가. 14명 중 나머지 인터뷰의 자료 → P-01 ~ P-14로 정리 (PR #30, 12/13). P-11, P-12의 진행자는 Jihan (Antonina 확인, 12/13)
- [x] `research/usability-test-script/`의 과제별 결과(성공, 시간, SEQ, SUS) → 2회차: `research/2026-12-12_team_usability-session-2-results.md` (Antonina, 12/12). 파일럿은 SEQ·SUS를 받지 않음
- [x] `docs/implementation/2026-11-2*`, `2026-11-30*`의 추정 네 건 → 각 문서의 "작성자의 답"에 적음 (Antonina, 12/13)
- [x] 11/29 준비 문서의 계정 소유 표가 채워졌는가 → 회의에서 채우지 않음. 다른 문서에서 확인되는 것만 표에 적고 나머지는 빈칸으로 둠 (Antonina, 12/13)

## Jihan (2차 묶음에서 추가)
- [ ] P-04 인터뷰의 내용 (영상만 있음)

## 실제 기기에서만 알 수 있는 것
- [ ] 알림의 "5분 뒤" 버튼을 누르면 5분 뒤 푸시가 다시 오나
- [ ] 발표 수업에서 여러 명이 동시에 쓸 때 도우미 한도 (12/13에 전체 하루 600회, 사용자 30회로 올림. 실제 수업에서 확인)

## 확인하는 법
1. 문서를 열어 `TO VERIFY`를 찾는다
2. 사실을 알면 문장을 고치고 `TO VERIFY`를 지운다
3. 틀린 내용이면 고치고, 고친 사람과 날짜를 문서 끝에 한 줄 남긴다
4. 이 체크리스트의 칸에 표시한다
