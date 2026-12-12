---
title: DB 함수: claim_push_reminders
date: 2026-12-12
author: Namheon Kim
area: platform
type: api
status: final
summary_en: The claim_push_reminders database function: what it returns, the filters it applies and how the claim prevents duplicates.
related: [docs/architecture/push-delivery-flow.md, docs/data-model/push-deliveries.md, docs/data-model/reminder-rules.md]
---

# DB 함수: claim_push_reminders

> **기록 방식:** 2026-12-12 기준 `main` 브랜치(커밋 `c765534`)의 코드를 읽고 정리한 문서입니다. 코드가 바뀌면 이 문서도 함께 고쳐야 합니다.

웹 푸시의 핵심 로직은 Edge Function이 아니라 이 SQL 함수 하나에 있습니다 (`20261204083117_web_push_delivery.sql`).

## 누가 부르나
`send-reminders`만 (관리자 키로).
```ts
const { data } = await admin.rpc('claim_push_reminders', { batch_size: 50 })
```
`batch_size`는 1 ~ 100으로 제한됩니다. 기본 50.

## 돌려주는 것 (한 줄 = 기기 하나로 보낼 알림 하나)
| 열 | 내용 |
|---|---|
| `subscription_id`, `endpoint`, `p256dh`, `auth_key` | 보낼 곳 |
| `source_key` | `rule:<물품>:<규칙>` 또는 `shop:<항목>` |
| `occurrence` | 이 알림의 발생 시각 |
| `title` | 물품 또는 장보기 항목의 이름 |
| `target` | 눌렀을 때 갈 곳: `item/<id>` 또는 `shopping` |
| `event_kind` | `expiry` 또는 `purchase` |
| `language` | 받는 사람의 언어, 없으면 `en` |

## 단계 (SQL의 `with` 절 순서)
1. **bases**: 물품 × 규칙. 보관되지 않고 수량이 0보다 큰 물품, 켜진 규칙. 물품에 자기 규칙이 하나라도 있으면 집 기본 알림은 적용하지 않음. 집 기본 알림에 `applies_from`이 있으면 그 뒤에 만든 물품에만. 첫 알림 시각과 반복 간격(초)을 계산
2. **repeats**: 첫 시각이 지난 것만. 지금까지 몇 번째 반복인지 (반복 횟수 한도 적용)
3. **events**: 가장 최근 회차의 시각. 미뤄 둔 물품은 미룬 시각 이후로. 여기에 구매 알림을 합침
4. **pending**: 집 구성원의 구독마다 펼침. 아래 조건으로 거름
5. **claimed**: 장부에 기록 (맡기)
6. 맡는 데 성공한 것만 돌려줌

## 걸러내는 조건
- 발생 시각이 **하루 이내**
- 물품과 규칙이 만들어진 **뒤**
- 그 기기가 구독한 **뒤**
- 장부에 없거나, 있더라도 아직 안 끝났고 3번 미만 시도했고 5분 넘게 지난 것

## 시간대
기한 날짜 + 알림 시각을 **집의 시간대**(`households.timezone`)로 해석합니다. 한국의 09:00과 다른 나라의 09:00이 다르게 계산됩니다.

## 반복 알림이 쌓이지 않는 이유
"기한 당일부터 매일" 규칙이 있는 물품을 일주일 방치해도, 함수는 **가장 최근 회차 하나**만 계산합니다. 밀린 7개를 한꺼번에 보내지 않습니다.

## 권한
`public`, `anon`, `authenticated`의 실행 권한을 거두고 `service_role`에만 줍니다.

## 확인이 필요한 부분
- 미뤄 둔 시각이 지난 뒤 다시 오는 알림의 `occurrence`는 미룬 시각이 됩니다. 12/11에 추가된 "5분 뒤" 버튼이 실제로 5분 뒤 푸시를 다시 만드는지는 세션 기록에 열린 질문으로 남아 있습니다 (`TO VERIFY`, 실제 기기).
- 스케줄러가 1분 간격이므로 알림은 최대 약 1분 늦을 수 있습니다.
