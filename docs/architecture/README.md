---
title: architecture 폴더 안내
date: 2026-12-12
author: Namheon Kim
area: platform
type: guide
status: final
summary_en: What belongs in docs/architecture: one document per moving part of the app.
related: [docs/00-overview/architecture.md]
---

# architecture 폴더 안내

전체 그림은 `docs/00-overview/architecture.md`에 있고, 여기서는 부품 하나씩 자세히 봅니다.

| 문서 | 내용 |
|---|---|
| `frontend-structure.md` | `app.js` 한 파일이 어떻게 나뉘어 있나 |
| `screens-and-routes.md` | 화면 12개와 주소 |
| `data-access-layer.md` | `api.js`: 실제 DB와 mock |
| `run-modes.md` | 주소 뒤에 붙이는 `?mock`, `?ai=local` 등 |
| `assistant-request-flow.md` | 도우미 요청이 지나가는 길 |
| `push-delivery-flow.md` | 알림이 폰에 뜨기까지 |
| `service-worker.md` | 오프라인 캐시와 버전 |
| `configuration-and-secrets.md` | 공개 값과 비밀 값의 위치 |
| `client-storage.md` | 브라우저에 저장하는 것 |
| `testing.md` | 자동 검사 네 가지 |

모두 2026-12-12 기준 코드를 읽고 쓴 것입니다. 코드를 고치면 해당 문서도 같은 PR에서 고칩니다.
