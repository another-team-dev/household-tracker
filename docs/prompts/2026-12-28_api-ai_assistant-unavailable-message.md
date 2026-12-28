---
title: Request: a clear message when the assistant is not available
date: 2026-12-28
author: Antonina Chibisova
area: api-ai
type: prompt
status: draft
summary_en: Request to find out why the assistant showed (provider_key) and to replace that text with a plain message.
related: [docs/bugs/2026-12-28_api-ai_postech-ai-maintenance.md]
---

**한국어 요약:** 도우미가 "(provider_key)" 오류를 보인 이유를 찾고, 문구를 알기 쉽게 바꿔 달라는 요청.

Requests, quoted (Russian):
- "посмотришь что не так?" (with two screenshots of the chat)
- "да, обнови сообщение пожалуйста"
- "и в целом может другие коды ошибки тоже показывают что-то непонятное, хотя на самом деле могло бы быть что-то понятное?"
- "кстати а отправить снова пропадает через время? как у меня на скринах выше. пришлось заново отправлять"
- "добавь туда и слей от моего имени пж"

Goal: when the AI service is closed, broken, refuses the key or is not set up, the chat says so in plain words and points to adding by hand. No other error shows a code or an English database message either.

Constraints: app only, no new release of the assistant function; three languages; "Send again" stays.
