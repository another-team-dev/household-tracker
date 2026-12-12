---
title: 세션 기록: 팀 문서화 가이드 v1 → v2 (Claude 대화)
date: 2026-12-12
author: Namheon Kim
area: team
type: session
status: final
summary_en: Session log of how the team documentation guide evolved from a manual first version to the Claude Code auto-docs v2, what was tested and what stayed unverified.
event_date: 2026-12-02
related: [docs/prompts/2026-12-02_team_documentation-guide.md, TEAM_GUIDE_v2.md, docs/decisions/2026-12-02_team_documentation-workflow-choices.md]
---

# 세션 기록: 팀 문서화 가이드 v1 → v2 (Claude 대화)

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 Namheon의 Claude 대화 기록("Apps Script 권한 오류 해결" 대화)과 팀 카카오톡 대화를 근거로 정리했습니다. 대화 기록에서 직접 확인한 부분만 옮겼고, 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

## 목표
팀 네 명이 AI와 일한 과정을 md 파일로 GitHub에 남기는 방법을 만든다.

## 1차: `TEAM_GUIDE_Claude_to_GitHub_Markdown.md`
영어 PART A + 한국어 PART B.
- GitHub 처음 쓰는 사람용 설정. 세 가지 방법: GitHub Desktop(추천), 웹사이트만, Claude Code가 Git 실행
- 충돌을 피하려고 "각자 자기 폴더에만 쓰기"
- 템플릿 10종: 프롬프트 기록, 세션 로그, 계획, 결정, 구현 노트, API 명세, 버그, 테스트, 회의록, 일일 로그
- 세션 끝에 붙여 넣는 "마무리 프롬프트", `CLAUDE.md` 규칙 파일
- 문서 아이디어 40종, Git 치트시트, 오류 표, 개수 세는 법
- Claude가 밝힌 한계: "파일 내용은 작성만 했고, 실제 GitHub 연동과 올리기는 직접 해 보지 못했다"

## 수정 요청
웹사이트만 사용, Git은 Claude Code가, **개발하면 문서가 자동으로** 남게. 이 부분이 반영되지 않았다는 지적.

## 2차: `TEAM_GUIDE_v2_ClaudeCode_AutoDocs.md`
Claude가 먼저 Claude Code 웹 버전의 GitHub 연동 방식을 확인한 뒤 다시 씀.
- 뺀 것: GitHub Desktop, 웹에서 파일 직접 만들기
- 자동 문서화 세 겹
  1. `CLAUDE.md`: 작업마다 쓸 문서를 정한 규칙서
  2. Stop 훅 `require_docs.py`: 코드가 바뀌었는데 세션 로그가 없으면 끝내지 못하게
  3. `/wrapup` 명령
- 유지: 파일 이름 규칙, 폴더 구조, 템플릿, 네 영역, 비밀 정보 금지

## 요금제 문제로 다시 수정
답변 "무료 요금제, 브랜치와 PR, 개수만" → 문제 발견: **무료 요금제는 웹의 Claude Code 세션을 시작할 수 없다.** 12번 섹션 추가:
1. 유료 계정 한 명이 세션을 대신 돌림 (추천)
2. 무료 대안: 일반 대화에서 md를 만들어 내려받고 github.com에서 브랜치 → Upload files → PR
3. 평가 기간에 각자 한 달 구독

2번은 앞서 빼기로 한 "웹에서 올리기"를 다시 쓰는 것. Claude: "무료 요금제에서는 이것밖에 길이 없어서 예외로 넣었다."

## 시험한 것
- Stop 훅: 임시 저장소에서 **7개 경우 모두 통과.** 도중에 새 폴더 안의 파일이 하나로 뭉쳐 보이는 버그를 찾아 고침
- `count_docs.py`: 동작 확인. 가이드에 실린 코드가 시험한 파일과 **완전히 같은지** 스크립트로 대조
- PART C를 대화 안의 임시 저장소에서 실행: `platform` 영역으로 md 27개 생성, 훅 통과. **올리기(push)는 할 수 없었음**

## 시험에서 나온 발견
- 폴더별 README에 머리말이 없음
- `.claude/` 아래 파일은 개수에서 빠짐
- 얇은 파일 기준을 8줄에서 5줄로 조정

## 확인하지 못한 것 (Claude가 명시)
- 실제 클라우드 세션에서 훅이 로드되는지
- 실제 GitHub 연동

## 결과
- 12/2 10:36 팀 채팅에 공유, 같은 날 main에 `TEAM_GUIDE_v2.md`
- 이후 Jihan과 Antonina의 문서가 이 형식을 따름
- 스타터 키트(`CLAUDE.md`, 훅, 스크립트)는 저장소에 들어가지 않음

## 남은 일
- 지금 구조(`app/`, `supabase/`)에 맞는 `CLAUDE.md`를 올릴지 결정
- owner 역할 정리: 조직이 만들어지며 "개인 계정" 전제가 바뀜

## Claude가 덧붙인 제안 (채택하지 않음)
- 사람별 주간 md 개수를 적는 진행표
- 매일 밤 그날 병합된 코드를 읽고 빠진 문서를 채우는 자동 세션
