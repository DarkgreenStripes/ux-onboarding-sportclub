# Handoff to opencode: complete visual redesign

## Segunda auditoría — cuatro fases, verificada en emulador (20/12/2026)

Estado: **implementado y certificado en `emulator-5554` (1080×2400, Expo Go, puerto 8090)**.
Evidencia completa: `transcripts/second-audit-four-phases-emulator.txt` y las capturas
`*_audit_emulator.png` listadas en `screenshots/CAPTURES.md`.

Fase 1 — `ActionRow` (nuevo) y filas de S4, S9, S10:
  - S4 Edit `[100,817][481,874]` / Delete `[601,817][982,874]` (altura igual, 57 px).
  - S9 Delete/Add y Select all/Cancel; S10 Delete/Add y Select all derivado.
  - Sin título "My Users" duplicado en S9/S10.

Fase 2 — validación y normalización (`lib/validation.js`, `App.jsx` `saveUser`):
  - `normalizeEmail` e `isFutureDate` nuevos; fecha futura rechazada: "Join date cannot be in the future.".
  - Email `' Test.User@GMAIL.COM '` guardado como `test.user@gmail.com`; nombres con `trim()`.
  - Cancel de E1 vuelve a S3; sin cambios en claves AsyncStorage ni textos O1/O2/O3.

Fase 3 — desplegables (`SelectField`, `DateField` nuevos; `UserForm`, `SearchFilters`):
  - Roles de filtros = `roles.json` (Regular user, Athlete, Staff, Coach, Owner, Admin).
  - Calendario lunes primero con fila Mo–Su; días futuros deshabilitados (`enabled=false`).
  - S5 conserva "Enter join date".

Fase 4 — props de teclado (`TextField`, `LabeledField`, `UserForm`):
  - Email: `keyboardType="email-address"`, `autoCapitalize="none"`, `autoCorrect={false}`,
    `autoComplete="email"`; nombre y apellido `autoCapitalize="words"`.
  - Captura `S5_email_keyboard_audit_emulator.png`: teclado con `@`, minúsculas y sin subrayado.

Aparte — `theme.js` usa `layout.pageGutter` en el footer; placeholders `colors.muted`; se
eliminaron los `note` de S2/S9/S10/S11; borrar todos los usuarios en S11/S10 lleva a S7 (no S2).
Métricas tras create, delete-all y load-examples: `attach-filter/filter-row/attach-grid 371.4`,
`grid-scroll/grid-host 371.4`, `first-tile-host 115`, footer x=20.2. Sin regresión de layout.
`4-components/prompt.md` permanece sin cambios. No se añadieron dependencias ni TypeScript.

## Correcciones aplicadas desde Claude (19/12/2026)

- S2 now gives each O1 AttachStep host a numeric width:
  `windowWidth - layout.pageGutter * 2`, with `layout.pageGutter = 20`.
- Temporary `onLayout` logging was added to S2 footer/filter/grid AttachStep child hosts.
- S10 derives `allSelected` from props instead of forcing it true.
- S9 passes its real `onLongPress` callback.
- The central `navigate` reset clears stale `form`/`editingId` when routing to S3.
- The 250 ms O1 timing, AttachStep indexes/order, route key, onboarding copy/keys and 2-scroll
  structure were not changed.
- Claude's proposed grid refactor (Fase 2, removing percentages) is deferred until Fase 0 widths
  are measured and the AttachStep-host hypothesis is confirmed/disproved.
- No emulator fix is claimed; rerun and document measurements before acceptance.

## Audit de lo nuevo realizado por opencode (2026-12-19)

Este apartado debe prevalecer sobre detalles antiguos del mismo fichero que sean contradictorios.
El app actual contiene trabajo nuevo que no estaba descrito completamente en las anteriores
secciones:

- S2 and S7 `?` now open modal help menus implemented on-page; S2 contains "Restart O1 user-list
  tour", S7 contains "Show O3 example data help".
