---
title: 문서를 올리기 전 개인정보·비밀 값 점검표
date: 2026-12-12
author: Namheon Kim
area: team
type: guide
status: final
summary_en: A checklist of what must never appear in documents in this public repository, drawn from what the team chat actually contained.
related: [docs/architecture/configuration-and-secrets.md, docs/research/README.md]
---

# 문서를 올리기 전 개인정보·비밀 값 점검표

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

이 저장소는 공개이고 GitHub Pages로도 노출됩니다. 2026-12-12에 팀 대화 기록을 문서로 옮기면서, **대화에는 있었지만 문서에는 넣지 않은 것**을 정리했습니다. 앞으로 문서를 쓸 때도 같은 기준을 씁니다.

## 넣지 않는 것
| 종류 | 대화에 실제로 있었던 예 | 대신 |
|---|---|---|
| 이메일 주소 | 팀원의 학교·개인 메일 (Supabase 초대, 폼 편집 권한용) | 이름만 |
| 학교 계정 ID | 스터디룸 예약에 쓴 POVIS ID | 적지 않음 |
| 회의 링크 | 비밀번호가 포함된 Zoom 주소 | "Zoom" |
| 초대 링크 | Miro 보드 초대 주소 | "Miro 보드" |
| 편집 권한 링크 | Apps Script 편집 주소, Google Drive 폴더, Google Form 편집 | "팀 Drive" |
| 인터뷰 참여자 | Drive의 참여자별 폴더 이름, 연구실 동료에 대한 설명 | "참여자", 연령대 정도 |
| 사는 곳, 연구실 위치 | 건물과 호수 | 적지 않음 |
| 비밀 키 | (대화에는 없었음) | Secret 이름만 |

## 넣어도 되는 것
- 팀원 이름: 커밋 기록에 이미 공개되어 있음
- 공개 앱 주소, 저장소 주소
- `config.js`의 공개 값: 이미 저장소에 있음. 다만 문서에 굳이 다시 적지 않음
- 교수님 성(姓)과 수업에서 주신 피드백의 요지

## 애매할 때
- **그 사람이 이 문서를 보면 괜찮다고 할까?** 아니면 뺍니다.
- 인터뷰·테스트 참여자의 말은 인용하되 누구인지 알 수 없게 합니다.
- 사진은 올리지 않습니다. 화면 캡처에 다른 사람의 자료가 보일 수 있습니다.

## 올리기 전 빠른 검사
```sh
grep -rnE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' docs/      # 이메일
grep -rnE 'zoom\.us|miro\.com/welcome|script\.google\.com|drive\.google\.com|forms\.gle' docs/
grep -rnE 'sk-[A-Za-z0-9]{20,}|eyJ[A-Za-z0-9_-]{20,}' docs/          # 키처럼 보이는 것
```
아무것도 나오지 않아야 합니다. (`docs/web-push.md`의 `mailto:` 설명처럼 예시 문구는 예외)

## 이미 올라간 것을 발견하면
1. 팀에 바로 알림
2. 비밀 값이면 **교체**부터 (지워도 옛 커밋에 남음)
3. 파일에서 지우는 PR
