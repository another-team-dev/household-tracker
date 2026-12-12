---
title: 사용성 메모 (12/7 ~ 12/8)
date: 2026-12-12
author: Namheon Kim
area: team
type: research
status: final
summary_en: Usability observations Antonina reported on 7 and 8 Dec while testing the live assistant, with the follow-up for each.
event_date: 2026-12-07
related: [docs/research/usability-findings-tracker.md, docs/bugs/2026-12-07_api-ai_shopping-list-and-lost-chat.md]
---

# 사용성 메모 (12/7 ~ 12/8)

> **기록 방식:** 소급 정리 문서입니다. 2026-12-12에 팀 카카오톡 대화 기록, Git 커밋 기록, `main` 브랜치(커밋 `c765534`) 코드를 근거로 정리했습니다. 확인이 필요한 부분은 `TO VERIFY`로 표시했습니다.

실제 AI가 공개 앱에 켜진 직후(12/6) Antonina가 직접 써 보며, 그리고 테스트 참여자에게서 받은 의견입니다.

## 12/7 오전: 도우미 동작
| 관찰 | 후속 |
|---|---|
| 도우미가 일부 한국어로 답함 → 확인해 보니 저장된 물품 이름이었음 | "이 물품을 ○○로 추가"라고 하면 그 이름으로 저장된다고 Jihan이 설명 |
| 장보기 목록에 넣었다고 답했지만 실제로는 안 들어감 | `docs/bugs/2026-12-07_api-ai_shopping-list-and-lost-chat.md`, PR #10 |
| 이름을 쓴 그대로 해 달라고 하니 장보기 목록이 아니라 물품으로 추가됨 | 같은 PR ("names as written") |
| 앱에 다시 들어오면 이전 대화가 사라짐 (Jihan도 같은 생각) | 같은 PR ("chat kept after reopening") |
| 도우미가 알림도 다뤘으면 (예: 밀린 알림 미루기) | `feat(api-ai): the assistant can snooze reminders` |

## 12/7 오후: 테스트에서 나온 것
1. 도우미가 답하면 **키보드가 열려 답이 가려짐** → `docs/bugs/2026-12-11_api-ai_keyboard-covers-the-answer.md`
2. **Google 로그인이 아직 안 되는데 버튼이 비활성으로 보이지 않음** → 현재 코드에서는 버튼이 `disabled`이고 "준비 중" 문구가 붙어 있음. 언제 바뀌었는지는 `TO VERIFY`
3. 도우미 화면 가운데 데모용 사진/음성 버튼이 남아 있을 필요 없음 → `TO VERIFY`
4. 두 번 받은 의견: **"유통기한: 24개월"이라고 적힌 제품을 어떻게 넣는지 모르겠다.** "품질유지기한" 선택지는 있지만 "24개월"을 넣을 곳이 없음 → 미해결로 보임 (`TO VERIFY`). 제조일(`manufactured_on`) 칸은 DB에 있음

## 12/8
- **푸시 알림:** 사이트가 권한을 묻지 않아서 시작이 안 된다는 지적. Beomsoon 답: 설정 → 알림 → 기기 푸시 알림을 켤 때 브라우저가 묻는다. iPhone/iPad는 홈 화면에 추가한 뒤 거기서 열어야 함.
- **알림에 "완료", "미루기" 버튼** 요청 → 당시에는 보류, 12/11 PR #17에서 "5분 뒤", "내일 오전 9시" 버튼으로 구현.
- **APK** 요청 → 보류. `docs/decisions/2026-12-08_platform_pwa-first-apk-later.md`
- 참여자 의견: "물품 추가를 누르면 도우미로 추가하는 선택지가 안 나온다. 도우미 버튼은 다른 앱의 AI처럼 대화용으로 보인다." → Antonina 제안: 물품 양식에 "도우미로 가기" 버튼을 두고 이미 채운 내용을 넘기기 → `feat(assistant): continue item forms in chat` (12/9), PR #14