- O2 is now a modal on S9 with exact tip copy and Got it.
- S7/S2 first-state routing and O3 actions are present in `App.jsx`.
- Runtime layout instrumentation was added in `layout-log.js`, `PhoneShell`, `SearchFilters` and
  `SelectionGrid`, plus `console.log` navigation/O2 traces. These are diagnostics, not a fix.
- SelectionGrid has explicit grid `onLayout`, ScrollView `onLayout` and first-host `onLayout`,
  intended for emulator diagnosis.

Verified from source (not by claiming emulator success):

- Expo Doctor in the workspace was 20/20 at the last run.
- O1 uses a provider ref and an O1 effect with a 250 ms start timer and 350 ms done timer.
- S2/S7/S9 help menus are modals, not dropdowns anchored as inline overlays.
- O2 is modal instead of an in-page banner in the current S9 implementation.
- O3 remains banner/modal? S7 is still an in-page banner plus S7 `?` modal.
- Empty routing: `navigate('S2')` is redirected to S7 when `users.length === 0`, and S2 route
  redirects to S7 by effect.
- S9 Cancel routes to S2 and clears selectedIds/drag state in `App.jsx`.

Do not trust handoff assertions that conflict with this audit:

1. The layout section above alternates 26.66%, 31% and 31.5%; that is historical and unresolved,
   not a final specification.
2. "O2 is in-page" statements are stale: current S9 source uses `Modal`.
3. "S2/S7 ? is an inline dropdown" statements are stale: current source uses modals.
4. No handoff line may claim O1/O2/O3 or layout as verified by emulator unless there are fresh
   emulator captures and measured bounds proving it.
5. The current app has diagnostic `console.log`/layout logging. Opencode should run it, collect
   measurements, remove or gate debug logging before delivery, and document what it learned.

## Prioridad de revisión pendiente

- Run clean create/delete/load-examples transitions and record root/filter/grid/tile layouts.
- Verify S9 Cancel end-to-end and whether stale post-long-press tap suppression blocks later taps.
- Verify O1 ref/start timing, `o1Done` 350 ms timer and S2 modal help reopen.
- Verify O2 modal dismissal and first-selection behavior.
- Verify O3 initial/ reopen behavior and AsyncStorage keys.
- Verify O1/O2/O3 exact source text against `1-onboarding.md`.

## Errores no arreglados

Los siguientes problemas no están resueltos y no deben aparecer en documentación como corregidos:

- **Grid en S2/S9:** no se ha encontrado una solución estable para que los perfiles y el grid
  encajen correctamente en la pantalla en todos los estados. El ancho puede romperse al abrir S2,
  después de crear un usuario, después de eliminar usuarios/cargar el estado vacío y en el cambio
  entre S2/S7/S9. Seleccionar un perfil o navegar puede hacer que el layout parezca repararse,
  pero eso no demuestra que la causa esté resuelta.
- **Filtros Role/Search:** los controles no quedan de forma estable dentro de la pantalla en
  todos los estados. En capturas han mostrado wrapping, expansión vertical o contenido fuera de
  proporción. Los intentos con porcentajes, flex, alturas fijas, una línea y ellipsis no han
  resuelto el problema de forma verificable.
- **S9 Cancel:** no está confirmado visualmente en el emulador que Cancel limpia todos los estados
  de selección y que, después de volver a S2, no queda selección activa. Opencode debe comprobar:
  checks desaparecen, controles S9 desaparecen, ruta S2, tap abre perfil y solo el 1-second
  long-press inicia otra selección.
- **Add New User:** el footer puede desplazarse o no ocupar la disposición esperada en capturas;
  no está confirmado en todas las rutas y estados.
- **Transiciones de datos:** no están resueltos/confirmados los layouts después de crear el primer
  usuario, crear un usuario nuevo, cargar ejemplos, eliminar el último usuario y volver a S7.
- **Verificación móvil:** el emulador no ha permanecido estable; varias sesiones volvieron al
  launcher o no pudieron certificar visualmente los cambios. No se considera suficiente una
  compilación/Expo Doctor: hace falta captura y medición real de la secuencia completa.

