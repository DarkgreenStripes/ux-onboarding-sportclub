# AGENTS.md · Ghegoiu_Sara

Workspace for the delivery **«AI-assisted workflow: from user stories to UI components»**.
The goal is to document the full workflow (story → wireframes → components), not just the
code. Any agents working here must read this file at the start.

## What's in this workspace

| Path                                 | Content                                                                                                                                                                                                           |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brief and template                   | Professor's documents in `UserStories_Project/Enunciados/` (outside the kit). Read-only.                                                                                                                          |
| `WORKFLOW.md`                        | Integrated peer feedback: new IDs, headers, tabs and literal texts.                                                                                                                                               |
| `DESIGN.md`                          | Club design system (`Tactical Green`). Source of the tokens; lint at 0/0.                                                                                                                                         |
| `stories/01-club-owner-first-login/` | `1-story.md`, `2-wireframes/final/`, `3-components/`.                                                                                                                                                             |
| `stories/02-user-crud/`              | `1-story.md`, `2-wireframes/final/`, `3-components/`.                                                                                                                                                             |
| `3-components/` of each story        | `plan.md`, `prompt.md`, `verificacion.md`, `screenshots/`, `transcripts/`, `lint.log`.                                                                                                                            |
| `app/`                               | React prototype in `app/src/`, organized by Atomic Design.                                                                                                                                                        |
| Previous queries                     | Outside the kit, in `UserStories_Project/.backup-no-entregar/kit-extras/`: `final/`, `iterations/`, `referencias-agente-anteriores/`, `userstories/`, scripts, drafts and the `.odt` report. Not to be submitted. |

**Current IDs (final storyboards and feedback integrated in `WORKFLOW.md`, which take precedence over `1-story.md`):**

- US1: `S1 Request link`, `E1 Invalid request`, `S2 Enter password`, `E2 Password error`,
  `S3 Choose role`, `S4 Create club`, `E4 Missing club name`, `S5 Dashboard`.
- US2: `S1 Owner home`, `S2 User list`, `S3 Add user`, `E1 Validation errors`, `S4 User profile`,
  `S5 Edit user`, `S6 No results`, `S7 No users`, `S8 Delete confirmation`.

The app now runs with Expo Go (`npx expo start`, React Native + JSX, no TypeScript). This migration was decided by Sara and is recorded in WORKFLOW.md as a deviation from the statement's "keep the platform you chose". The UI deliberately mixes two rules: controls and error messages in English (`Send link`, `Name cannot be empty.`), and field labels in Spanish taken literally from the storyboards (`Introduce el correo:`, `Selecciona el rol:`). No placeholders like `Hola, {Usuario}`.

## Workflow

1. Read `1-story.md`, the feedback in `WORKFLOW.md`, and the final blocks in `2-wireframes/prompt.md`.
2. Ask for a **plan** and correct it before coding; save it in `3-components/plan.md`.
3. Build pages and components following `DESIGN.md`, no backend.
4. `cd app && npm run build`, manually check each criterion, save screenshots and `verificacion.md`.
5. Export the session to `transcripts/` and leave the final tested prompt in `prompt.md`.
6. That 1-onboarding.md is the source of truth for the O elements: their IDs, texts and criteria
7. Where to write now: wireframes in 3-wireframes/final/, the plan in 4-components/plan.md
8. That your story and the folders you have already delivered are read-only.

## Stack (personal decision for step 3)

I now choose **React Native with Expo SDK + JSX**, because Sara requires the prototype to open in
Expo Go on a real phone. This replaces the earlier React 19 + Vite + Tailwind v4 choice and is a
documented deviation from the statement. Tokens from `DESIGN.md` live in a JS module imported by
the components; no hex values and no web-only CSS. The guided tour uses
`react-native-spotlight-tour@4.0.0` plus `react-native-svg`, installed through Expo.

- Interface files in `.jsx`, no TypeScript. No backend or routing library.
- `app/src/App.jsx` is the sole owner of the route and persistent state; it passes `navigate(id)` and
  callbacks to the pages.
- Data is JSON in `app/src/data/` (`users.json` with 8 records). The page that
  needs it imports it, never a component.
- `npx expo start` boots and the app opens in Expo Go; screenshots in `4-onboarding/4-components/screenshots/`.
- One page file per ID in `pages/` (S1-S11 and E1), with the exact ID in the name and in the first
  comment. S9, S10 and S11 were added for the bulk-selection flow; no other IDs exist.

## Pages and components (Atomic Design separation)

Luis Moncaris's methodology is applied only to folders, separation and responsibilities:

| Level     | Folder                   | Content                                                                   | Rule                                                                                                               |
| --------- | ------------------------ | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Atoms     | `components/atoms/`      | Button, TextField, Label, Chip, Avatar, Icon                              | Minimal label or control; props only.                                                                              |
| Molecules | `components/molecules/`  | LabeledField, CheckboxRow, SearchFilters, UserRow, RoleOption, Pagination | Group of atoms; props only.                                                                                        |
| Organisms | `components/organisms/`  | BrandHeader, BottomTabs, UserList, UserForm, NewsCarousel, ConfirmDialog  | Combine molecules and present complete blocks; **no importing data or routes**.                                    |
| Templates | `components/templates/`  | PhoneShell, ScreenTemplate                                                | Layout only (360×800 frame, header, content, footer and tabs); no data.                                            |
| Pages     | `pages/01/`, `pages/02/` | One per ID                                                                | **Containers**: own local state, import the JSON they need, validate with `lib/validation.js` and call `navigate`. |

Golden rule: atoms, molecules, organisms and templates are presentational; if they need to know
where to go, the page passes them a callback. No component imports `../data`, `../pages`,
`App.jsx` or anything resembling a router. Validation lives in `src/lib/validation.js`.

Styles: tokens from `DESIGN.md` exported to `src/theme.css` (`bg-primary`, `text-on-surface`,
`border-outline`, `border-error`…). Zero hex in components. Visual decisions come from the final
storyboards: LOGO header, CTA centered at the bottom with 24 px margin, tabs only in S5 of US1
and in all of US2 except S1 with MyUsers active, three news items and five dots in the panel.
