# SportClub · Field Notes

Version: 2.0  
Status: implemented mobile direction

## Direction

SportClub is a warm, contemporary mobile sports-club tool. The redesign is intentionally not a
phone mockup inside a phone: the app uses the entire device canvas, native safe areas and screen
scrolling. Wireframes in `4-onboarding/3-wireframes/final/` remain the functional map: content,
controls and sequence; this document controls their visual interpretation.

The look is calm and capable rather than “sporty tech”: warm canvas, dark ink, deep green actions,
light lime accents and soft rounded surfaces. Avoid dense tables, oversized desktop cards and
decorative 3D/device framing.

## Palette

- Canvas `#F4F1EA`: page background.
- Surface `#FFFDFC`: cards, sheets and primary controls.
- Ink `#17231F`: headings and body.
- Muted `#68736F`: secondary copy.
- Line `#D9D6CE`: hairlines and control borders.
- Primary `#176B5B`: primary actions and active brand marks.
- On primary `#FFFFFF`: text on primary.
- Accent `#CDEB68`: selection and energetic highlights.
- Accent soft `#EAF4C8`: accent surfaces.
- Secondary `#315C74`: informational/role surfaces.
- Error `#D94F45`: destructive and error states.
- Scrim `#17231FB8`: modal/background blocking.

The React Native source mirrors these values in `app/src/design-tokens.json`. Components must not
write hex literals.

## Typography

- App title: 34 px, 800 weight, tight tracking.
- Page title: 34 px, 800 weight.
- Section title: 20 px, 750/800 weight.
- Body: 16 px, regular, 23 px line height.
- Secondary: 13 px, regular, 19 px line height.
- Label/button: 16 px, 800 weight for actions; 13 px, 700 weight for field labels.

Use platform/system fonts unless a bundled font is explicitly added later. Do not rely on font
colour alone to communicate hierarchy.

## Layout

- Use the full width of the device; do not simulate a 360×800 phone inside the app.
- Default horizontal page margin: 20 px.
- Vertical rhythm: 18–20 px between major groups.
- Respect native safe areas and the status/navigation areas.
- ScrollView owns tall content; fixed actions live in the page footer only when appropriate.
- Bottom navigation remains a native-width surface, not a frame/mockup.
- Compact action bars are avoided on normal screens; the demo switcher/reset is available through
  Help rather than occupying the page.

## Shape and elevation

- Controls: 16–18 px radius.
- Cards/sheets: 20–28 px radius.
- Check circles: full/pill.
- The redesign is mostly flat. Elevation is reserved for dialogs and temporary overlays.
- 1 px neutral lines separate low-emphasis regions.

## Components

- Primary button: primary green, 54 px tall, bold white label.
- Secondary button: surface, 1 px line, primary label.
- Destructive: error red, white label.
- Text fields: 52 px tall, surface fill, 16 px radius.
- Cards/rows: surface fill, restrained radius, no heavy drop shadow.
- Selection tile: surface card with accent border/check when selected.
- Bottom navigation: surface, thin top rule, labels and icons.
- Modal: bottom sheet on phones; cancel/confirm remain clear and accessible.
- O1/O2/O3: onboarding surfaces follow the same radius, colour and typography rules; copy remains
  exact from `1-onboarding.md`.

## Wireframe relationship

The 4-onboarding final wireframes are functional references only:

- preserve screen IDs and job;
- preserve element presence and relative sequence;
- preserve filters, grid, long-press/drag, select-all, delete confirmation and onboarding locations;
- do not copy wireframe borders, status bars or mock-device framing.

## Motion and states

- Keep motion subtle (opacity/position or native press feedback).
- Pressed controls should have native opacity/scale feedback.
- Loading/empty/error states explain what happened and show a next action.
- Error copy is always paired with a visible control state/icon and not colour alone.

## Accessibility

- Touch targets should be at least 44 px.
- Interactive elements have roles and labels.
- Text contrast must remain readable on warm canvas and white surfaces.
- Onboarding can be switched off from Help and must not block normal app operation.

## Atomic structure

Atoms, molecules, organisms and templates remain presentational and props-only. Pages own JSON,
state, validation and navigation callbacks. `App.jsx` is the route/container owner.