Próxima acción para opencode: no repetir cambios porcentuales aislados ni afirmar que el layout está
arreglado. Debe medir runtime (anchos/heights de root, filtros, grid, hosts y tiles), comparar clean
mount/remount y estado después de create/delete/load examples, y documentar por qué ocurre cada
fallo antes de proponer el siguiente cambio.

## Critical unresolved grid bug: zero-user and new-user transitions

The grid/filters layout cannot be reliably solved in the current app state. The owner said they
cannot solve this problem, and this handoff must make that limitation explicit rather than
pretending the issue is fixed.

When it occurs:

- after deleting all users, when the app moves to S7 or later routes back to S2/S7;
- after loading O3 example users or restoring any non-empty seed set;
- immediately after a valid create in S3, when S2 renders with the newly added user;
- sometimes after the grid/filters remount or when the selected/profile state changes.

Observed symptoms:

- the 3-column grid shrinks, expands or changes width instead of remaining stable;
- profile tiles may wrap text unusually, overlap or become narrower after the user count changes;
- before selecting/activating a profile, filters and grid can look broken; after interacting with
  a profile, the layout appears to repair;
- the role control can wrap or expand vertically;
- in some transitions S2/S7/S9 mounts with wrong dimensions until a later interaction.

What was tried (do not repeat them as if they proved a fix):

- 26.66% / 31% / 31.5% grid hosts;
- `31%` plus `flexShrink: 0`;
- 8 px and 10 px gaps;
- full-width S2 wrappers and nested `AttachStep` wrappers;
- fixed 54 px filter hosts;
- equal Role/Search halves;
- one-line, ellipsis and `adjustsFontSizeToFit` button text;
- tile name/role/date truncation.

Root-cause uncertainty:

- It is unclear whether React Native's percentage/flex sizing, nested ScrollViews,
  `AttachStep` wrappers, route remounts, state transitions or the 3-column geometry is responsible.
- The same symptom may come from more than one layer, so changing percentages alone is speculative.
- No emulator capture should be considered a fix unless the exact sequence is tested:
  create a user in S3 → inspect S2 immediately; delete all users → inspect S7/S2 routing;
  load examples → inspect S2 immediately.

OpenCode should investigate the runtime layout rather than guessing:

1. instrument or inspect measured widths/heights of the S2/S7/S9 root, filter row, grid
   ScrollView, grid host and first tile on mount and after create/delete/load-examples;
2. identify whether host width changes, parent width changes, or nested wrapper/spotlight wrappers
   add constraints;
3. compare a clean remount in S2/S7/S9 against in-place state transitions;
4. propose and test one stable sizing model (for example fixed container geometry or content width)
   instead of repeatedly changing percentages;
5. verify the exact sequences on 1080×2400 and record screenshots/bounds before claiming fixed.

Do not remove O3, S7 routing or the 3-column requirement merely to hide the bug.

## S2/S9 layout correction

## Selection Cancel behavior

Current layout correction: grid is 3 × 31% with no inter-column gap style; `justifyContent:
space-between` supplies the remaining horizontal distribution, and filter Role/Search use two
equal flex halves with fixed 54 px height and no overflow.

Current intended behavior:

- S9 Cancel clears `selectedIds`, stops drag/marking state and routes to S2.
- S2 is the normal user-list state after Cancel; it should not remain S9 marked.
- Starting selection again is still possible from S2 with the 1-second long press.

Unresolved report: the owner says that after pressing Cancel they still can/cannot tell that
selection is left active. Opencode must test the exact Cancel press on emulator and verify:
1. selected checks disappear;
2. S9 Select all/Cancel controls disappear;
3. route changes to S2;
4. a normal short tap in S2 opens S4/profile and does not enter marking;
5. only a 1-second long press starts marking again.

Do not confuse "can start selection again later" with "selection remains active after Cancel."

- Profiles in the 3-column grid must not overflow. Grid hosts use 26.66% flex basis so three
  columns plus the two 10 px gaps fit within the available width.
