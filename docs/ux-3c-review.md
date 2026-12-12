# 3C review of the new app (Consistency, Clarity, Control)

> Round 2, on the app after the redesign (13 Dec 2026): `docs/implementation/2026-12-13_design_three-c-review-round-2.md`.

Review of every screen of the app in `app/`, 29 Nov 2026. Done by reading the code and by
screenshots of all 15 screens at phone size (390 × 844), with sample data.

- **Consistency**: the same element looks and behaves the same everywhere; elements that act the same look the same.
- **Clarity**: the screen can be understood without instructions.
- **Control**: the person can undo, go back and adjust.

Status: **Fixed** = changed in this round. **Kept** = looked at and left as it is, with the reason.

## Consistency

| # | Finding | Where | Status |
|---|---|---|---|
| C1 | Rows that open another screen, rows that open a choice and rows that only show a value all look identical; none shows it can be tapped. | More | **Fixed**: every tappable row ends in a `›` chevron; the current value sits before it in grey. |
| C2 | The back button says "Home", "Back" or a category name, but always goes to the previous screen. From Home → item it said "Fridge" and went to Home. | all screens | **Fixed**: always "Back". |
| C3 | Two controls doing the same thing: "Back" top-left and "Done" top-right. | Reminders, Customize | **Fixed**: one "Back"; a line says changes are saved automatically. |
| C4 | The × icon means "close" in dialogs, but "delete" on reminders, categories and shopping entries. On a reminder, × (delete) sits next to ^ (close). | Reminders, Categories, Shopping | **Fixed**: deleting uses a bin icon everywhere; × is no longer used for delete. |
| C5 | Grey filled buttons mean "Cancel" in dialogs, but also "Add to shopping list", "Move to archive", "Remind me later". | Item, Reminders list | **Fixed**: one button system: blue filled = the main action of a screen (at most one); white outlined = other actions; grey = Cancel in dialogs only; red = something that cannot be undone (delete forever, discard typed changes, sign out of a guest account). |
| C6 | A selected chip is black in filters but blue in the item form. | List, Edit | **Fixed**: selected = blue everywhere. |
| C7 | Removing things worked four different ways: confirm without Undo (category), no confirm and no Undo (shopping entry, clear chat), Undo only (reminder, archive). | Categories, Shopping, Assistant | **Fixed**: one rule. Anything that can be brought back happens at once with Undo. Only permanent deletion (Delete forever, Empty the archive) asks first. |
| C8 | Four labels for one action: "Add an item by hand", "Add manually", "Add item", plus a second link right under the button. | Home, Assistant, List | **Fixed**: "Add item by hand" on Home and Assistant; the list button keeps "Add item" / "Add to Fridge"; the duplicate link is gone. |
| C9 | Section links say "See all", "Open" or "Edit" for the same kind of jump. | Home | **Fixed**: "See all" for lists; "Edit" only where you manage the set. |
| C10 | The assistant demo had two blue main buttons. | Assistant | **Fixed**: both outlined. |
| C11 | Reminder settings for one item and the list of due items were both titled "Reminders". | Reminders, bell tab | **Fixed**: the item screen is "Reminder settings". |
| C12 | Language is a bare link on the first screen and a value row in More. | Welcome, More | **Fixed**: the same two-part switch "English / 한국어" in both places. |

## Clarity

| # | Finding | Where | Status |
|---|---|---|---|
| K1 | Language row reads as information; tapping "English" silently switches to Korean, and the other language is never named. (Reported by Antonina.) | More, Welcome | **Fixed**: both languages are visible as a switch; the active one is highlighted. |
| K2 | Home and Customize sections are shown by unlabeled checkboxes; it is not clear what ticking does. | Customize | **Fixed**: each row has a "Hide" or "Show" button. |
| K3 | More mixes lists, reminder settings, family and app settings in unnamed blocks. | More | **Fixed**: blocks have headings (Lists, Reminders, Home and family, App). |
| K4 | The Undo bar stays on the next screens and covers content (the "Add item" button, settings rows). | all | **Fixed**: it disappears when you move on to another screen after it appeared, and has a × to close it. |
| K5 | "Remind me later" offers only fixed times from 1 hour up. (Reported by Antonina.) | Reminders list | **Fixed**: 5 min, 15 min, 1 hour, tonight, tomorrow, 3 days, and "Other time…" with any number of minutes, hours or days and a preview of when it comes back. |
| K6 | Filter chips run off the screen with no sign that they scroll. | List | **Kept**: the row scrolls sideways and the cut-off chip shows there is more; fewer chips would remove useful filters. |
| K7 | The Home buttons for search and More are icons only. | Home | **Kept**: both have spoken labels for screen readers and are the usual symbols; revisit if testers miss them. |

## Control

| # | Finding | Where | Status |
|---|---|---|---|
| R1 | Cancel in the item form drops typed changes without asking. | Edit | **Fixed**: if anything was changed, it asks "Discard your changes?" with "Keep editing". |
| R2 | Dialogs can only be closed with their Cancel button. | all dialogs | **Fixed**: Escape and tapping outside the dialog also cancel. |
| R3 | No Undo after: deleting a shopping entry, deleting or renaming a category, renaming the home, putting an item back from the archive, going back to the default reminders, resetting Home, clearing the chat. | various | **Fixed**: all of these now show Undo. |
| R4 | Reminder changes are saved as you type, but nothing says so. | Reminders | **Fixed**: "Changes are saved automatically" under the title. |
| R5 | Permanent deletion and emptying the archive. | Item, Archive | **Kept**: confirmation with the words "cannot be undone"; there is nothing to undo. |
| R6 | Language, date format and "when a reminder is made a default" can be changed back at any time. | More | **Kept**: already in place. |

## Rules to keep from now on

1. One blue filled button per screen at most; other actions outlined; grey only for Cancel in dialogs; red only for what cannot be undone.
2. Reversible = do it now and offer Undo. Irreversible = ask first and say so.
3. × closes, the bin deletes, `›` opens something.
4. The back button always says "Back" and goes to the previous screen.
5. A setting shows its current value; a choice between two or three things is a switch with all options visible.

## How this was checked

- `tests/e2e.py`: 65 checks in a headless browser against the in-memory back end, including every **Fixed** row above.
- Screenshots of all screens before and after the changes, compared side by side.
- Not checked: a real phone, a screen reader, and the real database for the new Undo actions.
