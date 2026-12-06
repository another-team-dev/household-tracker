---
title: 내 PC에서 AI 도우미 실행하기 (Windows)
date: 2026-12-03
author: Jihan Im
area: api-ai
type: guide
status: draft
summary_en: Step-by-step guide to run the AI assistant locally on Windows with the API key kept in a local .env file.
related: [docs/api/assistant.md, docs/decisions/2026-12-03_api-ai_key-on-server-side.md, docs/tests/2026-12-03_api-ai_assistant-checklist.md]
---

# 내 PC에서 AI 도우미 실행하기 (Windows)

API 키는 **내 PC의 `.env` 파일에만** 둡니다. 브라우저·GitHub·채팅 어디에도 키가 나가지 않습니다.

```
브라우저 (localhost:8000) ──사진/글──▶ 로컬 도우미 서버 (localhost:8787, Deno) ──키 붙여서──▶ POSTECH AI
                       ◀──JSON────                                       ◀──────────
```

## 0. 처음 한 번: 준비물
| 도구 | 설치 명령 (PowerShell) | 확인 |
|---|---|---|
| Git | `winget install --id Git.Git -e` | 새 창에서 `git --version` |
| Deno | `irm https://deno.land/install.ps1 \| iex` | 새 창에서 `deno --version` |
| Python | Anaconda 또는 `winget install --id Python.Python.3.12 -e` | `python --version` |

설치 직후에는 **PowerShell 창을 닫고 새로 열어야** 명령이 인식됩니다.

## 1. 코드 폴더 준비
받은 ZIP을 `C:\Users\<내 계정>\household-tracker` 같은 곳에 풉니다. (`C:\WINDOWS\system32` 에는 두지 마세요.)

```powershell
cd $HOME\household-tracker
```

## 2. `.env` 만들기 (키는 여기에만)
```powershell
cp .env.example .env
notepad .env
```
첫 줄 `AI_API_KEY=` 뒤에 POSTECH 키를 붙여 넣고 저장합니다. 나머지 값은 이미 채워져 있습니다.

| 이름 | 값 | 설명 |
|---|---|---|
| `AI_API_KEY` | (내 키) | 절대 공유 금지 |
| `AI_BASE_URL` | `https://genai.postech.ac.kr/agent/openai_compatible/a1/v1` | POSTECH OpenAI 호환 주소 |
| `AI_AUTH_HEADER` | `x-api-key` | POSTECH은 Bearer가 아니라 이 헤더 사용 |
| `AI_MODEL` | `gemini-3.8-flash` | 바꾸고 싶으면 `claude-haiku-5-5` 등 (README의 모델 표 이름 그대로) |
| `PORT` | `8787` | 앱이 이 포트를 찾음 |

## 3. 실행 (PowerShell 창 2개)
**창 ① 도우미 서버**
```powershell
cd $HOME\household-tracker
deno run --allow-net --allow-env --allow-read --env-file=.env supabase/functions/assistant/index.ts
```
`Assistant is running on http://localhost:8787 (model: gemini-3.8-flash)` 가 보이면 성공. `⚠ .env is missing: ...` 가 보이면 `.env` 를 다시 확인합니다.

**창 ② 앱 화면**
```powershell
cd $HOME\household-tracker
python scripts/serve-local.py
```

## 4. 브라우저에서 시험
Chrome에서 `http://127.0.0.1:8000/?mock&ai=local` 을 엽니다. (2026-12-05 main 병합 후 `ai=local` 이 필요해졌습니다.)
- `?mock&ai=local` : 물품 데이터는 브라우저 안에 임시 저장(새로고침하면 사라짐), **AI만 진짜**(내 PC의 도우미 서버)로 호출합니다.
- `?ai=local` (mock 없이) : AI는 내 PC 서버, 저장은 **실제 Supabase DB**.
- `?ai=supabase` : 배포된 Supabase 함수 + 실제 Supabase DB (배포 후 확인용).
- `?mock` 만 쓰면 AI 없이 준비된 예시(시연)가 나옵니다. 공개 사이트도 확인이 끝날 때까지 시연만 나옵니다(`LIVE_ASSISTANT = false`).
- 전체 설명(영문): `docs/assistant-setup.md`
- 하단 **도우미** → 📷(사진) / 🎤(음성) / 글 입력. 휴대폰 화면처럼 보려면 F12 → 기기 모드.

## 5. 자주 나는 문제
| 증상 | 원인 / 해결 |
|---|---|
| 채팅에 "이 컴퓨터의 도우미 서버가 꺼져 있어요" | 창 ① 이 꺼져 있음. 3단계 다시 실행 |
| "도우미가 답하지 못했어요 (… 401 …)" | 키가 틀림. `.env` 의 `AI_API_KEY` 확인 |
| "(… DeploymentNotFound …)" | 모델 이름이 틀림. `AI_MODEL` 을 POSTECH README 표의 이름 그대로 |
| 🎤 누르면 "음성 인식을 지원하지 않아요" | Chrome/Edge 사용. Firefox는 미지원 |
| 휴대폰에서 `http://PC주소:8000` 접속 시 음성이 안 됨 | 마이크는 HTTPS 또는 localhost에서만 동작. Android는 USB 연결 후 PC Chrome `chrome://inspect` → Port forwarding(8000, 8787) 후 휴대폰에서 `localhost:8000/?mock&ai=local` |
| `deno` 를 찾을 수 없음 | PowerShell 창을 새로 열기 |

## 6. 안전 수칙
- `.env` 는 `.gitignore` 에 등록되어 커밋되지 않습니다. `git status` 에 `.env` 가 보이면 안 됩니다.
- 도우미 서버는 `127.0.0.1` 에서만 열리므로 같은 Wi-Fi의 다른 기기가 내 키로 호출할 수 없습니다.
- 키가 노출됐다면 POSTECH 포털에서 즉시 재발급하세요.