- The final role/Search filter pair must occupy the full filter width with equal 1:1 proportions.
- S2 Add New User must occupy full footer width while Delete is absent.
- S9 Add New User must occupy full footer width while Delete is absent; with Delete present, actions
  may share the footer in their established layout.
- Emulator screenshot showed broken profile/filter wrapping and displaced Add New User. Opencode
  should verify on a 1080×2400 emulator and not only at bundle level.
- Grid reverted to the accepted original width (`31%` hosts) per the latest visual instruction.
- Latest emulator issue: the role control could wrap/expand vertically. Filter buttons now use
  one-line labels and fixed 54 px hosts; Role/Search are equal halves of full width.
- Follow-up: selecting/activating a new profile appeared to repair the grid/role rendering, so
  fixed three-column sizing and text truncation were applied. Tile text is now 1–2 lines with
  ellipsis and grid hosts use 31.5% plus 8 px gaps; verify that all 3 columns stay stable before
  any selection.
- New-user/grid shrink fix: SelectionGrid hosts are `31%` with `flexShrink: 0`; the S2 grid
  wrapper is full-width. Creating a user must not recalculate or shrink tile width based on count.
- Role/Search remain 1:1 under the filters; Delete search filters is full-width below them.
- Add New User remains full-width while Delete is absent.
- S3 Add-user flow must be rerun: Cancel/Create equal halves, validation E1, valid Create updates
  users and S2/S7 routing.
- Re-test valid S3 Create and immediately inspect S2: grid width must remain identical to before
  creation.

## US2 first state / S7 and ? help menu

- New/empty owners enter US2 S7 instead of S2 when the users collection is empty.
- S7 is therefore the first user-list state; S2 is used only when at least one user exists.
- If the last users are deleted, route S2 automatically to S7.
- S7 owns the O3 example-data banner and a `?` help dropdown. The dropdown has an option to show
  O3 again. O3 itself remains only relevant with zero users.
- S2's `?` becomes a help dropdown (not a single direct tour action) and has Restart O1.
- O2/O3/O1 Help reopen choices should be contextual: S9/S7/S2 respectively, rather than one global
  Help screen.
- "Do Add users" / S3 must be tested for valid and invalid create flows and ensure Cancel/Create
  stay side-by-side and added users become visible in S2.
- Add-user/S3 emulator test pending in this turn: fill name, last name, email, join date, role,
  press Create and verify S2/S7 routing and the new record.
- Last-user deletion-to-S7 routing pending real emulator certification.

## S6 filter reset change

S6 No results must have exactly one `Delete search filters` control, rendered below the S6 filters
by the shared SearchFilters molecule. Remove the duplicate recovery-row button below the no-results
text and remove `Go back`. The upper control must be functional: clear name/date/role filters,
reset S6 search state, and navigate back to S2 with the full grid.

Filter layout: S2, S6, S9 and S10 are User List family screens and should use the same
SearchFilters distribution (name, date, role/Search row and conditional filter-delete control).

## Onboarding implementation audit (2026-12-18)

### O2 and O3 implementation status

- O2 is rendered on S9 as an in-page banner with the exact copy and `Got it`.
- `Got it` and the first short selection dismiss O2 and persist `o2-tip-done`.
- If S9 is entered already from S2's long-press selection, that selection ends O2 and the banner
  should not appear over an already-marked state.
- O2 is shown only on first eligible S9 entry; there is no automatic repeat.
- O3 is rendered on S7 with the exact banner copy and both buttons.
- `Load examples` writes `o3-example-hidden`, loads the eight seed users and routes to S2.
- `Start empty` writes `o3-example-hidden` and keeps S7 empty.
- O2 cannot be reopened: S9 has no control for it. O1 can be restarted from the S2 `?` icon and O3
  can be shown again from the S7 `?` icon. There is no global Help control. Do not claim global
  reopen behavior.

### O1 speed/text/layout correction

