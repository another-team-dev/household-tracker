---
title: 문서 작성 규칙 (실전 요약)
date: 2026-12-12
author: Namheon Kim
area: team
type: guide
status: final
summary_en: The documentation conventions actually in use in this repository: header, file names, languages, areas and how retrospective documents are marked.
related: [TEAM_GUIDE_v2.md, docs/README.md]
---

# 문서 작성 규칙 (실전 요약)

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

`TEAM_GUIDE_v2.md`의 규칙과, 2026-12-11까지 실제로 쌓인 문서 75개에서 굳어진 관행을 합쳐 정리했습니다.

## 머리말 (모든 .md 파일의 맨 위)
```
---
title: 짧고 분명한 제목
date: YYYY-MM-DD
author: 이름
area: platform | inventory | api-ai | design | team
type: prompt | plan | decision | session | implementation | bug | test | api | meeting | research | guide
status: draft | final
summary_en: 영어 한 문장
related: [관련 파일 경로]
---
```
- `author`는 **그 문서를 쓴 사람**. 일을 한 사람이 다르면 본문에 밝힙니다.
- `area`의 `team`은 2026-12-12에 추가했습니다(조사, 회의처럼 네 영역에 걸친 문서용).
- 소급 문서에는 `event_date: YYYY-MM-DD`(실제 일이 있었던 날)를 더합니다.

## 파일 이름
`YYYY-MM-DD_영역_짧은-주제.md`. 영어 소문자, 숫자, 하이픈. 같은 이름이 있으면 남의 파일을 덮어쓰지 말고 `-2`를 붙입니다.
날짜가 의미 없는 문서(테이블 설명, 구조 설명)는 주제만으로 이름을 짓습니다.

## 언어
- 가이드: 본문은 한국어, 기술 용어는 영어 그대로
- 실제: Jihan의 문서는 한국어. Antonina의 문서는 영어 본문 + 맨 위 **한국어 요약** 한 단락 (본인이 한국어를 쓰지 않아서. 12/11 세션 기록에 "팀이 받아들일지 정해 달라"고 적혀 있음)
- 이 요약 방식은 그대로 인정하는 것을 제안합니다. 읽는 사람에게 필요한 것은 내용이지 언어의 통일이 아닙니다.

## 내용
- **사실만.** 대화, 커밋, 코드에 근거가 없으면 쓰지 않습니다.
- 불확실하면 `TO VERIFY`.
- 돌리지 않은 테스트를 "통과"라고 쓰지 않습니다. 12/11 세션 기록의 "Not run" 목록이 좋은 예입니다.
- 의미 있는 내용 5줄 이상. 빈 파일, 중복 파일, 채우기용 파일을 만들지 않습니다.
- 큰 문서 하나보다 **작은 문서 여러 개**: 결정 하나, 버그 하나, 테이블 하나, 동작 하나에 파일 하나.

## 문서 종류와 폴더
| type | 폴더 | 언제 |
|---|---|---|
| prompt | `docs/prompts` | 작업을 시작할 때: 요청 원문 |
| plan | `docs/plans` | 작은 수정보다 큰 일 |
| decision | `docs/decisions` | 결정마다: 배경, 선택지, 결정, 결과 |
| bug | `docs/bugs` | 오류마다: 증상, 원인(확인/추정 구분), 수정, 확인 방법 |
| implementation | `docs/implementation` | 기능·수정마다 |
| test | `docs/tests` | 사람이 확인할 체크리스트 |
| session | `docs/sessions` | Claude 세션이 끝날 때 |
| api | `docs/api`, `docs/data-model` | 동작·테이블 하나에 하나 |
| meeting | `docs/meetings` | 회의 |
| research | `docs/research` | 조사, 테스트, 피드백 |
| guide | `docs/guides`, `docs/00-overview`, `docs/architecture` | 안내와 설명 |

## 소급 문서
일이 끝난 뒤에 쓰는 문서는 숨기지 않고 표시합니다.
1. `date`는 쓴 날, `event_date`는 일이 있었던 날
2. 본문 첫머리에 근거(대화 기록, 커밋, 코드)를 밝힘
3. 기억에 의존한 부분, 추정은 그렇다고 적음

## 커밋 메시지
`종류(영역): 내용`. 예: `docs(api-ai): …`, `feat(platform): …`, `fix(inventory): …`. 코드와 문서는 따로 커밋합니다.

## 개수 세기
가이드의 `scripts/count_docs.py`는 2026-12-12 기준 저장소에 **아직 없습니다**(가이드 본문에만 있음). 대신:
```sh
git ls-files '*.md' | wc -l
grep -h '^author:' -r docs | sort | uniq -c
```
