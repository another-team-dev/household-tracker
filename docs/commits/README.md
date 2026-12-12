---
title: commits 폴더 안내와 전체 목록
date: 2026-12-12
author: Namheon Kim
area: team
type: guide
status: final
summary_en: Index of the per-commit fact sheets generated from the git history of main.
related: [docs/pull-requests/README.md]
---

# commits 폴더 안내와 전체 목록

> **기록 방식:** Git 기록(`main`, 커밋 `3dbe4a1` 기준)에서 **자동으로 추출한** 사실 문서입니다. 바뀐 파일, 줄 수, 건드린 함수, 추가된 문구는 기록 그대로이고, 변경의 의도는 커밋 메시지에 적힌 것만 옮겼습니다. 작성자의 생각을 추측해 덧붙이지 않았습니다.

`main`의 병합 아닌 커밋 하나에 문서 하나입니다. 과정 문서 없이 들어간 변경(특히 12/3 ~ 12/4 재디자인과 웹 푸시, 11/25 ~ 11/30 새 앱의 첫 버전)을 사실 수준에서 따라갈 수 있게 하려는 것입니다.

## 무엇이 들어 있나
커밋 메시지 원문, 바뀐 파일과 줄 수, 건드린 함수, 추가된 화면 문구, 들어간 PR, 앞뒤 커밋.

## 무엇이 들어 있지 않나
왜 그렇게 고쳤는지에 대한 설명은 커밋 메시지에 있는 만큼만 있습니다. 작성자 본인의 설명이 필요한 부분은 해당 작성자가 덧붙여야 합니다.

## 작성자별
| 작성자 | 커밋 수 |
|---|---|
| Antonina Chibisova | 43 |
| Beomsoon Park | 40 |
| Claude Code 세션 | 13 |
| Namheon Kim | 2 |