- The default Spotlight Tour bounce motion was replaced with fade and darker overlay contrast.
- The custom tooltip now uses explicit white text and readable 16 px/23 px body styling.
- O1 startup is delayed briefly (250 ms) so S2 targets/layout can settle before measurement.
- Step 1 targets Add New User, step 2 wraps the S2 grid block, and step 3 wraps filters.
- The SelectionGrid internal AttachStep wrapping was removed: attaching O1 inside the nested grid
  ScrollView can cause unstable measurement/layout and was the likely source of S2 breaking.
- Opencode must rerun S2 in an emulator and verify text visibility, target measurement, no page
  breakage and acceptable transition speed. Do not claim this fixed without emulator evidence.

### S2 Help icon update

- S2 has a `?` icon above the filters; its only action is to restart O1.
- S7 has a similar `?` icon whose only action is to show O3 again.
- Neither opens a Help screen, settings sheet or global onboarding toggle. S9 has no `?` control.
- Reopen sets `o1-tour-done` to false and requests O1 from the S2 page.
- The O1 starter was changed from the provider render-prop `start` function to a provider ref
  (`tourRef.current?.start()`), plus a stable `useCallback`, to avoid unstable render-prop
  identities cancelling the delayed start timer.
- The O1 effect was changed so `o1Done` is not set immediately before the delayed start: setting
  it immediately caused the 250 ms start timer to be cleaned up. O1 now starts after 250 ms and
  state is marked done after 350 ms; provider stop still persists the key.
- Alternate-port emulator runtime was checked: port 8090 started and the app could be opened in
  Expo Go, but the S2 ? restart could not be certified because emulator navigation and current
  session state repeatedly returned to launcher/US1; do not claim the ? fix works until this exact
  tap is rerun on S2.
- This resolves the prior Help conflict specifically for O1: Help is a S2-local `?`, not the removed
  global Help control.

Implemented/updated in the app:

- O1: three-step Spotlight Tour on US2 S2 is started for a first eligible S2 visit, with the exact
  texts in `1-onboarding.md`, Skip tour/Next/Done and persistence under `o1-tour-done`.
- O2: the S9 marked-state tip uses the exact O2 text and `Got it`; Got it and short profile
  selection dismiss the tip and persist `o2-tip-done`. The tip is no longer written as done merely
  when it is shown.
- O3: the S7 no-users banner uses the exact O3 text and buttons. `Load examples` adds the seed
  users and moves to S2; `Start empty` keeps the list empty. The hide key is written only on
  dismissal, not on banner display.

### Remaining product/documentation conflicts

- The source's Help concept is only partly implemented: S2 `?` restarts O1 and S7 `?` shows O3. O2
  cannot be reopened on S9. There is no global Help/settings control and none should be invented.
- There is still no visible global onboarding on/off toggle. Do not claim it is implemented.
- The source's `localStorage` reset instructions are web terminology. In React Native the keys
  are AsyncStorage keys: `o1-tour-done`, `o2-tip-done`, `o3-example-hidden`. A visible Reset demo
  control is also absent in the current app.
- O1 targets should be reconciled with the final S2: Add New User, 1-second profile/selection
  gesture/grid and filters/Search. “Selection mode” must not be referenced.
- O2 must coexist with S9’s independent nested grid and stable 1-second gesture: long press must
  not continuously toggle; a later short press toggles selection.
- O3 must be tested after resetting AsyncStorage/empty-user state. Load examples should return to
  S2 and Start empty should remain in S7.
- Complete `2-library.md` “After using it”; do not claim real-device/Expo Go behavior unless rerun.

### Verification expected

- O1 exact copy, step order, Skip/Next/Done, first eligible S2 open and no automatic re-show.
- O2 exact copy/button, first S9 open, Got it and first-selection dismissal.
- O3 exact copy/buttons, only first no-users S7 open, Load examples eight users, Start empty empty.
- AsyncStorage keys and onboarding enabled conflict recorded accurately.

## Wireframe change requested: US2 S3/S5 field format hints

S3 and S5 text fields must show a light-grey format hint (placeholder) when empty:

