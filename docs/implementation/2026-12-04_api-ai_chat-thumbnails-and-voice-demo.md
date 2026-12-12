---
title: 도우미 대화: 사진 썸네일, 음성 표시, 화면 안에서 시작하는 음성 시연
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Reconstruction from commits da17764, 2c631e1 of what changed and the likely reasons, with open questions for the author.
event_date: 2026-12-04
related: [docs/commits/2026-12-04_da17764_feat-chat-show-photo-thumbnails-and-voice-marker.md, docs/commits/2026-12-04_2c631e1_fix-chat-start-the-voice-demo-inline.md]
---

# 도우미 대화: 사진 썸네일, 음성 표시, 화면 안에서 시작하는 음성 시연

> **기록 방식:** 이 변경에는 당시의 과정 문서가 없습니다. 2026-12-12에 **커밋 기록과 diff만 보고 재구성**했습니다. "무엇이 바뀌었나"는 기록 그대로이고, "왜"에 해당하는 부분은 커밋 메시지·팀 대화·사용성 테스트 기록과 맞춰 본 **추정**이며 그렇게 표시했습니다. 작성자 본인의 확인이 필요합니다.

작성자: **Beomsoon Park** (커밋 기록). 이 문서는 Namheon이 기록만 보고 썼습니다.

## 해당 커밋
| 커밋 | 메시지 | 크기 |
|---|---|---|
| [`da17764`](../commits/2026-12-04_da17764_feat-chat-show-photo-thumbnails-and-voice-marker.md) | feat(chat): show photo thumbnails and voice markers in history | 5 files changed, 22 insertions(+), 5 deletions(-) |
| [`2c631e1`](../commits/2026-12-04_2c631e1_fix-chat-start-the-voice-demo-inline.md) | fix(chat): start the voice demo inline | 6 files changed, 60 insertions(+), 19 deletions(-) |

## 무엇이 바뀌었나 (기록 그대로)
- `feat(chat): show photo thumbnails and voice markers in history`: 시연용 우유 사진 파일 추가
- `fix(chat): start the voice demo inline` (파일 6개, +60/-19): 새 문구 "I heard that you opened the milk today…"

## 왜 그랬을까 (추정, 근거와 함께)
- 11/19 Antonina의 제안(프로토타입 때): "음성 받아쓰기임이 드러나는 아이콘과 함께 글을 보여 주자"와 같은 방향
- 12/4 Antonina의 말: 사진 표시는 "원래 있었는데 Google Script에서 옮기며 사라진 것". 이 커밋이 그것을 되살린 것으로 읽힘
- 같은 시기 Jihan도 자기 브랜치에서 "사진을 말풍선에 표시"를 만들고 있었음 (12/5 요약). 12/5 병합 때 Beomsoon이 "사진 첨부 미리보기, 말풍선의 사진, Heard as 줄을 검토하겠다"고 한 것이 이 겹침 때문

## 작성자에게 물을 것
- 병합 뒤 어느 쪽의 구현이 남았는가
- 시연용 사진은 실제 AI가 켜진 지금도 쓰이는가 (`SHELL` 캐시 목록에는 있음)

## 이 문서를 고치는 법
Beomsoon이 위 "추정"을 읽고 맞으면 "추정"을 지우고, 틀리면 실제 이유로 바꿔 주세요. 사실 부분은 각 커밋 문서와 같습니다.
