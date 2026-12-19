# Prompt final limpio · components (onboarding)

> Copy the block below into a new OpenCode session on a clean copy of
> `UserStories_Project/Onboarding/Ghegoiu_Sara/`. It is the single clean prompt for the app step.
> Update it only after Sara verifies the result.

```text
You are a programming agent. Add onboarding to the app and migrate it to Expo Go so it can be
opened on a real phone. Work ONLY in UserStories_Project/Onboarding/Ghegoiu_Sara/. All source
files and UI text must be in English. No TypeScript: .jsx only.

READ FIRST:
- AGENTS.md (Atomic Design: atoms, molecules, organisms, templates and page containers)
- DESIGN.md (Tactical Green tokens; never write a hex value in a component)
- stories/02-user-crud/4-onboarding/1-onboarding.md (source of truth for O1, O2 and O3: exact
  text, timing and dismissal)
- stories/02-user-crud/4-onboarding/2-library.md (library choice)
- stories/02-user-crud/4-onboarding/3-wireframes/final/ (the accepted wireframes)

PLATFORM (decided by Sara; it changes the stack of the previous app):
Use React Native with Expo SDK and JSX. The app must start with `npx expo start` and open in Expo
Go. Keep app.json, index.js/App.jsx, the pure JSON data and the validation functions; replace the
Vite/Tailwind/DOM code with React Native primitives (View, Text, Pressable, ScrollView, FlatList,
StyleSheet). Keep the Atomic Design folders, adapted to React Native: components/atoms,
components/molecules, components/organisms, components/templates and pages/ for each screen.
Tokens from DESIGN.md live in a JS module imported by the components; no hex values in components.
Do not add a router, Storybook, Tailwind or any dependency other than the library named below.

NEW SCREENS AND COMPONENTS TO CREATE (these exist in the wireframe but not in the old app):
- pages/S9_MarkedUsers.jsx: the 3-column user grid with selected cells showing a circular green
  check; Select all below the filters; red Delete next to + Add New User.
- pages/S10_AllSelected.jsx: the same grid with all visible cells marked and Select all active.
- pages/S11_DeleteConfirmation.jsx: "Delete selected users?" with Cancel above Confirm, both the
  same size. Confirm removes the selected users and returns to S2; Cancel returns to S9.
- Reusable components: SelectionGrid, SelectableTile, CircleCheck, SelectAllButton,
  MassDeleteButton and a ConfirmDialog reused from S8/S11. All presentational: props only, no data
  imports and no navigation. Long-press a tile marks it; dragging over other tiles marks them too.

ONBOARDING ELEMENTS (keep the rest of S1-S11 and E1 working as before):
- O1 on S2 (User list): guided tour with react-native-spotlight-tour@4.0.0. Read its documentation
  before coding and install it with `npx expo install react-native-spotlight-tour react-native-svg`.
  Use ref-based targets on the real controls. Three steps with "1 of 3", "2 of 3", "3 of 3", the
  exact texts from 1-onboarding.md, and Skip tour / Next / Done buttons. It starts when S2 opens
  for a new owner; either button ends it; it never returns by itself; Help can reopen it.
- O2 on S9 (Marked users): one contextual tip with the exact text from 1-onboarding.md and a
  Got it button. First time S9 opens; ends with Got it or the first selection; Help can reopen it.
  Normal presentational component, no library needed.
- O3 on S7 (No users): example-data banner with the exact text from 1-onboarding.md and two
  buttons Load examples and Start empty. First time S7 opens with no users; either button removes
  the banner; Load examples adds the eight sample users in one action, Start empty leaves the
  list empty; Help can reopen it. No library needed.
  There is NO checklist on S1 and NO example banner on S2: O1 is the only onboarding element on
  S2, O2 is on S9 and O3 is on S7. Do not stack two O elements on one screen.

LIBRARY:
Install exactly react-native-spotlight-tour@4.0.0 plus its peer react-native-svg through Expo.
Spotlight-tour is MIT, supports React Native >=0.50 and needs no Reanimated. Do not add Guideway,
Joyride, a router, Storybook or any other dependency. All O elements stay presentational: page
containers own state and pass callbacks; atoms and molecules only receive props. Switching
onboarding off from Help must hide all three O elements while the rest of the app keeps working.

WHAT MUST NOT CHANGE:
The IDs S1-S11 and E1, the 3-column grid, long-press selection, Select all, red Delete and its
confirmation, the field labels, the validation messages, the DESIGN.md tokens and the Atomic
Design folder structure. No other new dependency.

VERIFY:
- Review the plan before coding and save it in 4-onboarding/4-components/plan.md with your
  corrections, including the Expo migration.
- `npx expo start` boots and the app opens in Expo Go on a real phone; no Vite output; no .ts/.tsx;
  no hex in components; no component importing data or navigation.
- Check each O element appears, reads and goes away exactly as 1-onboarding.md says. Check how to
  start again as a new user (Reset demo + clear AsyncStorage keys o1-tour-done, o2-tip-done and
  o3-example-hidden) and how to switch onboarding off from Help.
- Save screenshots in 4-onboarding/4-components/screenshots/ with the screen ID in the name,
  export the session to 4-onboarding/4-components/transcripts/, and record in your reply the
  result of testing this clean prompt in a new session on a clean copy. Do NOT edit prompt.md yet.

Reply in Spanish with: files created or changed, the new pages S9/S10/S11, the three O IDs and
where they appear, the exact library versions, confirmation that Expo Go works, and the result of
the new-session test.
```