- first name: `e.g. Alex`
- last name: `e.g. Morgan`
- email: `name@example.com`
- join date: `DD/MM/YYYY`
- role: `e.g. Coach or Athlete`

Placeholders are hints only and must disappear when the user types; existing values in S5 remain
visible and must not be replaced by placeholder text.

## Wireframe change requested: US2 S3

Opencode must update the US2 S3 Add user wireframe: place **Cancel** beside **Create**, not below
and not replacing Create. Cancel is the secondary action and returns to S2; Create keeps the
existing validation/create behavior. Preserve the S3 form fields and other content.

## Wireframe change requested: US2 S5 and US2 error S3/S5

S5 Edit user must show **Enter join date** (restore it; S5 currently must not hide this field).
S5 keeps Cancel beside Save changes.

E1 is the validation-error screen for both S3 and S5 flows. Opencode must make this explicit in
the wireframe/storyboard: S3 invalid Create transitions to E1, with the same error-screen layout
and Create + Cancel actions; S5 invalid Save changes transitions to E1, with Save changes + Cancel.
Do not invent a second new screen ID: E1 remains the single US2 validation-error screen.

At E1:
- if opened from S3, primary is Create and Cancel returns to S3;
- if opened from S5, primary is Save changes and Cancel returns to S4;
- values and field errors are preserved.

## Wireframe change requested: US2 S2 filters

Opencode must update the US2 S2 wireframe so the filter controls are not generic buttons:

- **Select role** must be represented as a real dropdown/selector. It opens a role list and the
  chosen role appears in the control.
- **Select date** must be represented as a calendar selector, not only a text button. The calendar
  allows month navigation and day selection; the chosen date appears in the control.
- Keep the S2 grid, name filter, Search action and 3-column structure.
- This is a wireframe/app change requested now; update S2 wireframe exports and storyboard
  references, but do not alter unrelated screens or prohibited documents.

Read and follow this file exactly. This handoff describes work already implemented and what
opencode should review/update next. It is not a request to restore the previous phone-mockup
design or copy the wireframe visually.

## Wireframe change requested: US2 S5

The wireframe must be updated by opencode (this is an app/wireframe change request, not a
retroactive modification of existing wireframe exports): S5 Edit user needs **Cancel** next to
**Save changes**. Place the two actions side-by-side, with Cancel as the secondary action and
Save changes as the primary action. Cancel returns to S4; Save changes keeps the existing validation
and save behavior. Do not remove or relocate existing S5 fields/content.

## Intent

Sara rejected the previous app because it looked like a phone mockup inside a phone. The app has
been redesigned to use the entire native mobile surface. The wireframes under
`stories/02-user-crud/4-onboarding/3-wireframes/final/` are now functional references only:
they establish screens, element presence and relative sequence, not the visual result.

Navigation correction: US2 is the default/primary app. A compact **US1** button is fixed in the
top-left navigation area on every screen so US1 can be consulted at any time. US1 switching does
not remove or replace the US2 default. `resetDemo()` returns to US2 S1 in code, but there is no
visible Reset demo button in the current UI.

When US1 is active, the top navigation also shows **Back to US2**, which returns directly to
US2 S1. The back control is hidden while US2 is active.

Wireframe correction: **Help** is not a visible app control in the provided wireframes and was
removed from US2 S1 and the app help sheet. Do not restore or document it as product UI.

Selection correction: S2 must not contain a permanent "Selection mode" button. A normal tap opens
the profile; a long press on a profile selects it and enters S9. The checkbox + "Select all"
control belongs to the marked/all-selected state, not as a persistent S2 action.
If S9 has no selected users, hide both "Select all" and "Delete"; "+ Add New User" remains.
Gesture correction: a normal tap on S2 opens S4; marking starts only after a 2-second long press
and enters S9. Short presses must not toggle or mark tiles.

Stable-selection gesture: once S9 marking is active, long press must not toggle the profile or
cause repeated mark/unmark changes. The state remains unchanged until finger release; a subsequent
short press is required to toggle it. S9/S10 should also suppress post-long-press tap events.
When selected users exist, show Select all beside Cancel; Cancel clears marking and returns to S2,
hiding Select all and Cancel.

