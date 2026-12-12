---
title: 커밋 d3973f2: fix(api-ai): voice input gives feedback and understands Korean on an E
date: 2026-12-12
author: Namheon Kim
area: api-ai
type: implementation
status: final
summary_en: Fact sheet for commit d3973f2 (2026-12-05): fix(api-ai): voice input gives feedback and understands Korean on an English screen
event_date: 2026-12-05
related: [docs/commits/README.md, docs/pull-requests/pr-07.md]
---

# 커밋 d3973f2: fix(api-ai): voice input gives feedback and understands Korean on an E

> **기록 방식:** Git 기록(`main`, 커밋 `c765534` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `d3973f2` (54번째 / 전체 97개) |
| 날짜 | 2026-12-05 |
| 작성자 | Claude Code 세션 (커밋 작성자 이름이 Claude로 남음) |
| 종류 | `fix`, 범위 `api-ai` |
| 크기 | 파일 5개, +41줄 / -11줄 |
| 들어간 PR | #7 |

## 커밋 메시지 (원문)
```
fix(api-ai): voice input gives feedback and understands Korean on an English screen
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/app.js` | 수정 | 24 | 9 |
| `app/js/i18n.js` | 수정 | 3 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `docs/implementation/2026-12-03_api-ai_photo-voice-assistant.md` | 수정 | 5 | 0 |
| `tests/e2e.py` | 수정 | 8 | 1 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `showListening`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `voiceStart` | Listening ({l}). Speak now; it is sent when you stop talking. Tap the microphone again to  | 듣고 있어요 ({l}). 말씀하시면 말이 끝날 때 자동으로 보내요. 끝내려면 마이크를 다시 누르세요. |
| `voiceNothing` | I did not catch anything. Check the microphone and speak a little closer, then try again. | 아무 말도 인식하지 못했어요. 마이크를 확인하고 조금 더 가까이서 다시 말씀해 주세요. |
| `voiceNetwork` | Speech recognition needs the internet (Chrome sends the sound to Google to turn it into te | 음성 인식에는 인터넷이 필요해요 (Chrome은 소리를 Google에 보내 글자로 바꿔요). 연결을 확인해 주세요. |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 문서가 함께 들어갔습니다: `docs/implementation/2026-12-03_api-ai_photo-voice-assistant.md`

## 앞뒤 커밋
- 이전: `0c61aed` fix(api-ai): a date or name the user gives wins over the photo
- 다음: `c8f685d` feat(api-ai): fix misheard speech by context and show the corrected sentence
