---
title: 문서화 방식의 선택: 웹사이트만, 브랜치 + PR, 무료 요금제 전제
date: 2026-12-12
author: Namheon Kim
area: team
type: decision
status: final
summary_en: The choices behind the documentation workflow: website-only GitHub, branch plus pull request, free-plan fallback and counting by the author header.
event_date: 2026-12-02
related: [docs/sessions/2026-12-02_team_documentation-guide.md, TEAM_GUIDE_v2.md, docs/guides/branch-and-pr-workflow.md]
---

# 문서화 방식의 선택: 웹사이트만, 브랜치 + PR, 무료 요금제 전제

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 Namheon의 Claude 대화 기록("Apps Script 권한 오류 해결" 대화)과 팀 카카오톡 대화를 근거로 정리했습니다. 대화 기록에서 직접 확인한 부분만 옮겼고, 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 배경
가이드를 만들면서 Claude가 다섯 가지를 물었고, Namheon이 정했습니다. 팀의 조건: GitHub이 처음인 팀원, 전원 무료 요금제, 마감까지 2주.

## 결정 1. GitHub은 웹사이트만
- 선택지: GitHub Desktop / 웹사이트만 / 터미널
- 결정: 웹사이트만. 계정 만들기, 초대 수락, PR의 Merge 버튼에만 사용
- 이유: 설치와 Git 명령을 배우는 시간을 없앰

## 결정 2. main에 바로 올리지 않고 브랜치 + PR
- 선택지: main에 직접 / 브랜치와 PR
- Claude의 설명: PR 방식이 충돌이 적다. 초보 팀원에게 Merge 버튼이 부담이면 직접 올리기로 바꿀 수 있다
- 결정: 브랜치 + PR
- 결과: 12/11까지 PR 25번까지 사용. 충돌은 네 번 기록됨 (`docs/guides/branch-and-pr-workflow.md`)

## 결정 3. 무료 요금제를 전제로
- 사실: 웹의 Claude Code 세션은 유료 요금제에서만 가능
- 결정: 가이드에 대안 세 가지를 모두 싣고 팀이 고르게 함
- 실제: Jihan과 Antonina의 문서는 Claude Code 세션 기록의 형태입니다(세션 로그, 커밋 메시지 형식). 누가 어떤 요금제로 돌렸는지는 `TO VERIFY`

## 결정 4. 사람별 개수는 `author:` 머리말로
- 문제: 한 사람이 세션을 대신 돌리면 Git 작성자가 모두 그 사람이 됨
- 결정: 문서 머리말의 `author`로 셈
- 실제로 쓸모가 있었던 곳: 12/3 ~ 12/7의 api-ai 커밋은 Git 작성자가 `Claude`로 남았지만 문서의 `author`는 Jihan Im

## 결정 5. 평가는 "우선 파일 개수"
- Namheon의 답: "파일 개수만 우선 봐"
- 가이드의 대응: 문서를 잘게 나눔(동작, 화면, 결정, 버그마다 하나). 동시에 **5줄 미만의 얇은 파일을 경고**하고 빈 파일, 중복, 채우기를 금지
- 긴장: 개수를 늘리려는 압력과 내용이 진짜여야 한다는 조건. 가이드는 "작은 세션을 많이, 내용은 진짜로"로 풀었습니다

## 결정하지 못한 것
- 저장소 소유: 답변 당시에는 개인 계정이었으나 실제로는 조직(`another-team-dev`)에 있고 네 명이 owner. 가이드의 "owner만 공용 파일 수정" 규칙이 누구를 가리키는지 흐려짐 → 12/5 "누구든"으로 정리
- 본문 언어: 한국어로 정했지만 Antonina는 영어 + 한국어 요약으로 씀

## 돌아보며
스타터 키트를 저장소에 올리는 단계(가이드 3.4 "주인만, 한 번")가 실행되지 않았습니다. "주인"이 분명하지 않았던 것이 원인 중 하나로 보입니다(추정). 규칙서 없이도 형식이 지켜진 것은 각 세션에 가이드를 직접 주었기 때문으로 보입니다(추정, `TO VERIFY`).
