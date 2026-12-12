---
title: Notifications: cannot be turned on in the Android app, stopped in Samsung Internet, wrong page after a tap
date: 2026-12-13
author: Antonina Chibisova
area: platform
type: bug
status: draft
summary_en: After the Android app was installed, notifications could not be turned on inside it (endless waiting), stopped arriving in Samsung Internet, and a tap on a notification from Chrome led to "item no longer exists"; the waiting and the message are fixed, the cause on Samsung Internet is a hypothesis to check on a phone.
related: [app/js/push.js, app/js/app.js, app/sw.js, tests/push.mjs, docs/guides/2026-12-11_platform_android-apk-release-steps.md, docs/decisions/2026-12-11_platform_notification-buttons-open-the-app.md]
---

# Notifications: cannot be turned on in the Android app, stopped in Samsung Internet, wrong page after a tap

**한국어 요약:** Android 앱(My home)을 설치한 뒤 생긴 알림 문제 네 가지입니다. (1) 앱 안에서 알림 켜기가 끝없이 로딩됨, (2) 기본 브라우저인 Samsung Internet에서 알림이 더 이상 오지 않음, (3) Chrome에서 온 알림을 누르면 "이 물품은 더 이상 없어요"가 나옴, (4) 로그아웃 뒤 알림이 오지 않음. (1)의 끝없는 로딩과 (3)의 문구는 고쳤습니다. (2)의 원인은 추정이며 실제 휴대폰에서 확인해야 합니다. (4)는 의도된 동작입니다.

Reported by Antonina on 13 Dec 2026, on her own Android phone (Samsung Internet is the default browser; the Android app "My home" 1.0.0 is installed; Chrome is also used).

## Symptoms
| # | What happened |
|---|---|
| 1 | In the Android app, "Turn on" for phone notifications shows the waiting indicator and never finishes. In a browser it works. |
| 2 | Notifications no longer arrive in Samsung Internet. They did before the Android app was installed. |
| 3 | A notification arrived from Chrome. A tap on it opened a page saying the item no longer exists. |
| 4 | After signing out in Chrome, no notifications arrive at all. |

## Causes
### 1. Endless waiting: confirmed in the code, trigger is a hypothesis
- **Confirmed:** `subscribeToPush()` waited for `Notification.requestPermission()` with no time limit, inside `run()`, which shows the waiting indicator until the action ends. If the request is never answered, the indicator never goes away.
- **Hypothesis (TO VERIFY on a phone):** the Android app is a Trusted Web Activity. It is shown by the phone's default browser, here Samsung Internet. The app was built with notifications handed to the app ("notification delegation"). With Chrome as the browser behind the app, Chrome asks the app for the Android notification permission. Samsung Internet behind the app appears not to complete that request, so the web page gets no answer.

### 2. Samsung Internet stopped delivering: hypothesis
Same root as 1. Once the app is installed and verified for the site, the browser behind it hands the site's notifications to the app. If the app has no Android notification permission (it could not be asked for, see 1), nothing is shown. Not confirmed: it needs the phone.

### 3. "Item no longer exists" after a tap: two possible causes, both real
- Each browser has its own guest sign-in. A notification from Chrome belongs to the guest in Chrome. Android may open the tapped link in the installed app, which runs in Samsung Internet with another guest and another home. The item is not in that home.
- A person can be a member of several homes (testers are). Notifications are sent for every home; the app opens only the home joined last. An item of another home is "not there".
The message "This item no longer exists" was wrong for both.

### 4. No notifications after signing out: by design
Signing out removes this browser's notification subscription (`unsubscribeFromPush` in `signOut`), so that a shared phone does not keep getting another person's reminders. A guest who signs out becomes a new guest on the next start and has to turn notifications on again.

## Fixed in this change
- The permission request, the wait for the service worker and the subscription each give up after 30 seconds (`PUSH_WAIT_MS`). The app then says: "The permission request got no answer. Allow notifications for this app in your phone settings, or turn them on in the browser instead." (EN, KO, RU).
- When the app is opened straight at an item that is not in the open home, it says so and names the two usual reasons, instead of "no longer exists".
- Service worker cache `v32`.

## Not fixed
- The Android app on Samsung Internet still cannot turn notifications on by itself. Ways out, to be decided after the phone check:
  1. In Android settings → Apps → My home → Notifications: allow. Then try again in the app.
  2. Make Chrome the default browser: the app then runs on Chrome.
  3. Build the Android app with notifications **not** handed to the app (`enableNotifications: false` in `android/twa-manifest.json`): the browser shows them itself, as before the app existed. Needs a new signed build.
