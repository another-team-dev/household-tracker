---
title: 커밋 0e232cc: First screen: sign-in options marked 'Coming soon'; guest home ID to c
date: 2026-12-12
author: Namheon Kim
area: platform
type: implementation
status: final
summary_en: Fact sheet for commit 0e232cc (2026-11-30): First screen: sign-in options marked 'Coming soon'; guest home ID to come back after signing out
event_date: 2026-11-30
related: [docs/commits/README.md]
---

# 커밋 0e232cc: First screen: sign-in options marked 'Coming soon'; guest home ID to c

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

## 한눈에
| 항목 | 값 |
|---|---|
| 커밋 | `0e232cc` (11번째 / 전체 98개) |
| 날짜 | 2026-11-30 |
| 작성자 | Antonina Chibisova |
| 크기 | 파일 6개, +46줄 / -16줄 |

## 커밋 메시지 (원문)
```
First screen: sign-in options marked 'Coming soon'; guest home ID to come back after signing out

- Google, Kakao and e-mail buttons are tinted, dashed and labelled 'Coming soon';
  tapping one says the action is not available yet
- 'Family code' is now 'Home ID': shown in More, in the sign-out dialog with a
  Copy button, and entered on the first screen to open the same home again
- Mock back end keeps members per household so sign-out and re-entry can be tested
- e2e: 69 checks
```

## 바뀐 파일
| 파일 | 변화 | + | - |
|---|---|---|---|
| `app/js/api.js` | 수정 | 3 | 3 |
| `app/js/app.js` | 수정 | 10 | 2 |
| `app/js/i18n.js` | 수정 | 9 | 7 |
| `app/styles.css` | 수정 | 8 | 0 |
| `app/sw.js` | 수정 | 1 | 1 |
| `tests/e2e.py` | 수정 | 15 | 3 |

## 건드린 함수 (diff의 위치 표시에서 읽음)
- `app/js/app.js`: `ask`, `vWelcome`, `A`
- `app/js/api.js`: `mockApi`

## 추가되거나 바뀐 화면 문구
| 키 | 영어 | 한국어 |
|---|---|---|
| `startGuest` | Start without an account | 계정 없이 시작하기 |
| `otherSignIn` | Other ways to sign in | 다른 로그인 방법 |
| `notAvailable` | This action is not available yet. Please start without an account for now. | 아직 사용할 수 없는 기능이에요. 지금은 계정 없이 시작해 주세요. |
| `haveCode` | Already have a home ID? Enter it to open your home | 집 ID가 있나요? 입력하면 내 집이 열려요 |
| `errOffline` | No connection. Nothing was changed; try again. | 연결되지 않았어요. 변경된 것은 없으니 다시 시도해 주세요. |
| `guestMode` | guest mode | 게스트 모드 |
| `signOut` | Sign out | 로그아웃 |
| `errCodeFormat` | A home ID has 18 characters: digits and the letters a–f. | 집 ID는 숫자와 a–f 글자로 된 18자예요. |
| `tip_code` | Your home ID is under More → Home ID. It opens the same home after you sign out, on anothe | 집 ID는 더보기 → 집 ID에 있어요. 로그아웃한 뒤나 다른 휴대폰에서, 함께 사는 사람도 같은 집을 열 수 있어요. |

## 살펴볼 점
- 자동 검사 파일이 함께 바뀌었습니다.
- 서비스 워커가 바뀌었습니다. 캐시 버전을 확인합니다.
- 이 커밋과 함께 올라간 과정 문서는 없습니다. 이 문서가 그 빈자리를 사실 기록으로 채웁니다.

## 앞뒤 커밋
- 이전: `82ca8cc` 3C review: language switch, snooze times, consistent controls, Undo everywhere
- 다음: `1cd29f9` e2e: wait for the first screen to settle after signing out