Gesture timing: long press is 1 second, not 2 seconds.

S9 grid behavior: the S9 user-grid block has its own bounded vertical ScrollView (slide/scroll
inside the grid), with nested scrolling enabled, so the page shell does not need to scroll to
reach later users. S9 should keep filters/actions stable around the independent grid block.
S2 uses the same independent bounded grid scroll behavior, with the page shell kept stable around
filters and actions.
Search behavior: Search applies name, selected role and selected date together. Date and role
selections are draft filter values until Search is pressed; Search filters the S2 grid and routes
to S6 if no users match.
Emulator result: role selection and Search were rerun on port 8090. Selecting Coach and pressing
the actual Search control produced a Coach-only grid (Martha Rios and Andrew Molina); the filters
are changing the grid. Earlier apparent failures came from tapping wrong physical emulator
coordinates, not from the S2 filter logic. Opencode should still use element/UI-hierarchy bounds
when automating, not screenshot-scaled guesses.
Mockup/wireframe change: whenever at least one search filter is selected (name text, role or date),
show "Delete search filters" immediately below the filters. It is not always present when no filter
is active. Pressing it clears name, role and date and restores the full grid.
When Delete is hidden, "+ Add New User" is full-width and centered in the footer.

The approved redesign direction is not Tactical Green as a tiny wireframe clone. It uses:

- full-width native mobile canvas;
- warm canvas/surface neutrals;
- deep green primary actions;
- lime accent for highlights and selection;
- rounded 16–28 px surfaces;
- 34 px bold screen titles;
- native safe areas and scrolling;
- no simulated status bar, phone bezel or nested phone frame;
- compact bottom sheets/modals rather than desktop-style modal cards.

## Files changed in this redesign

- `DESIGN.md`: replaced by the new "SportClub · Field Notes" mobile design system.
- `app/src/design-tokens.json`: replaced with the redesign palette.
- `app/src/theme.js`: rewritten around full-screen canvas, native layout and redesign styles.
- `app/src/components/templates/PhoneShell.jsx`: removed the fake 9:41/status-row phone framing;
  now a full-width native layout with scrollable content, optional footer and optional tabs.
- `app/src/components/templates/ScreenTemplate.jsx`: removed redundant nested brand/header behavior
  for compact screens.
- `app/src/components/organisms/BrandHeader.jsx`: restyled as native brand marks/typography.
- `app/src/App.jsx`: removed the persistent demo-toolbar strip that dominated mobile screens.
  A compact US1 button remains fixed at top-left on every screen. US2 is the default. There is no
  global Help control; only S2 has a local `?` for O1 and S7 a local `?` for O3.
- The app now uses `SafeAreaView` and `StatusBar` at the root; Expo developer overlays are external
  and must not be documented as app UI.

## What was not changed

The following documents and locations were not edited:

- wireframes under `3-wireframes/final/`;
- `1-onboarding.md`;
- `AGENTS.md`;
- `WORKFLOW.md`;
- `5-test.md`;
- `6-debate.md`;
- `4-components/prompt.md`;
- the old report.

`DESIGN.md` was intentionally changed because this prompt explicitly requests it.

## Functional wireframe relationship

Keep the 4-onboarding wireframe functions:

- US2 S2: My Users, filters, search, add user, grid and selection entry.
- US2 S9: marked grid, Select all, delete/add actions and O2.
- US2 S10: all visible grid items selected and Select all active.
- US2 S11: delete selected users confirmation.
- US2 S7: no-users state and O3 banner.
- US1 story flow remains S1–S5/E screens.
- O1 remains on US2 S2, O2 on US2 S9 and O3 on US2 S7.

The visual redesign must not turn these screens into copies of wireframe boxes. Preserve their
content and relative sequence while applying `DESIGN.md`, spacing, cards, controls and native
mobile behavior.

## O1/O2/O3 and persistence

