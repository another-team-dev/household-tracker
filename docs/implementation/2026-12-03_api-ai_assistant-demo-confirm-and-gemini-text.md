---
title: 도우미: 시연 저장 전 확인, Gemini 글 채팅
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Reconstruction from commits 648916e, 78d07b3, e7f305d of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-03
related: [docs/commits/2026-12-03_648916e_fix-assistant-confirm-before-saving-demo-items.md, docs/commits/2026-12-03_78d07b3_feat-assistant-add-opt-in-gemini-text-chat-with.md, docs/commits/2026-12-03_e7f305d_fix-app-validate-derived-dates-and-protect-activ.md]
---

# 도우미: 시연 저장 전 확인, Gemini 글 채팅

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`648916e`](../commits/2026-12-03_648916e_fix-assistant-confirm-before-saving-demo-items.md) | fix(assistant): confirm before saving demo items | 3 files changed, 17 insertions(+), 5 deletions(-) |
| [`78d07b3`](../commits/2026-12-03_78d07b3_feat-assistant-add-opt-in-gemini-text-chat-with.md) | feat(assistant): add opt-in Gemini text chat with review | 8 files changed, 205 insertions(+), 5 deletions(-) |
| [`e7f305d`](../commits/2026-12-03_e7f305d_fix-app-validate-derived-dates-and-protect-activ.md) | fix(app): validate derived dates and protect active sessions | 4 files changed, 19 insertions(+), 13 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `fix(assistant): confirm before saving demo items`: 새 문구 "Save the example to your inventory?", "Camera and microphone play prepared examples…"
- `feat(assistant): add opt-in Gemini text chat with review` (파일 8개, +205): `assistant/index.ts`, 요청 예산 마이그레이션, `docs/assistant-setup.md`가 새로 생김. 새 문구 "Daily assistant limit reached…"
- `fix(app): validate derived dates and protect active sessions`

## 왜 그랬을까 (추정, 근거와 함께)
- 첫 커밋은 11/30 파일럿 6번(시연용 도우미가 원하지 않은 우유를 추가해 헷갈림)에 대한 답: 저장 전에 묻고, 시연임을 알림
- 두 번째는 11/29 준비 문서 1번의 계획대로의 첫 구현: 키는 서버에, 로그인·집 확인, 하루 한도. "opt-in"과 "with review"는 기본은 꺼 두고, 저장 전 확인을 받는다는 뜻
- 이틀 뒤 Jihan의 POSTECH 구현과 합쳐지며 "확인 후 저장"은 "바로 저장 + 되돌리기"로, Gemini 직접 호출은 POSTECH으로 바뀜. **요청 예산 테이블과 세션·집 확인은 이 커밋의 것이 남음**

## 작성자에게 물을 것
- Jihan과 같은 기능을 따로 만들게 된 경위 (12/5 병합 충돌의 원인)
- "protect active sessions"가 막으려던 구체적인 상황

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
