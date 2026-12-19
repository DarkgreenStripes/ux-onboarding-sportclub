# Prompt final limpio · wireframes (onboarding)

> Copy the block below into a new OpenCode session on a clean copy of
> `UserStories_Project/Onboarding/Ghegoiu_Sara/`. It is the single clean prompt for the onboarding
> wireframes. Update it only after Sara verifies the result.

```text
You are a design agent. Add the onboarding elements to the UserStory 2 wireframes. Work ONLY in
UserStories_Project/Onboarding/Ghegoiu_Sara/stories/02-user-crud/4-onboarding/3-wireframes/.
All text you write must be in English. Do not modify 2-wireframes/, 1-story.md, AGENTS.md,
WORKFLOW.md, DESIGN.md, 3-components/, app/ or the report.

READ FIRST:
- stories/02-user-crud/1-story.md (screen IDs S1-S11, E1)
- stories/02-user-crud/4-onboarding/1-onboarding.md (source of truth for O1, O2 and O3)
- stories/02-user-crud/2-wireframes/final/storyboard.png and the per-ID PNGs
Use the existing frames as they are; this is an addition, not a new storyboard from zero.

WHAT TO ADD (low fidelity: boxes, short text, no real images or brand colours):
- O1, Guided tour, on S2. Represent the three steps as three small boxes over the grid, each with
  its exact text and buttons:
  "1 of 3 · Add your first user here. They get an email to log in." / Skip tour / Next
  "2 of 3 · Press and hold a tile to select several users." / Skip tour / Next
  "3 of 3 · Use filters when the club grows." / Skip tour / Done
  Put a short note under the grid: "O1 ends with either button; only Help can show it again."
- O2, Contextual tip, on S9. One small box below the filters with the exact text
  "Press and hold to select users · drag to mark more." and one button "Got it".
  Note: "O2 ends with Got it or the first selection; only Help can show it again."
- O3, Example data, on S7. One banner above the empty state with the exact text
  "Example data · Load 8 sample users to see how the grid works." and two buttons "Load examples"
  and "Start empty". Note: "O3 ends with either button; only Help can show it again. Load examples
  adds the eight samples; Start empty leaves the list empty."

WHAT MUST NOT CHANGE:
- All S1-S11 and E1 frames, their IDs, texts, field labels, filters and the 3-column grid.
- S1 Owner home has NO checklist and S2 has NO example-data banner: O1 is the only onboarding
  element on S2, O2 is on S9 and O3 is on S7. Do not stack two O elements on one screen.
- The green checks in S9/S10, the red Delete button, and Cancel above Confirm in S11.
- The arrows: do not add, move, recolour or delete any arrow. Arrows are handled in a separate step.
- The 360 × 800 frame size, the small SportClub header and the bottom tabs with MyUsers active.
- Low fidelity: no high-fidelity UI, no real images, no new colours.

VERIFY BEFORE FINISHING:
Read every exported PNG. Nothing covers the element it explains; S2 shows the grid plus O1 only;
S9 shows O2 and the marked checks; S7 shows O3 above the empty state; S1 is unchanged; no arrow
changed. Export each screen as final/<ID>.png plus final/storyboard.png and
final/storyboard.figcraft. Keep versions in iterations/v1.png, v2.png and v3.png as agreed in
2-wireframes/prompt.md. Export this session to transcripts/ and record, in this prompt.md, how the
result was checked.

Reply in Spanish with: files created, the three O IDs and their screens (O1 on S2, O2 on S9, O3
on S7), confirmation that no arrow was touched, and the result of the session export.
```
