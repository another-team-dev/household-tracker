---
title: assistant 작업 (사진·글 → 물품 JSON)
date: 2026-12-03
author: Jihan Im
area: api-ai
type: api
status: draft
summary_en: Request/response contract of the assistant server function that turns a photo or a text into items to add or update.
related: [supabase/functions/assistant/index.ts, supabase/functions/assistant/logic.js, docs/implementation/2026-12-03_api-ai_photo-voice-assistant.md]
---

# assistant

앱이 사진 또는 글(직접 입력·음성 변환)을 보내면, 서버 함수가 AI에 물어보고 **검증된** 결과만 돌려줍니다. 저장은 앱이 합니다.

- 로컬: `POST http://localhost:8787` (Deno, `.env` 에서 키를 읽음)
- 배포: `POST {SUPABASE_URL}/functions/v1/assistant` (Supabase Edge Function, 키는 Secrets). 앱은 `sb.functions.invoke('assistant')` 로 호출(로그인 토큰 자동 포함). 공개 사이트는 `LIVE_ASSISTANT = true` 일 때만 호출
- 배포 모드 추가 검사: 로그인 확인 → `householdId` 의 구성원인지 확인 → **물품·카테고리는 서버가 DB에서 읽음**(앱이 보낸 `items` 무시) → 하루 사용량 예약(`reserve_assistant_request`, 사용자당 12회, 전체 100회)
- 브라우저는 **AI 키를 보내지 않습니다.**

## 요청 (JSON)
| 필드 | 형식 | 필수 | 설명 |
|---|---|---|---|
| `type` | `"image"` \| `"text"` | ✅ | 입력 종류에 따른 분기 |
| `image` | `data:image/jpeg;base64,...` | type=image | 브라우저에서 긴 변 1600px로 줄인 JPEG. 최대 약 8MB 문자열 |
| `images` | `data:image/...` 배열 (1~4개) | 선택 | 한 메시지에 사진 여러 장 (2026-12-11 추가). 있으면 `image` 대신 이 배열을 사용. 모든 사진을 합쳐 최대 약 8MB 문자열. 앱은 이전 버전 서버를 위해 첫 사진을 `image` 에도 넣어 보냄 |
| `text` | string (≤2000자) | type=text | 사진과 함께 보낼 땐 선택 |
| `householdId` | uuid | 배포 시 ✅ | 집 id. 로컬 서버는 무시 |
| `today` | `YYYY-MM-DD` | | 연도 없는 날짜·"어제" 해석 기준. 없으면 서버 날짜 |
| `lang` | `"ko"` \| `"en"` \| `"ru"` | | 답변 언어 (그 외는 영어) |
| `categories` | string[] (≤80) | | 기존 카테고리 이름 |
| `items` | `{id,name,category,quantity,unit,printed_date,opened_on,after_opening_days}[]` (≤80) | | 최근 물품. "안약 어제 열었어" 처럼 기존 물품 수정에 사용 |
| `source` | `"voice"` \| `"typed"` | | 음성이면 AI가 잘못 들린 단어를 문맥으로 고침 |
| `alternatives` | string[] (≤5) | | 음성 인식기의 다른 후보 (voice일 때만 사용) |
| `history` | `{role:"user"|"assistant", text}[]` (마지막 8개) | | 되묻기에 대한 답을 이해하기 위한 대화 |

## 응답 200
```json
{
  "reply": "서울우유를 추가했어요.",
  "question": "언제 개봉하셨나요?",
  "corrected_text": null,
  "add": [{ "name": "서울우유", "quantity": 1, "unit": "팩", "category": "식품",
            "date_type": "expiration", "printed_date": "2027-07-25",
            "confidence": "high", "raw_dates": ["07.25. 01:00 F3"] }],
  "update": [{ "id": "<item id>", "set": { "opened_on": "2026-12-02" } }]
}
```
- `add[]` 필드: `name`(필수) `quantity` `unit` `category` `date_type`(expiration·sellBy·bestBefore·replaceBy·none) `printed_date` `manufactured_on` `opened_on` `after_opening_days` `interval_days` `location` `notes` `confidence` `raw_dates`
- `corrected_text`: 음성 입력일 때 문맥으로 고친 문장, 글 입력이면 항상 null
- `update[].set` 허용 필드: `name quantity unit location notes date_type printed_date manufactured_on opened_on after_opening_days interval_days running_out`

## 서버 검증 규칙 (logic.js)
- 실제 달력에 없는 날짜, 1990–2099 범위 밖 날짜는 버림. 미래의 `opened_on`·`manufactured_on` 은 버림.
- 수량 음수·비숫자 → 1, `after_opening_days`·`interval_days` 는 1–3650만.
- `update` 는 요청의 `items` 에 있던 id만 허용 (다른 집 물품·임의 id 차단). `household_id`, `due_date` 같은 필드는 무시.
- 날짜가 없는 물품은 `date_type: "none"`.
- AI가 JSON 대신 문장만 주면 `reply` 로 그대로 전달, `add`/`update` 는 빈 배열.

## 2026-12-11 추가 필드 (Antonina Chibisova)
요청:
- `shopping`: 이름 문자열 배열 대신 `{ id, name, quantity }` 배열. 배포 모드에서는 서버가 DB에서 읽어 채움. 문자열만 보내는 이전 앱도 그대로 동작 (id 없음).

응답:
- `archive`: `[{ "id": "<item id>", "reason": "used" | "wasted" | "removed" }]`. 물품을 보관함으로 옮김. 요청의 `items` 에 있는 id만, 물품당 한 번만 허용. **삭제 필드는 없음**: 모델은 영구 삭제를 요청할 수 없음.
- `bought`: `["<shopping entry id>"]`. 장보기 항목을 구매 처리. 요청의 `shopping` 에 있는 id만 허용.
- `crossed`: `["<shopping entry id>"]`. 사지 않기로 한 장보기 항목을 체크 처리만 함 (재고에 추가하지 않음, 삭제하지 않음). 요청의 `shopping` 에 있는 id만 허용하며 `bought` 와 겹치면 `bought` 우선.
- `update[].set.category`: 카테고리 이름(최대 60자). 앱이 같은 이름의 카테고리를 찾거나 새로 만들어 물품을 옮김.
- `archive` 에 들어간 물품은 `update` 에서 제외됨.

## 오류
| 상태 | 본문 | 의미 |
|---|---|---|
| 400 | `{"error":"type must be ..."}` | 잘못된 요청 |
| 502 | `{"error":"AI service answered 404: ...DeploymentNotFound..."}` | AI 서비스 오류 (모델 이름·키 문제 등). 키 값은 포함되지 않음 |
| 500 | `{"error":"Server is missing settings: AI_API_KEY"}` | 서버 설정 누락 (로컬) |

배포 모드는 자세한 원인 대신 짧은 코드를 돌려주고, 원인은 Supabase 함수 로그에 남김:
`401 session` (로그인 없음) · `403 forbidden` (그 집 구성원 아님) · `400 request` · `429 limit` (하루 한도) · `503 unavailable` (Secrets 누락 등) · `502 inventory` / `502 provider` (DB 읽기 / AI 호출 실패)

## 부작용
서버는 물품 DB에 쓰지 않습니다 (배포 모드는 사용량 카운트만 기록). 저장·되돌리기는 앱(`app/js/app.js` 의 `aiOp`)이 합니다.