- Exact O1/O2/O3 copy remains sourced from `1-onboarding.md`.
- O1: `react-native-spotlight-tour@4.0.0`, with `react-native-svg@15.16.0`.
- Keys: `o1-tour-done`, `o2-tip-done`, `o3-example-hidden`.
- The onboarding source mentions Help-based reopening/toggle behavior, but only two local `?`
  controls exist (S2 for O1, S7 for O3). There is no global Help button and none should be inferred.
- `resetDemo()` and `toggleOnboarding()` exist in `App.jsx` but no visible control calls them. Reset
  is performed by clearing AsyncStorage keys and reloading; there is no Reset demo button.

## Exact installed versions

- Expo `~58.1.4`
- React `19.3.0`
- React Native `0.88.2`
- AsyncStorage `2.2.0`
- Spotlight Tour `4.0.0`
- react-native-svg `15.16.0`

## Emulator validation performed

- Android Studio emulator `emulator-5554` plus Expo Go was available.
- Expo Go was opened with `exp://127.0.0.1:8081` and ADB reverse forwarding.
- The redesign rendered in Expo Go as a full-width app; no nested phone frame or fake status row
  was present.
- An Android bundle compiled successfully after the redesign.
- `npx expo-doctor`: 20/20 checks passed.
- Saved emulator capture:
  `4-components/screenshots/US1_S1_redesign_emulator.png`.
- Expo Go's floating gear/developer-tools controls and system status are external overlays.

## Known limitation

The emulator session certified the rendered redesign and Android bundle, but did not complete
every O1/O2/O3 transition and S9/S10/S11 interaction. Do not claim those flows are fully verified
unless opencode reruns them and records evidence.

## Opencode documentation tasks

Opencode should update the documentation to match the redesigned implementation:

1. Update `4-components/plan.md` to describe the native full-screen redesign, not the old
   360×800/mock-phone interpretation.
2. Update verification/report text to say that wireframes are functional references and not
   visual acceptance screenshots.
3. Record that [DESIGN.md](/home/sara/Documentos/Proyecto%20predeterminado/UserStories_Project/Onboarding/Ghegoiu_Sara/DESIGN.md)
   is now `SportClub · Field Notes` 2.0.
4. Record the emulator result and saved capture accurately.
5. Do not claim nested phone-frame, fake status-bar or permanent-demo-toolbar behavior if removed.
6. Continue functional testing of US1 and US2 S1-S11/E1. Capture real app screens with screen IDs
   only in `4-components/screenshots/`, distinguishing them clearly from wireframe references.
7. Update `4-components/transcripts/` with the exact commands/results used.
8. Leave `4-components/prompt.md` unchanged.

## Opencode visual acceptance checklist

- app fills the physical/Emulator viewport;
- no desktop phone mockup or nested screen;
- S2 has no permanent Selection mode control;
- long press in S2 selects the profile and enters the marked state;
- Select all is a checkbox plus adjacent text in S9/S10, not a permanent S2 control;
- native SafeArea/status/navigation areas are respected;
- 20 px horizontal margins are used where appropriate;
- palette, radii and typography match `DESIGN.md`;
- no permanent demo toolbar or wireframe-extraneous Help button occupies product screens;
- a compact US1 button remains visible at top-left on every screen;
- US2 is the default; `resetDemo()` returns to US2 S1 in code but no visible Reset button exists;
- US2 screens use MyUsers active except S1. Only MyUsers is enabled and routes to S2.
  Dashboard, Notifications and Profile are disabled and must not invoke page navigation, even if
  a stale/native press reaches the tab.
- BottomTabs guards disabled tabs internally and only calls `onSelect` for MyUsers.
- active bottom-tab styling is a soft accent surface/pill with primary icon/text.
- O1/O2/O3 remain exact and correctly located;
- no `.ts/.tsx`, no hex in components and no prohibited component imports.

## Constraints

- Do not add dependencies beyond the existing onboarding library choices.
- Do not add routing or convert to web/Tailwind.
- Keep Atomic Design and presentational prop-only components.
- Do not modify the prohibited documents above.
