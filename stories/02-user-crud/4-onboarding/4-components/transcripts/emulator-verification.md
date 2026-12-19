# Emulator verification transcript — 19/12/2026

Device: `emulator-5554` (`sdk_gphone16k_x86_64`), 1080×2400. Expo Go
`host.exp.exponent`, project opened with `exp://127.0.0.1:8090` after
`adb reverse tcp:8090 tcp:8090`. Metro started from `app/` with
`npx expo start --port 8090 --host lan`.

Instrumentation added before the run (implementation change, see `../plan.md`):

- `src/lib/layout-log.js` — `logLayout(part, event)` logs `[LAYOUT] {screen, part, x, y, width, height}`
  in dp, and `setLayoutScreen()` tags the current route.
- `PhoneShell` root `View`, `SearchFilters` role/search row, `SelectionGrid` `ScrollView`, grid host
  and first tile host call `logLayout`. `App.jsx` logs `[NAV] <story>-<route>` on each change.

Commands used (representative):

```bash
adb devices -l
adb reverse tcp:8090 tcp:8090
adb shell pm clear host.exp.exponent
adb shell am start -a android.intent.action.VIEW -d "exp://127.0.0.1:8090"
adb shell input tap 540 2168      # Expo Go Continue
adb shell input tap 235 1285      # Reload
adb shell uiautomator dump /sdcard/ui_cur.xml
adb shell cat /sdcard/ui_cur.xml  # bounds from XML, never screenshot scaling
adb shell input tap X Y
adb shell input swipe X Y X Y 1100   # 1-second long press
adb exec-out screencap -p > /tmp/opencode/<name>.png
adb logcat -d -t 2000 | grep -E '\[NAV\]|\[LAYOUT\]'
```

## Measured geometry (dp, from `[LAYOUT]` logs)

| Moment | root | filter-row | grid-scroll | grid-host | first-tile-host |
| --- | --- | --- | --- | --- | --- |
| S2 clean mount (after `pm clear`, users=8) | 411.4 × 870.1 | 220.2 × 54.1 | 371.4 × 380.2 | 371.4 × 477 | 115 × 153.5 |
| S2 later clean mount | 411.4 × 870.1 | 371.4 × 54.1 | 371.4 × 380.2 | 371.4 × 549 | 115 × 177.9 |
| S2 after valid Create (`[NAV] 02-S2` at 19:34:11) | 411.4 × 870.1 | **220.2 × 54.1** | **115 × 380.2** | **115 × 153.5** | **35.4 × 153.5** |
| S2 after O3 `Load examples` (19:30:45) | 411.4 × 870.1 | **220.2 × 54.1** | 371.4 × 380.2 | 371.4 × 477 | 115 × 153.5 |
| S2 after filter clear (19:35:08) | 411.4 × 870.1 | **220.2 × 54.1** | **115 × 380.2** | **115 × 153.5** | **35.4 × 153.5** |
| S7 empty (19:30:26) | 411.4 × 870.1 | — | — | — | — |
| S9 / S10 / S11 / S3 / S4 / S5 / E1 | 411.4 × 870.1 each | — | — | — | — |

The clean-mount filter row was measured twice with different widths (220.2 and 371.4), so even the
baseline is not stable. After Create the grid collapses to one tile width; this was reproduced
twice and the screenshot shows names truncated to `A` / `...`.

## Sequence results

1. **O1 — PASS for the tour itself, FAIL for restart.** UI hierarchy showed step 1
   `1 of 3 · Add your first user here. They get an email to log in.` with `Skip tour` and `Next`
   (bounds `Skip tour [47,1745][209,1799]`, `Next [708,1745][792,1799]`); step 2 exact text and
   `Next`; step 3 `3 of 3 · Use filters when the club grows.` with `Done`. Both `Done` and `Skip tour`
   ended it and no automatic re-show was observed. The S2 `?` menu item `Restart O1 user-list tour`
   had bounds `[475,502][1005,462]` (bottom < top, zero/negative height): the tap could not be
   delivered, so restart is **FAIL**.
2. **O2 — FAIL / unreachable.** S9 entered by 1-second long press always has `selectedIds.length > 0`,
   which the app treats as "first selection ends O2"; the exact tip
   `Press and hold to select users · drag to mark more.` with `Got it` was never displayed. The S1
   `I want to check my profile` button is `disabled` (`onPress={() => null}`), so there is no
   product route to S9 without a selection. There is no reopen control on S9 (correct), but the
   element itself cannot be certified.
3. **O3 — PASS for the banner, FAIL for reopen/Start empty.** After mass delete, S7 showed the exact
   banner `Example data · Load 8 sample users to see how the grid works.` with `Load examples`
   `[142,850][940,907]` and `Start empty` `[144,1018][936,1075]`. `Load examples` added the eight
   seed users and routed to S2 (log `[NAV] 02-S2`). The S7 `?` item `Show O3 example data help` had
   bounds `[475,452][1005,412]` (bottom < top) and could not be tapped, so reopen and `Start empty`
   were **not certified**.
4. **Grid/filter stability — FAIL.** Measured values above: after valid Create the grid-scroll is
   115 dp instead of 371.4 dp and the first tile host 35.4 dp instead of 115 dp; the filter row is
   220.2 dp instead of 371.4 dp. The screenshot `S2_after_valid_create_emulator.png` shows a single
   narrow column. Loading examples restores grid width but not filter width.
5. **S9 Cancel — PASS.** With one tile marked, `Cancel` `[396,1196][1028,1253]` cleared marks, hid
   `Select all`/`Cancel`/`Delete`, returned to S2 (`[NAV] 02-S2`); a short tap on the tile opened S4,
   and a subsequent 1-second long press re-entered S9 with marking. Capture `S9_marked_emulator.png`.
6. **S6 — PASS.** One functional `Delete search filters` `[102,1019][978,1076]`, no `Go back`;
   tapping it cleared name/role/date and returned to the full S2 grid. Capture
   `S6_no_results_emulator.png`.
7. **S3/S5/E1 — PASS.** S3 showed light-grey placeholders (`e.g. Alex`, `e.g. Morgan`,
   `name@example.com`, `DD/MM/YYYY`, `e.g. Coach or Athlete`) and `Cancel [102,2107][477,2164]`
   beside `Create [601,2107][982,2164]`. Empty Create produced E1 with the five exact messages and
   `Create` primary; Cancel returned to S3 with values preserved. S5 included join date with
   `Cancel` beside `Save changes`; empty name produced E1 with `Save changes` primary, values
   preserved, and Cancel returned to S4. Captures `E1_from_S3_emulator.png`, `E1_from_S5_emulator.png`.
8. **Navigation — PASS.** US2 is the default; compact US1 button `[32,16][171,100]` is present on
   every screen and works when tapped below the status bar (`y=90`); `Back to US2` appears only in
   US1. UI hierarchy reports `Dashboard`, `Notifications`, `Profile` tabs `enabled="false"` and
   `MyUsers` `enabled="true"`; tapping Dashboard left S4 unchanged and tapping MyUsers routed S2.

## Exact remaining failures

- Unstable S2 grid/filter geometry after Create and after Load examples (measurements above).
- S2 `?` O1 restart item has invalid bounds `[475,502][1005,462]`.
- S7 `?` O3 reopen item has invalid bounds `[475,452][1005,412]`.
- O2 tip unreachable / never shown; S1 profile button disabled.
- `Start empty` not exercised because O3 cannot be reopened.
- No real phone (Expo Go on physical device) was available; only `emulator-5554`.
