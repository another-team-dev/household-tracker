---
title: 첫 화면과 집 ID: 로그인 "준비 중" 표시, 게스트가 돌아오는 길
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Reconstruction from commits 0e232cc, 1cd29f9, 1bab8c7 of what changed and the likely reasons, with open questions for the author.
event_date: 2026-11-30
related: [docs/commits/2026-11-30_0e232cc_first-screen-sign-in-options-marked-coming-soon.md, docs/commits/2026-11-30_1cd29f9_e2e-wait-for-the-first-screen-to-settle-after-si.md, docs/commits/2026-11-30_1bab8c7_more-show-the-home-id-itself-with-how-to-use-it.md]
---

# 첫 화면과 집 ID: 로그인 "준비 중" 표시, 게스트가 돌아오는 길

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Antonina Chibisova** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`0e232cc`](../commits/2026-11-30_0e232cc_first-screen-sign-in-options-marked-coming-soon.md) | First screen: sign-in options marked 'Coming soon'; guest home ID to come back after signing out | 6 files changed, 46 insertions(+), 16 deletions(-) |
| [`1cd29f9`](../commits/2026-11-30_1cd29f9_e2e-wait-for-the-first-screen-to-settle-after-si.md) | e2e: wait for the first screen to settle after signing out | 1 file changed, 1 insertion(+), 1 deletion(-) |
| [`1bab8c7`](../commits/2026-11-30_1bab8c7_more-show-the-home-id-itself-with-how-to-use-it.md) | More: show the home ID itself, with how to use it on a new phone | 5 files changed, 5 insertions(+), 4 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `First screen: sign-in options marked "Coming soon"; guest home ID to come back after signing out`
- `e2e: wait for the first screen to settle after signing out`
- `More: show the home ID itself, with how to use it on a new phone`
- 세 커밋 모두 11/30, 파일럿 테스트 당일

## 왜 그랬을까 (추정, 근거와 함께)
- 파일럿 과제에 "집 ID로 공유된 집 열기"와 "새 기기로 옮기기"가 있었음. 테스트를 하려면 게스트가 로그아웃 뒤 돌아올 길과 집 ID를 보여 주는 화면이 먼저 있어야 했던 것으로 읽힘
- 로그인 방법(Google 등)을 "준비 중"으로 표시한 것은 11/29 준비 문서에서 Google·Kakao·이메일을 조사한 직후. 자리는 만들어 두고 구현은 뒤로
- "집 ID 자체를 보여 준다"는 그전에는 ID가 가려져 있었거나 복사만 됐다는 뜻으로 보임

## 작성자에게 물을 것
- 파일럿 전에 넣은 것인가, 파일럿 중 발견하고 바로 고친 것인가 (커밋 시각으로 확인 가능)
- Google 로그인이 들어오면 "집 ID로 돌아오기"는 어떻게 되는가

## 작성자의 답 (Antonina, 2026-12-13)
- 파일럿 전에 넣은 것으로 기억합니다.
- Google 로그인이 들어와도 집 ID는 남습니다. Google 로그인도 지금의 게스트 로그인처럼 집 ID를 만들고, 집에는 계정으로도 ID로도 들어올 수 있게 합니다. 집 ID는 다른 사람에게 비밀번호를 알려 주지 않고 집을 공유하기 위한 것입니다. 비밀번호를 바꾸면 집 ID도 바꾸는 방식을 생각하고 있지만 아직 설계하지 않았고, 지금 계획은 로그인 방법을 하나 더하는 것뿐입니다.

## 이 문서를 고치는 법
Antonina이(가) 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
