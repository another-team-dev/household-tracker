---
title: 물품 양식에서 도우미로 넘어가기
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Reconstruction from commits ed35e7b of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-09
related: [docs/commits/2026-12-09_ed35e7b_feat-assistant-continue-item-forms-in-chat.md]
---

# 물품 양식에서 도우미로 넘어가기

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`ed35e7b`](../commits/2026-12-09_ed35e7b_feat-assistant-continue-item-forms-in-chat.md) | feat(assistant): continue item forms in chat | 6 files changed, 112 insertions(+), 3 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `feat(assistant): continue item forms in chat` (파일 6개, +112/-3)
- 새 문구: "Add with Assistant", "Add an item to my inventory.", "Update the existing item “{name}”.", "I updated this item."
- `app.js`의 `itemAssistantDraft`, `S.itemHandoff`

## 왜 그랬을까 (추정, 근거와 함께)
- 12/8 참여자 의견과 Antonina의 제안에 **하루 만에** 대응: "물품 추가를 누르면 도우미로 추가하는 선택지가 안 나온다. 양식에 '도우미로 가기' 버튼을 두고 이미 채운 내용을 넘기자"
- 수정 양식에서 넘어온 경우 도우미가 **그 물품만** 고치도록 제한(`askAI`의 `editId` 처리). 다른 것을 건드리면 "이 양식을 쓰세요"로 답함

## 작성자에게 물을 것
- 12/11 PR #14(Antonina, "양식과 홈에서 도우미가 사진·음성으로 추가한다고 알림")와의 역할 나눔
- 양식에 채운 값이 도우미에게 어떤 문장으로 전달되는가

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