## 날짜순 목록
| 날짜 | 커밋 | 메시지 |
|---|---|---|
| 2026-11-25 | [`7ea19b3`](2026-11-25_7ea19b3_import-apps-script-prototype-v1-3-3-as-baseline.md) | Import Apps Script prototype v1.3.3 as baseline |
| 2026-11-25 | [`4da5442`](2026-11-25_4da5442_add-supabase-core-schema-and-audit-of-the-protot.md) | Add Supabase core schema and audit of the prototype |
| 2026-11-25 | [`e5726f6`](2026-11-25_e5726f6_add-live-test-results-to-the-prototype-audit.md) | Add live-test results to the prototype audit |
| 2026-11-25 | [`2bef5b8`](2026-11-25_2bef5b8_add-the-new-app-installable-web-app-on-supabase.md) | Add the new app: installable web app on Supabase |
| 2026-11-25 | [`622fa19`](2026-11-25_622fa19_add-end-to-end-test-for-the-app.md) | Add end-to-end test for the app |
| 2026-11-25 | [`fb427a2`](2026-11-25_fb427a2_field-hints-live-checks-date-formats-snooze-simp.md) | Field hints, live checks, date formats, snooze, simpler reminders |
| 2026-11-25 | [`7a534a1`](2026-11-25_7a534a1_split-the-zero-quantity-clean-up-into-its-own-mi.md) | Split the zero-quantity clean-up into its own migration |
| 2026-11-25 | [`3917725`](2026-11-25_3917725_archive-reminder-defaults-with-scope-assistant-d.md) | Archive, reminder defaults with scope, assistant demo |
| 2026-11-25 | [`08041d2`](2026-11-25_08041d2_show-undo-on-an-assistant-answer-straight-away.md) | Show Undo on an assistant answer straight away |
| 2026-11-29 | [`82ca8cc`](2026-11-29_82ca8cc_3c-review-language-switch-snooze-times-consisten.md) | 3C review: language switch, snooze times, consistent controls, Undo everywhere |
| 2026-11-30 | [`0e232cc`](2026-11-30_0e232cc_first-screen-sign-in-options-marked-coming-soon.md) | First screen: sign-in options marked 'Coming soon'; guest home ID to come back a |
| 2026-11-30 | [`1cd29f9`](2026-11-30_1cd29f9_e2e-wait-for-the-first-screen-to-settle-after-si.md) | e2e: wait for the first screen to settle after signing out |
| 2026-11-30 | [`1bab8c7`](2026-11-30_1bab8c7_more-show-the-home-id-itself-with-how-to-use-it.md) | More: show the home ID itself, with how to use it on a new phone |
| 2026-12-02 | [`f51c9bf`](2026-12-02_f51c9bf_docs-add-team-guide-v2.md) | docs: add team guide v2 |
| 2026-12-03 | [`a4b15cc`](2026-12-03_a4b15cc_feat-ui-redesign-welcome-home-and-inventory-navi.md) | feat(ui): redesign welcome, home and inventory navigation |
| 2026-12-03 | [`8f8b356`](2026-12-03_8f8b356_feat-ui-restyle-forms-assistant-and-feedback.md) | feat(ui): restyle forms, assistant and feedback |
| 2026-12-03 | [`1cd8c04`](2026-12-03_1cd8c04_fix-shopping-preserve-and-confirm-quantity-from.md) | fix(shopping): preserve and confirm quantity from inventory |
| 2026-12-03 | [`f024418`](2026-12-03_f024418_feat-shopping-edit-pending-shopping-items.md) | feat(shopping): edit pending shopping items |
| 2026-12-03 | [`7e97feb`](2026-12-03_7e97feb_feat-navigation-expose-shopping-and-full-invento.md) | feat(navigation): expose shopping and full inventory links |
| 2026-12-03 | [`854879e`](2026-12-03_854879e_fix-inventory-clarify-duplicate-item-choices.md) | fix(inventory): clarify duplicate item choices |
| 2026-12-03 | [`8c8a97a`](2026-12-03_8c8a97a_feat-reminders-separate-expiry-snooze-from-repur.md) | feat(reminders): separate expiry snooze from repurchase reminders |
| 2026-12-03 | [`b27a92a`](2026-12-03_b27a92a_feat-reminders-surface-snooze-and-repurchase-act.md) | feat(reminders): surface snooze and repurchase actions |
| 2026-12-03 | [`b83df9a`](2026-12-03_b83df9a_feat-inventory-schedule-replacement-from-planned.md) | feat(inventory): schedule replacement from planned installation |
| 2026-12-03 | [`233b45a`](2026-12-03_233b45a_fix-household-explain-the-owner-only-rename-rule.md) | fix(household): explain the owner-only rename rule |
| 2026-12-03 | [`7467a2c`](2026-12-03_7467a2c_feat-push-add-device-subscriptions-and-scheduled.md) | feat(push): add device subscriptions and scheduled delivery |
| 2026-12-03 | [`648916e`](2026-12-03_648916e_fix-assistant-confirm-before-saving-demo-items.md) | fix(assistant): confirm before saving demo items |
| 2026-12-03 | [`78d07b3`](2026-12-03_78d07b3_feat-assistant-add-opt-in-gemini-text-chat-with.md) | feat(assistant): add opt-in Gemini text chat with review |
| 2026-12-03 | [`5df5284`](2026-12-03_5df5284_feat-i18n-add-russian-interface-and-preferences.md) | feat(i18n): add Russian interface and preferences |
| 2026-12-03 | [`35960f6`](2026-12-03_35960f6_fix-shopping-keep-purchases-linked-to-matching-s.md) | fix(shopping): keep purchases linked to matching stock |
| 2026-12-03 | [`e7f305d`](2026-12-03_e7f305d_fix-app-validate-derived-dates-and-protect-activ.md) | fix(app): validate derived dates and protect active sessions |
| 2026-12-03 | [`49f9fe7`](2026-12-03_49f9fe7_fix-pwa-limit-offline-fallbacks-to-app-navigatio.md) | fix(pwa): limit offline fallbacks to app navigation |
| 2026-12-03 | [`f700999`](2026-12-03_f700999_fix-household-preserve-home-id-typed-after-signi.md) | fix(household): preserve home ID typed after signing out |
| 2026-12-03 | [`16d44f1`](2026-12-03_16d44f1_docs-explain-app-deployment-and-local-checks.md) | docs: explain app deployment and local checks |
| 2026-12-03 | [`7f29446`](2026-12-03_7f29446_fix-ui-emphasize-the-full-inventory-action-on-ho.md) | fix(ui): emphasize the full inventory action on Home |
| 2026-12-03 | [`211a092`](2026-12-03_211a092_test-cover-pilot-flows-mobile-layouts-and-push-l.md) | test: cover pilot flows, mobile layouts and push links |
| 2026-12-03 | [`139232b`](2026-12-03_139232b_fix-ui-keep-navigation-labels-inside-small-scree.md) | fix(ui): keep navigation labels inside small-screen buttons |
| 2026-12-03 | [`bad5585`](2026-12-03_bad5585_fix-dev-serve-local-previews-with-fresh-assets.md) | fix(dev): serve local previews with fresh assets |
| 2026-12-03 | [`4f3c9a3`](2026-12-03_4f3c9a3_feat-ui-simplify-sign-in-and-explain-home-ids.md) | feat(ui): simplify sign-in and explain home IDs |
| 2026-12-03 | [`703136b`](2026-12-03_703136b_fix-ui-keep-the-home-id-help-toggle-stable-while.md) | fix(ui): keep the home ID help toggle stable while typing |
| 2026-12-03 | [`0601d48`](2026-12-03_0601d48_feat-ui-unify-tab-selection-and-expose-settings.md) | feat(ui): unify tab selection and expose settings |
| 2026-12-03 | [`14371b4`](2026-12-03_14371b4_feat-api-ai-connect-the-assistant-to-a-real-ai-s.md) | feat(api-ai): connect the assistant to a real AI service (photo, voice, text) |
| 2026-12-04 | [`2fed1d0`](2026-12-04_2fed1d0_feat-ui-align-and-group-settings-controls.md) | feat(ui): align and group settings controls |
| 2026-12-04 | [`bb6cec6`](2026-12-04_bb6cec6_feat-push-integrate-scheduled-device-notificatio.md) | feat(push): integrate scheduled device notifications |
| 2026-12-04 | [`805ffe9`](2026-12-04_805ffe9_chore-db-align-web-push-migrations-with-supabase.md) | chore(db): align web push migrations with Supabase history |
| 2026-12-04 | [`c350dfc`](2026-12-04_c350dfc_chore-push-activate-the-production-vapid-public.md) | chore(push): activate the production VAPID public key |
| 2026-12-04 | [`96c5a9b`](2026-12-04_96c5a9b_chore-push-use-the-production-vapid-public-key.md) | chore(push): use the production VAPID public key |
| 2026-12-04 | [`da17764`](2026-12-04_da17764_feat-chat-show-photo-thumbnails-and-voice-marker.md) | feat(chat): show photo thumbnails and voice markers in history |
| 2026-12-04 | [`bef561b`](2026-12-04_bef561b_chore-db-align-redesign-migrations-with-producti.md) | chore(db): align redesign migrations with production |
| 2026-12-04 | [`2c631e1`](2026-12-04_2c631e1_fix-chat-start-the-voice-demo-inline.md) | fix(chat): start the voice demo inline |
| 2026-12-04 | [`8c6622d`](2026-12-04_8c6622d_feat-shopping-add-inline-quantity-controls.md) | feat(shopping): add inline quantity controls |
| 2026-12-05 | [`f12322d`](2026-12-05_f12322d_feat-api-ai-attach-a-photo-type-a-note-then-send.md) | feat(api-ai): attach a photo, type a note, then send; show the photo in the chat |
| 2026-12-05 | [`0c61aed`](2026-12-05_0c61aed_fix-api-ai-a-date-or-name-the-user-gives-wins-ov.md) | fix(api-ai): a date or name the user gives wins over the photo |
| 2026-12-05 | [`d3973f2`](2026-12-05_d3973f2_fix-api-ai-voice-input-gives-feedback-and-unders.md) | fix(api-ai): voice input gives feedback and understands Korean on an English scr |
| 2026-12-05 | [`c8f685d`](2026-12-05_c8f685d_feat-api-ai-fix-misheard-speech-by-context-and-s.md) | feat(api-ai): fix misheard speech by context and show the corrected sentence |
| 2026-12-05 | [`b091bac`](2026-12-05_b091bac_docs-api-ai-record-assistant-checks-on-supabase.md) | docs(api-ai): record assistant checks on Supabase |
| 2026-12-05 | [`cef8385`](2026-12-05_cef8385_feat-api-ai-warn-that-the-assistant-is-in-test-m.md) | feat(api-ai): warn that the assistant is in test mode |
| 2026-12-05 | [`083708a`](2026-12-05_083708a_docs-api-ai-add-prompt-plan-decision-bug-test-se.md) | docs(api-ai): add prompt, plan, decision, bug, test, session and daily logs |
| 2026-12-06 | [`dcc4989`](2026-12-06_dcc4989_feat-api-ai-turn-on-the-assistant-in-the-public.md) | feat(api-ai): turn on the assistant in the public app |
| 2026-12-06 | [`8b82c79`](2026-12-06_8b82c79_fix-assistant-keep-undo-on-partial-saves-and-hol.md) | fix(assistant): keep undo on partial saves and hold uncertain dates |
| 2026-12-06 | [`937fe42`](2026-12-06_937fe42_fix-api-ai-explain-ai-service-usage-limits-and-t.md) | fix(api-ai): explain AI service usage limits and timeouts |
| 2026-12-07 | [`d87dd1a`](2026-12-07_d87dd1a_fix-api-ai-shopping-list-from-the-assistant-name.md) | fix(api-ai): shopping list from the assistant, names as written, chat kept after |
| 2026-12-07 | [`2759dce`](2026-12-07_2759dce_feat-api-ai-the-assistant-can-snooze-reminders.md) | feat(api-ai): the assistant can snooze reminders |
| 2026-12-09 | [`ed35e7b`](2026-12-09_ed35e7b_feat-assistant-continue-item-forms-in-chat.md) | feat(assistant): continue item forms in chat |
| 2026-12-11 | [`01db78e`](2026-12-11_01db78e_feat-onboarding-guide-new-guests-through-the-app.md) | feat(onboarding): guide new guests through the app |
| 2026-12-11 | [`4760391`](2026-12-11_4760391_feat-onboarding-highlight-ai-chat-photos-and-voi.md) | feat(onboarding): highlight AI chat, photos, and voice |
| 2026-12-11 | [`5a9ae68`](2026-12-11_5a9ae68_fix-api-ai-offer-the-camera-and-the-gallery-sepa.md) | fix(api-ai): offer the camera and the gallery separately for photos |
| 2026-12-11 | [`892cff2`](2026-12-11_892cff2_docs-api-ai-camera-and-gallery-choice-bug-implem.md) | docs(api-ai): camera and gallery choice (bug, implementation, test checklist) |
| 2026-12-11 | [`35d5ae9`](2026-12-11_35d5ae9_fix-api-ai-voice-input-listens-through-pauses-an.md) | fix(api-ai): voice input listens through pauses and shows that it is recording |
| 2026-12-11 | [`5f593a9`](2026-12-11_5f593a9_docs-api-ai-voice-input-with-pauses-bug-decision.md) | docs(api-ai): voice input with pauses (bug, decision, implementation, test check |
| 2026-12-11 | [`441070a`](2026-12-11_441070a_refactor-api-ai-create-the-camera-input-on-deman.md) | refactor(api-ai): create the camera input on demand, outside the composer markup |
| 2026-12-11 | [`06f3c52`](2026-12-11_06f3c52_feat-platform-show-the-phone-notification-state.md) | feat(platform): show the phone notification state on the reminder screens |
| 2026-12-11 | [`005c7ad`](2026-12-11_005c7ad_docs-platform-phone-notification-state-on-the-re.md) | docs(platform): phone notification state on the reminder screens (implementation |
| 2026-12-11 | [`a2c73d8`](2026-12-11_a2c73d8_feat-design-say-on-the-new-item-form-and-on-home.md) | feat(design): say on the new item form and on Home that the assistant adds items |
| 2026-12-11 | [`6a9e439`](2026-12-11_6a9e439_docs-design-assistant-entry-on-the-new-item-form.md) | docs(design): assistant entry on the new item form (implementation, test checkli |
| 2026-12-11 | [`86a0233`](2026-12-11_86a0233_feat-api-ai-give-the-assistant-a-guide-to-the-ap.md) | feat(api-ai): give the assistant a guide to the app |
| 2026-12-11 | [`6ba0f84`](2026-12-11_6ba0f84_docs-api-ai-app-guide-for-the-assistant-decision.md) | docs(api-ai): app guide for the assistant (decision, implementation, test checkl |
| 2026-12-11 | [`9ce53a9`](2026-12-11_9ce53a9_feat-api-ai-attach-up-to-four-photos-to-one-assi.md) | feat(api-ai): attach up to four photos to one assistant message |
| 2026-12-11 | [`7c7abbe`](2026-12-11_7c7abbe_docs-api-ai-several-photos-in-one-message-decisi.md) | docs(api-ai): several photos in one message (decision, implementation, test chec |
| 2026-12-11 | [`e21a626`](2026-12-11_e21a626_feat-platform-remind-later-buttons-on-phone-noti.md) | feat(platform): remind-later buttons on phone notifications |
| 2026-12-11 | [`45e4d91`](2026-12-11_45e4d91_docs-platform-remind-later-buttons-on-notificati.md) | docs(platform): remind-later buttons on notifications (decision, implementation, |
| 2026-12-11 | [`be6e67d`](2026-12-11_be6e67d_docs-platform-plan-for-an-android-apk-of-the-app.md) | docs(platform): plan for an Android APK of the app |
| 2026-12-11 | [`f94b91d`](2026-12-11_f94b91d_docs-platform-apk-plan-mark-unverified-points-an.md) | docs(platform): APK plan, mark unverified points and state where the request cam |
| 2026-12-11 | [`da000bf`](2026-12-11_da000bf_docs-platform-apk-plan-name-who-asked.md) | docs(platform): APK plan, name who asked |
| 2026-12-11 | [`a1e67b7`](2026-12-11_a1e67b7_refactor-api-ai-add-the-recording-bar-from-showl.md) | refactor(api-ai): add the recording bar from showListening, leave the composer m |
| 2026-12-11 | [`1322d6e`](2026-12-11_1322d6e_test-api-ai-keep-the-several-photos-tests-next-t.md) | test(api-ai): keep the several-photos tests next to the other request and messag |
| 2026-12-11 | [`906e01d`](2026-12-11_906e01d_docs-platform-prompt-plan-session-and-daily-log.md) | docs(platform): prompt, plan, session and daily log for the usability session 2  |
| 2026-12-11 | [`eb5f37c`](2026-12-11_eb5f37c_docs-platform-daily-log-wording.md) | docs(platform): daily log wording |
| 2026-12-11 | [`46a453e`](2026-12-11_46a453e_feat-inventory-choose-and-change-when-to-be-remi.md) | feat(inventory): choose and change when to be reminded to buy |
| 2026-12-11 | [`203ee25`](2026-12-11_203ee25_docs-inventory-reminder-time-of-a-shopping-entry.md) | docs(inventory): reminder time of a shopping entry (implementation, test checkli |
| 2026-12-11 | [`23b1534`](2026-12-11_23b1534_feat-api-ai-the-assistant-can-archive-items-tick.md) | feat(api-ai): the assistant can archive items, tick purchases and move items bet |
| 2026-12-11 | [`4dea7ba`](2026-12-11_4dea7ba_docs-api-ai-assistant-archive-bought-and-categor.md) | docs(api-ai): assistant archive, bought and category actions (decision, implemen |
| 2026-12-11 | [`52cc691`](2026-12-11_52cc691_chore-api-ai-use-the-same-service-worker-cache-v.md) | chore(api-ai): use the same service worker cache version as the other open branc |
| 2026-12-11 | [`6b64f00`](2026-12-11_6b64f00_fix-inventory-real-deadline-after-opened-today-h.md) | fix(inventory): real deadline after Opened today, Home when reminders are put of |
| 2026-12-11 | [`844692f`](2026-12-11_844692f_docs-inventory-quote-the-past-date-note-as-it-is.md) | docs(inventory): quote the past-date note as it is shown in the app |
| 2026-12-11 | [`da0587f`](2026-12-11_da0587f_feat-api-ai-asked-to-remove-a-shopping-entry-the.md) | feat(api-ai): asked to remove a shopping entry, the assistant ticks it off (no d |
| 2026-12-11 | [`cac4cfa`](2026-12-11_cac4cfa_fix-api-ai-assistant-text-box-grows-keyboard-sta.md) | fix(api-ai): assistant text box grows, keyboard stays away from the answer on ph |
| 2026-12-12 | [`afdec72`](2026-12-12_afdec72_docs-team-backfill-the-project-record-from-the-t.md) | docs(team): backfill the project record from the team chat, commit history and c |
| 2026-12-12 | [`d1377e2`](2026-12-12_d1377e2_docs-team-interviews-test-script-findings-per-co.md) | docs(team): interviews, test script, findings, per-commit and per-screen records |
