# plan.md · Step 4 — Expo migration, S9/S10/S11 and O1/O2/O3

## Instrumentation added for the 19/12/2026 emulator verification

The only implementation change in this pass is non-functional measurement code:
`app/src/lib/layout-log.js` plus `onLayout` callbacks on the root (`PhoneShell`), the filter row
(`SearchFilters`), the grid ScrollView, its host and the first tile (`SelectionGrid`), and route
logging in `App.jsx`. It emits `[LAYOUT]` / `[NAV]` lines to `logcat`; it does not change UI,
navigation, data or onboarding behavior. Results and measured bounds are in
`transcripts/emulator-verification.md`. No layout "fix" was attempted: the grid/filter regression
is reported as FAIL with measurements, not claimed as repaired.

## 1. What was requested (clean prompt, read first)

The app must move from React + Vite + Tailwind to **React Native + Expo SDK**, JSX only, openable in
Expo Go. Add three screens that exist in the final wireframe but not in the old app (S9 Marked
users, S10 All selected, S11 Delete confirmation) and three onboarding elements with exact copy
from `1-onboarding.md`: O1 guided tour on S2, O2 contextual tip on S9, O3 example-data banner on S7.
Only two new dependencies: `react-native-spotlight-tour@4.0.0` and its peer `react-native-svg`.

## 2. Plan I would have accepted, and my corrections

| # | Naive plan | Correction I applied | Why |
|---|---|---|---|
| 1 | Keep `index.html`, `vite.config.js`, `main.jsx`, Tailwind classes and `theme.css`. | Delete Vite output; add `app.json` + `index.js` with `registerRootComponent`; replace every DOM element with `View`, `Text`, `Pressable`, `ScrollView`, `FlatList` and `StyleSheet`. | Expo Go has no DOM and no Tailwind build step. |
| 2 | Reuse Tailwind `theme.css` tokens. | Move `DESIGN.md` colours into `src/design-tokens.json` and `src/theme.js`; every component imports tokens. | Zero hex in components, one source of truth. |
| 3 | Use Joyride, already known from the web prototype. | Use `react-native-spotlight-tour@4.0.0` with `AttachStep` on real controls and `react-native-svg` through `npx expo install`. | Joyride is web-only; `2-library.md` chose Spotlight-tour for RN. |
| 4 | Keep pagination `1 2 3 >` in S2 and add S9 as another list. | S2 becomes a scrollable grid of all users; S9 is the marked-state grid with circular green checks, Select all and Mass delete. S10 shows every tile marked and S11 the confirmation. | Final wireframe `S2_grid.png`, `S9.png`, `S10_select_all.png`, `S11.png`. |
| 5 | Fire O1 on app launch. | O1 starts only when the owner presses `I want to manage my users` on S1 and S2 opens the first time with at least one user; `o1-tour-done` in AsyncStorage prevents it from returning. Help reopens it. | `1-onboarding.md` and the brief: no launch checklist, no explanatory slides. |
| 6 | Show O2 on S9 and O3 on S7 every time. | O2 first S9 open, ends with `Got it` or first selection; O3 first S7 open with no users, ends with either button and `Load examples` adds the eight JSON users. `o2-tip-done`, `o3-example-hidden` persist. Help reopens both. | One tip per screen, no stacking. |
| 7 | Let Confirm in S11 delete immediately from the component. | `ConfirmDialog` stays presentational; S11 receives `onConfirm`, removes selected users in `App.jsx` and returns to S2; Cancel returns to S9. | Components never own data or navigation. |
| 8 | Add Reanimated or a router for navigation. | None: a `route` state in `App.jsx` plus `navigate(id)` props. | The brief forbids new dependencies and the kit uses container-based navigation. |

## 3. Final structure

```
app/
  app.json, index.js, package.json
  src/
    App.jsx                     state, route, Help toggle, Reset demo, tour refs, AsyncStorage
    theme.js, design-tokens.json
    data/  club.json, roles.json, users.json (8), news.json
    lib/   validation.js, onboarding.js
    tours/ O1Tour.jsx
    components/
      atoms/       Button, TextField, Label, Chip, Avatar, Icon, CircleCheck
      molecules/   LabeledField, CheckboxRow, SearchFilters, UserRow, RoleOption, Pagination,
                   SelectableTile, SelectAllButton, MassDeleteButton
      organisms/   BrandHeader, BottomTabs, UserList, UserForm, NewsCarousel, ConfirmDialog,
                   SelectionGrid
      templates/   PhoneShell, ScreenTemplate
    pages/01/      S1, E1, S2, E2, S3, S4, E4, S5
    pages/02/      S1…S11 and E1
```

## 4. Verification planned

- `npx expo start` boots and Expo Go QR/connection options appear.
- No `.ts`/`.tsx`, no hex in components, no data/route imports in components.
- O1: three steps in order with `Skip tour`, `Next` and `Done`; persistence and Help reopen.
- O2: one tip with `Got it`; ends with tap or first selection; Help reopens.
- O3: banner with `Load examples` / `Start empty`; both remove it; no banner on S2 and no checklist on S1.
- Mass delete always opens a confirmation; Cancel never deletes.
- Screenshots and session transcript in `4-onboarding/4-components/`.

## 5. Improvements applied after the first Expo pass

- First Expo pass used a 360×800 mock-device presentation with a restrained demo toolbar. Sara
  rejected it; section 6 supersedes this with the full native mobile surface. This line is kept
  only as history, not as the accepted layout.
- Reworked `ConfirmDialog` to avoid wrapping a button inside another pressable and to keep
  Cancel above Confirm with equal secondary/destructive actions.
- Implemented drag-through selection in `SelectionGrid` by testing touch coordinates against
  each tile in the grid; `SelectableTile` no longer starts drag selection on every press-in.
- Removed remaining Spanish labels/comments from source UI and replaced them with English copy.
- Removed web-only scripts and direct web dependencies from `app/package.json`.
- Replaced the first-pass O1 stop behavior so the persisted key is written when the spotlight tour
  is stopped rather than at tour launch.
- Added source-policy and Metro Android bundle checks to the handoff workflow.

## 6. Complete visual redesign

Sara rejected the nested phone/mock-device presentation. The 4-onboarding wireframes are now used
only as functional references. The implemented redesign uses the full native mobile viewport,
native safe areas, warm surfaces, deep-green actions, lime accent states and rounded native
controls. `DESIGN.md` was replaced by `SportClub · Field Notes` 2.0 and tokens moved to
`app/src/design-tokens.json`.

- Removed fake status bars and phone/bezel framing from `PhoneShell`.
- Removed the persistent demo toolbar from the app root.
- No global Help, story switcher, reset button or onboarding toggle was added. The app keeps a
  compact US1 button at top-left; Reset demo and the onboarding toggle exist only as functions in
  code, not as visible controls. S2 has a local `?` to restart O1 and S7 has a local `?` to show O3;
  S9 has no reopen control for O2.
- Restyled brand, headers, cards, inputs and action surfaces.
- Emulator-validated US1 S1 with Expo Go and saved the real app capture.
