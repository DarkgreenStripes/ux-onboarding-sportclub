# Screenshot inventory

Last reviewed: 20/12/2026 (second audit, four phases). Wireframes are functional references only, not visual acceptance screenshots.

## Real app captures (Expo Go / Android emulator `emulator-5554`, 1080×2400)

| File | What it proves | Limitation |
| --- | --- | --- |
| `US1_S1_redesign_emulator.png` | US1 S1 renders as a full-width native app surface with the Field Notes design. | Only US1 S1 certified visually in the earlier pass. |
| `S2_O1_step1_emulator.png` | O1 step 1 exact text, `Skip tour`, `Next`. | Tour restart from S2 `?` not certified (see failures). |
| `S2_O1_step2_emulator.png` | O1 step 2 exact text. | — |
| `S2_O1_step3_emulator.png` | O1 step 3 exact text and `Done`. | — |
| `S2_after_O1_emulator.png` | S2 after `Done`; tour gone. | — |
| `S2_after_skip_emulator.png` | S2 after `Skip tour`; tour gone. | — |
| `S9_marked_emulator.png` | S9 entered by 1-second long press; one tile marked, `Select all`, `Cancel` and `Delete` visible. | O2 tip not shown on this route; see failures. |
| `S11_confirm_emulator.png` | S11 `Delete selected users?`, `Cancel` above `Confirm`. | — |
| `S7_O3_emulator.png` | S7 empty state with the exact O3 banner and both buttons. | O3 reopen from S7 `?` not certified; see failures. |
| `S2_after_create_emulator.png` | S2 immediately after a valid S3 Create: grid collapsed to one narrow column. | **FAIL** — layout regression, see measurements. |
| `S2_after_valid_create_emulator.png` | Second controlled valid Create → S2; same collapse. | **FAIL** — reproducible. |
| `S2_after_load_examples_emulator.png` | S2 after O3 `Load examples`; grid width restored but filter row narrow. | Partial: grid stable, filters FAIL. |
| `S2_after_filter_clear_emulator.png` | S6 `Delete search filters` returned to S2 and cleared the filters. | Grid still collapsed from the earlier Create. |
| `E1_from_S3_emulator.png` | E1 from S3 with the five exact messages and `Cancel` / `Create`. | — |
| `E1_from_S5_emulator.png` | E1 from S5 with `Cancel` / `Save changes` and preserved values. | — |
| `S6_no_results_emulator.png` | S6 with one `Delete search filters` and no `Go back`. | — |

## Wireframe-derived reference images (not app captures)

| File | What it is |
| --- | --- |
| `S9_reference.png`, `S10_reference.png`, `S11_reference.png` | Copies of the wireframes from `3-wireframes/final/`. |

## Certified in this pass

O1 three-step copy and Skip/Next/Done; O3 banner copy and both buttons; S9 Cancel clears marking
and a short tap opens S4 while only the 1-second long press re-enters S9; S6 single filter-reset
control; S3/S5/E1 validation copy, Cancel placement and preserved values; MyUsers-only tab
navigation; US1 button and US1-only `Back to US2`.

## Still failing / not certified (HISTORICAL — superseded by the 2026-12-20 audit section below; exact old failures in `../transcripts/emulator-verification.md`)

- S2/S7/S9 grid and filter geometry is unstable after Create: measured `grid-scroll` 371.4 dp clean
  vs **115 dp** after Create, `first-tile-host` 115 dp vs **35.4 dp**, `filter-row` 371.4 dp vs
  **220.2 dp**. A profile tap does not repair it in this pass.
- The S2 `?` and S7 `?` dropdown items have invalid bounds (`bottom < top`), so O1 restart and O3
  reopen could not be tapped on the emulator.
- O2 tip was never displayed: the only route to S9 in the product is a long press that already
  selects a user, and the S1 profile button is disabled, so the first-S9-open-with-no-selection
  case is unreachable.
- O3 `Start empty` was not exercised because the S7 `?` cannot reopen the banner.

## Second audit — four phases, verified on emulator 20/12/2026

Fresh run: `pm clear host.exp.exponent`, Expo Go on `exp://127.0.0.1:8090`, 1080×2400.
Commands and exact bounds are in `../transcripts/second-audit-four-phases-emulator.txt`.
These captures supersede the historical failures listed above.

| File | What it proves |
| --- | --- |
| `S2_O1_step1_audit_emulator.png` | O1 step 1 exact text and Skip/Next, unchanged. |
| `S2_O1_step2_audit_emulator.png` | O1 step 2 exact text, unchanged. |
| `S2_O1_step3_audit_emulator.png` | O1 step 3 exact text, unchanged. |
| `S2_role_options_audit_emulator.png` | Select Role list is exactly `roles.json`: Regular user, Athlete, Staff, Coach, Owner, Admin. |
| `S2_date_monday_audit_emulator.png` | Calendar with Monday-first row Mo Tu We Th Fr Sa Su; future days 21–31 Dec 2026 disabled (`enabled=false` in the UI hierarchy). |
| `S3_email_typed_audit_emulator.png` | Email typed with leading/trailing spaces and mixed case; raw text `' Test.User@GMAIL.COM '`. |
| `S3_filled_audit_emulator.png` | S3 with new DateField (`20/12/2026`) and SelectField (`Coach`). |
| `S4_normalized_profile_audit_emulator.png` | Saved profile shows `test.user@gmail.com` and trimmed `Mary Jane`; Edit/Delete equal-height ActionRow. |
| `S5_email_keyboard_audit_emulator.png` | Email keyboard with `@`, lowercase letters and no autocorrect underline. |
| `S9_O2_tip_audit_emulator.png` | O2 modal with exact tip copy and `Got it` on first marked entry. |
| `S9_actionrow_audit_emulator.png` | S9 footer Delete/Add and Select all/Cancel rows with valid bounds; no duplicate "My Users" title. |
| `S10_actionrow_audit_emulator.png` | S10 footer Delete/Add and derived Select all; no duplicate title. |
| `S11_confirm_audit_emulator.png` | S11 `Delete selected users?`, `Cancel` above `Confirm`, no note. |
| `S7_empty_O3_audit_emulator.png` | Deleting all users routes to S7 with the exact O3 banner and both buttons. |
| `S7_after_start_empty_audit_emulator.png` | `Start empty` dismisses the O3 banner; S7 `?` reopens it and `Load examples` returns to S2. |
| `E1_validation_audit_emulator.png` | E1 with the five exact errors and Cancel/Create; Cancel returns to S3. |

Certified in this pass: O1 copy/order; O2 tip; O3 banner, Start empty, `?` reopen and Load examples;
role list unified; Monday calendar and disabled future dates; email/name normalization; keyboard
props visible; `note` removal; duplicate title removal; ActionRow equal heights; delete-all routes
to S7; clean grid metrics `371.4/371.4/371.4` with `first-tile-host 115` after create, delete and
load examples. E1 messages and routes remain correct.
