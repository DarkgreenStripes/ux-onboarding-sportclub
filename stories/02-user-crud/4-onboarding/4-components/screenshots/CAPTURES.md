# Screenshot inventory

Last reviewed: 19/12/2026. Wireframes are functional references only, not visual acceptance screenshots.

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

## Still failing / not certified (exact failures in `../transcripts/emulator-verification.md`)

- S2/S7/S9 grid and filter geometry is unstable after Create: measured `grid-scroll` 371.4 dp clean
  vs **115 dp** after Create, `first-tile-host` 115 dp vs **35.4 dp**, `filter-row` 371.4 dp vs
  **220.2 dp**. A profile tap does not repair it in this pass.
- The S2 `?` and S7 `?` dropdown items have invalid bounds (`bottom < top`), so O1 restart and O3
  reopen could not be tapped on the emulator.
- O2 tip was never displayed: the only route to S9 in the product is a long press that already
  selects a user, and the S1 profile button is disabled, so the first-S9-open-with-no-selection
  case is unreachable.
- O3 `Start empty` was not exercised because the S7 `?` cannot reopen the banner.
