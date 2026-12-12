---
title: 11/29 준비 문서 7: 인프라와 팀 접근 권한
date: 2026-12-12
author: Namheon Kim
area: platform
type: plan
status: final
summary_en: Item 7 of the 29 Nov setup document: free-plan limits of Supabase and GitHub Pages, secrets, and the account-ownership table.
event_date: 2026-11-29
related: [docs/architecture/configuration-and-secrets.md, docs/plans/2026-11-29_platform_setup-overview.md]
---

# 11/29 준비 문서 7: 인프라와 팀 접근 권한

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 Google Drive의 자료를 읽고 정리했습니다. 참여자는 익명 번호(P-01 등)로 적었고, 이름·연락처·사진·녹취 원문은 옮기지 않았습니다. 원자료는 팀 Drive에만 있습니다.

"무료 요금제로 시험에는 충분하지만, 두 가지 한도가 우리를 놀라게 할 수 있다."

## 표 (원문 요약)
| 항목 | 한도 또는 위험 | 대응 |
|---|---|---|
| Supabase 프로젝트 일시 중지 | 무료 프로젝트는 7일간 활동이 적으면 중지. 약 일주일 전에 소유자에게 경고 메일. 대시보드에서 다시 켤 수 있음 | 시험 기간에 적어도 주 1회 앱을 쓰거나 주간 자동 핑. 유료 요금제는 중지되지 않음 |
| Supabase 무료 용량 | DB 500MB, 파일 1GB, 전송 5GB, 월 사용자 5만, 활성 프로젝트 2개 | 충분. **AI에 보낸 사진은 저장하지 않는다** |
| 무료에는 자동 백업 없음 | 백업은 유료부터 | 큰 변경 전에 자료 내보내기 |
| GitHub Pages | 앱이 `app-preview` 브랜치에서 제공되고 있음 | PR #3이 병합되면 Pages를 `main`으로 전환 |
| 비밀 값 | Supabase 비밀 키, DB 비밀번호, AI·VAPID·Google·Kakao 비밀은 GitHub나 단체 채팅에 절대 두지 않음 | Supabase Secrets에만. 소유자를 아래 표에 |
| 계정 소유자 | 외부 계정은 각각 한 사람의 것 | 누가 무엇을 소유하는지 적고, 가능하면 팀 계정 |

## 계정 소유 표 (회의에서 채우기로 한 것)
| 계정 | 소유자 | 예비 |
|---|---|---|
| GitHub 조직 | Antonina (만든 사람) | 네 명 모두 owner (12/3) |
| Supabase 프로젝트 | Antonina (만든 사람) | Beomsoon이 Owner (12/4) |
| AI 키 | Jihan (학교에서 POSTECH GenAI 키를 받음, 12/2) | |
| Google Cloud 프로젝트 (Google 로그인) | | |
| Kakao Developers 앱 | | |
| 캡차 서비스 | | |
| 메일 서비스 | | |

**2026-12-13 수정 (Antonina 확인):** 이 표는 회의에서 채우지 않았습니다. 위 세 줄은 저장소의 다른 문서에서 확인되는 것만 적었고, 나머지는 아직 만들지 않은 계정이라 빈칸입니다. 표에 없던 것: 푸시 작업은 Beomsoon이 맡아 Supabase Owner 역할을 받았고 (12/4), Android 앱의 서명 키는 Antonina가 따로 보관합니다 (저장소에 없음).

## 이후 확인되는 것
- GitHub 조직: 12/3 기준 네 명 모두 owner
- Supabase: 12/4 Beomsoon이 Developer에서 Owner로 변경됨 (푸시 설정을 위해)
- AI 키: Jihan이 학교에서 받은 POSTECH API (12/2)
- Pages 전환: PR #3이 12/2에 `main`에 들어갔고, 12/4 Beomsoon이 공유한 주소는 같은 공개 주소. 설정이 언제 바뀌었는지는 Git 기록으로 알 수 없음. `app-preview` 브랜치는 원격에 남아 있음

## 사진을 저장하지 않는다는 원칙
코드에서 확인됩니다. 사진은 브라우저에서 줄여 요청 본문에 실어 보내고, `assistant` 함수는 그것을 모델에 넘길 뿐 파일 저장소에 쓰지 않습니다. 대화 기록도 DB가 아니라 브라우저에만 있습니다.

## 발표 전에 볼 것
1. **일시 중지:** 12월 내내 테스트로 쓰였으므로 당장은 위험이 없습니다. 학기가 끝난 뒤 저장소를 평가할 때 앱이 멈춰 있을 수 있습니다. 평가가 실제 앱 접속을 포함한다면 주간 핑이나 안내가 필요합니다.
2. **백업 없음:** Google 로그인처럼 Auth 설정을 바꾸기 전에 자료를 내보내 둘 것.
3. **소유자 표:** Google Cloud 프로젝트를 만들 때 빈칸을 채울 것.

## 문서가 스스로 밝힌 한계
출처는 11/29에 연 공식 문서들이고, 일부(Kakao 개발자 포럼)는 검색 요약만 보고 전체 페이지는 보지 않았다고 적혀 있습니다.
