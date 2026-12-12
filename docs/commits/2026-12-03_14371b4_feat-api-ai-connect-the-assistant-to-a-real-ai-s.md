---
title: 커밋 14371b4: feat(api-ai): connect the assistant to a real AI service (photo, voice
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit 14371b4 (2026-12-03): feat(api-ai): connect the assistant to a real AI service (photo, voice, text)
event_date: 2026-12-03
related: [docs/commits/README.md, docs/pull-requests/pr-07.md]
---

# 커밋 14371b4: feat(api-ai): connect the assistant to a real AI service (photo, voice

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `14371b4` (41번째 / 전체 98개) |
| 날짜 | 2026-12-03 |
| 작성자 | Claude Code 세션 (커밋 작성자 이름이 Claude로 남음) |
| 종류 | `feat`, 범위 `api-ai` |
| 크기 | 파일 19개, +930줄 / -61줄 |
| 들어간 PR | #7 |

## 커밋 메시지 (원문)
```
feat(api-ai): connect the assistant to a real AI service (photo, voice, text)

- supabase/functions/assistant: server function (runs locally with Deno now,
  deployable as a Supabase Edge Function later). Reads the AI key from the
  environment, calls an OpenAI-compatible API (POSTECH GenAI by default),
  and checks every field of the answer before returning it.
- app: the assistant screen keeps its layout; camera, microphone and the
  text box now call the assistant instead of playing the demo. Results are
  saved at once and can be undone.
- .env.example (no key), tests for the server logic, E2E tests for the
  real flow, and documents under docs/.
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `.env.example` | 새 파일 | 8 | 0 |
| `.gitignore` | 수정 | 2 | 0 |
| `app/js/api.js` | 수정 | 21 | 1 |
| `app/js/app.js` | 수정 | 120 | 46 |
| `app/js/config.js` | 수정 | 7 | 0 |
| `app/js/i18n.js` | 수정 | 8 | 7 |
| `app/styles.css` | 수정 | 1 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `docs/api/assistant.md` | 새 파일 | 61 | 0 |
| `docs/decisions/2026-12-03_api-ai_key-on-server-side.md` | 새 파일 | 30 | 0 |
| `docs/decisions/2026-12-03_api-ai_postech-openai-compatible.md` | 새 파일 | 35 | 0 |
| `docs/guides/2026-12-03_api-ai_local-assistant-setup.md` | 새 파일 | 85 | 0 |
| `docs/implementation/2026-12-03_api-ai_photo-voice-assistant.md` | 새 파일 | 48 | 0 |
| `docs/sessions/2026-12-03_api-ai_assistant.md` | 새 파일 | 42 | 0 |
| `docs/tests/2026-12-03_api-ai_assistant-checklist.md` | 새 파일 | 35 | 0 |
| `supabase/functions/assistant/index.ts` | 새 파일 | 45 | 0 |
| `supabase/functions/assistant/logic.js` | 새 파일 | 206 | 0 |
| `tests/assistant_logic.test.mjs` | 새 파일 | 127 | 0 |
| `tests/e2e.py` | 수정 | 48 | 6 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `DEFAULT_LAYOUT`, `vAlerts`, `A`
- `app/js/api.js`: `supabaseApi`, `mockApi`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `aiNote` | Tell the assistant by photo, voice or text. What it finds is saved at once; tap Undo if so | 사진·음성·글로 알려 주면 도우미가 바로 기록해요. 잘못됐으면 되돌리기를 누르세요. |
| `addByPhoto` | Add by photo | 사진으로 추가 |
| `photoTag` | Photo | 사진 |
| `aiLocalDown` | The assistant server on this computer is not running. Start it with Deno (see the setup gu | 이 컴퓨터의 도우미 서버가 꺼져 있어요. Deno로 실행한 뒤(설정 안내 참고) 다시 시도해 주세요. |
| `aiFailed` | The assistant could not answer. | 도우미가 답하지 못했어요. |
| `voiceUnsupported` | This browser cannot listen. Use the microphone key on your phone keyboard, or open the app | 이 브라우저는 음성 인식을 지원하지 않아요. 휴대폰 키보드의 마이크 버튼을 쓰거나 Chrome에서 열어 주세요. |
| `chatUndone` | Undone. What I added is removed again, and what I changed is back as it was. | 되돌렸어요. 추가한 것은 다시 빼고, 바꾼 것은 원래대로 돌려놨어요. |
| `typing` | Assistant is typing | 도우미가 입력 중 |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 문서가 함께 들어갔습니다: `docs/api/assistant.md`, `docs/decisions/2026-12-03_api-ai_key-on-server-side.md`, `docs/decisions/2026-12-03_api-ai_postech-openai-compatible.md`, `docs/guides/2026-12-03_api-ai_local-assistant-setup.md`, `docs/implementation/2026-12-03_api-ai_photo-voice-assistant.md`, `docs/sessions/2026-12-03_api-ai_assistant.md` 등

## 앞뒤 커밋
- 이전: `0601d48` feat(ui): unify tab selection and expose settings
- 다음: `2fed1d0` feat(ui): align and group settings controls
