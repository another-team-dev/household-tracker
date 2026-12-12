---
title: 온보딩: 새 게스트에게 네 단계 안내
date: 2026-12-12
author: Namheon Kim
area: design
type: implementation
status: final
summary_en: Reconstruction from commits 01db78e, 4760391 of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-11
related: [docs/commits/2026-12-11_01db78e_feat-onboarding-guide-new-guests-through-the-app.md, docs/commits/2026-12-11_4760391_feat-onboarding-highlight-ai-chat-photos-and-voi.md]
---

# 온보딩: 새 게스트에게 네 단계 안내

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`01db78e`](../commits/2026-12-11_01db78e_feat-onboarding-guide-new-guests-through-the-app.md) | feat(onboarding): guide new guests through the app | 7 files changed, 209 insertions(+), 10 deletions(-) |
| [`4760391`](../commits/2026-12-11_4760391_feat-onboarding-highlight-ai-chat-photos-and-voi.md) | feat(onboarding): highlight AI chat, photos, and voice | 5 files changed, 33 insertions(+), 15 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `feat(onboarding): guide new guests through the app` (파일 7개, +209/-10)
- `feat(onboarding): highlight AI chat, photos, and voice` (같은 날, +33/-15): 2단계 제목이 "Add an item with Assistant"에서 "Chat with AI to add items"로 바뀌고 예시 대화("Add 2 cartons of milk." → "I added 2 cartons of milk.")가 들어감
- 네 단계: 집, 도우미로 추가, 장보기, 알림. 진행 단계를 브라우저에 기억, 건너뛰기 가능

## 왜 그랬을까 (추정, 근거와 함께)
- 11/30 분담 2번의 두 번째 항목("첫 사용자 온보딩"), 그리고 2회차 13번("온보딩이 전반적으로 필요하다, 참여자 본인의 말")
- 같은 날 두 번째 커밋이 AI를 더 앞세운 것은, 2회차 5번과 12/8 의견("도우미가 무엇을 하는지 모른다, 대화용으로 보인다")에 대한 답으로 읽힘
- 12/11 채팅: Antonina "건너뛰거나 나중에 다시 볼 수 있나? 지금 앱과 화면이 얼마나 비슷한가?" → 건너뛰기는 있음

## 작성자에게 물을 것
- 나중에 다시 보는 방법이 있는가
- 푸시 켜기 안내가 온보딩에 있는가 (2회차 2번의 참여자 제안: 첫 실행 때 알림 안내)
- 채팅에서는 Jihan에게 온보딩 진행을 물었는데 커밋은 Beomsoon. 누가 맡았는지 (`TO VERIFY`)

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