- One home per sign-in is shown; there is no home switcher.
- One sign-in per browser: Google sign-in (planned) removes this.

## How it was verified
- `node tests/push.mjs`: a permission request that never answers ends with the `push_timeout` error; a refused request returns `false`.
- `tests/e2e.py` 176 of 176, `tests/pilot_e2e.py`, `tests/assistant_logic.test.mjs` (29) pass.
- **Not verified on a phone.** Nothing here was tried in the Android app or in Samsung Internet.

## To check on the phone
- [ ] Android settings → Apps → My home → Notifications: is it allowed? Allow it, open the app, tap "Turn on".
- [ ] Android settings → Apps → Samsung Internet → Notifications, and in Samsung Internet → Settings → Sites and downloads → Notifications: is the site allowed?
- [ ] Make Chrome the default browser, open My home, tap "Turn on": does the Android permission question appear?
- [ ] After the update: in the app, "Turn on" stops waiting after 30 seconds and shows the message.
- [ ] Tap a notification: which app opens, and is the item shown?

## Update, 13 Dec 02:30: what the server shows

After the first fixes the reporter allowed notifications for My home in the phone's settings. The switch in the app still did not finish. With notifications turned on in the browser, a reminder asked for "in 5 minutes" did not appear.

**Checked on the server (read-only query in the Supabase SQL editor):**

| Fact | Value |
|---|---|
| Subscription of that browser | created 01:50 |
| Reminder claimed by the scheduler | 01:56:00 |
| Sent to the push service | 01:56:01, first attempt, accepted |
| Push service | Google's (used by Chrome and by Samsung Internet) |

So the scheduler, the database and the sending function work, and the push service took the message. The change of 11 Dec that added "remind me later" did not break the server side. What is lost happens on the phone, between the push service and the notification on the screen.

**What that change did add on the phone side:** the notification is now shown with two buttons. If the shell that shows it (here: the installed Android app, to which the browser hands notifications over) refuses a notification with buttons, the reminder was lost without a trace. This is a guess, not a measurement.

**Fix added to this pull request:** the worker first shows the reminder with the buttons and, if that is refused, shows it again without them (`app/sw.js`, check in `tests/push.mjs`).

**Still open, to test on the phone after the merge:**
- [ ] Samsung Internet with the Android app installed: ask for a reminder in 5 minutes.
- [ ] The same after uninstalling the Android app. If reminders come back, the hand-over to the app is the cause, and the app should be rebuilt with notification hand-over turned off.
- [ ] The switch inside the Android app: it now stops after 30 seconds with a message, but the cause of the missing permission prompt is not found.

## Update, 13 Dec 05:10: what the device log shows

Sources: the notification log copied from one phone (Samsung Internet 31, Chrome 158, Opera on the same device), versions 1.1.2–1.1.3.

| Browser | Permission reported to the page | Test notification | Reminder from the server |
|---|---|---|---|
| Chrome 158 | granted | shown | received, shown, tapped |
| Opera (Chromium 156) | granted | shown | received, shown, tapped |
| Samsung Internet 31, tab and installed app | `default` / push state `prompt`, although the site is in the browser's Allowed list and the user tapped Allow | refused: "No notification permission has been granted for this origin" | never reaches the device |

- The server, the scheduler and the push service work: two other browsers on the same phone receive the same reminders.
- The fault is in how Samsung Internet 31 on this phone handles the permission: it asks, the user allows, the request even returns "granted" once, and the page still has no permission. The browser asks twice because the subscription call asks again.
- Reminders did arrive through Samsung Internet on 8–9 Dec (the browser's own notification history shows them). The Android app (APK, built with notification delegation on) was installed on 12 Dec. Whether the APK caused the change is **TO VERIFY**; removing the APK, removing the site from the list and stopping the browser did not restore it.
- Not tried yet: restarting the phone, clearing the site's data in Samsung Internet, another Samsung phone.

**In the app (1.1.4).** When the switch is turned on and the browser still reports no permission, the app removes the useless subscription, turns the switch off and says: open the app in Chrome and turn notifications on there. The log records `switch_not_kept`. Opera is now named as Opera in the log (it was shown as Chrome).

**한국어:** 같은 휴대폰의 Chrome과 Opera에서는 알림이 정상입니다. Samsung Internet 31에서는 사용자가 허용해도 페이지에 권한이 `default`로 보고되어 테스트 알림도 거부됩니다. 서버 문제는 아닙니다. APK 설치가 원인인지는 확인이 필요합니다(TO VERIFY). 1.1.4부터 이런 경우 앱이 스위치를 끄고 Chrome에서 켜라고 안내합니다.

