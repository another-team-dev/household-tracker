---
title: 첫 화면 로그인 단순화, 집 ID 설명, owner 규칙 안내
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Reconstruction from commits 233b45a, 4f3c9a3, 703136b, f700999 of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-03
related: [docs/commits/2026-12-03_233b45a_fix-household-explain-the-owner-only-rename-rule.md, docs/commits/2026-12-03_4f3c9a3_feat-ui-simplify-sign-in-and-explain-home-ids.md, docs/commits/2026-12-03_703136b_fix-ui-keep-the-home-id-help-toggle-stable-while.md, docs/commits/2026-12-03_f700999_fix-household-preserve-home-id-typed-after-signi.md]
---

# 첫 화면 로그인 단순화, 집 ID 설명, owner 규칙 안내

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`233b45a`](../commits/2026-12-03_233b45a_fix-household-explain-the-owner-only-rename-rule.md) | fix(household): explain the owner-only rename rule | 3 files changed, 14 insertions(+), 7 deletions(-) |
| [`4f3c9a3`](../commits/2026-12-03_4f3c9a3_feat-ui-simplify-sign-in-and-explain-home-ids.md) | feat(ui): simplify sign-in and explain home IDs | 7 files changed, 58 insertions(+), 32 deletions(-) |
| [`703136b`](../commits/2026-12-03_703136b_fix-ui-keep-the-home-id-help-toggle-stable-while.md) | fix(ui): keep the home ID help toggle stable while typing | 2 files changed, 6 insertions(+), 1 deletion(-) |
| [`f700999`](../commits/2026-12-03_f700999_fix-household-preserve-home-id-typed-after-signi.md) | fix(household): preserve home ID typed after signing out | 1 file changed, 4 insertions(+), 1 deletion(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `fix(household): explain the owner-only rename rule`: 새 문구 "Only the home owner can change its name."
- `feat(ui): simplify sign-in and explain home IDs` (파일 7개): Google 로고 이미지 추가. 새 문구 "Continue with Google", "Google sign-in is coming soon.", "Open with a home ID", "What is a home ID?", "Anyone with the ID can open that home…"
- `fix(ui): keep the home ID help toggle stable while typing`
- `fix(household): preserve home ID typed after signing out`

## 왜 그랬을까 (추정, 근거와 함께)
- 11/30 파일럿 5번(집 ID로 들어온 구성원이 이름을 못 바꾸는데 이유가 불분명)에 대한 답: 규칙은 그대로 두고 이유를 화면에 적음
- **Google 버튼 자리가 이 커밋에서 들어감.** 11/30에 Antonina가 넣은 "Coming soon" 표시를 정리한 것으로 보임 (11/30 커밋: "sign-in options marked Coming soon")
- "ID를 아는 사람은 누구나 그 집을 열 수 있다"는 경고 문구는 집 ID가 곧 권한이라는 구조를 사용자에게 알리는 것

## 작성자에게 물을 것
- 12/7 "Google 버튼이 비활성으로 보이지 않는다"는 지적 뒤에 무엇을 바꿨는가
- 도움말 토글의 두 번 수정은 실제 폰에서 겪은 문제였는가

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
