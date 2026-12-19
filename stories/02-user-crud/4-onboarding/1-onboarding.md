# Onboarding for: Club owner manages users (CRUD)

## Who the new user is

A club owner opens the user screen for the first time after setting up the club. They know how to run a club but not how this app organises people: users arrive by email, a list can grow quickly, and a selection mode exists for bulk actions. Their first useful result is adding one user and seeing that person in the grid. They can manage on their own when they can add, find, open, select and remove users without asking what a control does.

## Decisions

One row per technique. Techniques 1-4 are mandatory; at least two of 5-10 are applied.

| # | Technique | Apply? | Screen | Why |
| --- | --- | --- | --- | --- |
| 1 | Empty state | Yes | S7, S6 | The club can have no users and a search can find none; they are different states with different copy and ways forward. |
| 2 | Help inside the form | Yes | S3, E1 | Labels and example values sit above every field; errors teach the correct value and never delete what was typed. |
| 3 | Errors that teach | Yes | E1 | Each invalid field shows a message next to the problem with a correct example. |
| 4 | Contextual tip | Yes | S9 (O2) | Long-press and drag-to-select are not obvious; one short tip appears the first time the marked state opens. |
| 5 | Guided tour | Yes | S2 (O1) | The grid, the selection gesture and filters need three ordered ideas; a tour with Skip and "1 of 3" fits. |
| 6 | Short setup | No | - | Password, profile and club data already belong to UserStory 1; repeating them here would ask for things that can wait. |
| 7 | Checklist | No | - | S1 only appears at app launch and disappears when a button is pressed. A checklist there would not stay on the main screen until finished. |
| 8 | Example data or templates | Yes | S7 (O3) | An empty grid is hard to imagine; sample users show how it looks and can be removed or replaced in one action. S2 already has O1, so S7 avoids stacking two onboarding elements on the same screen. |
| 9 | Permission in context | No | - | No camera, location or notification permission is needed in this story. |
| 10 | Introductory slides | No | - | The product idea is already known from UserStory 1; slides would teach buttons the owner has not seen yet. |

The two techniques chosen from 5-10 are the guided tour (5) and example data or templates (8).

## Onboarding elements

IDs O1, O2 and O3 are used in the wireframes, the prompt, the code and the screenshots. They are elements, not screens: each one names the screen where it appears.

| ID | Technique | Screen | When it appears | Exact text and buttons | How it goes away, and if it comes back | Explains |
| --- | --- | --- | --- | --- | --- | --- |
| O1 | Guided tour | S2 | The first time S2 opens with at least one user | Step 1: "1 of 3 · Add your first user here. They get an email to log in." Buttons: `Skip tour`, `Next`. Step 2: "2 of 3 · Press and hold a tile to select several users." Buttons: `Skip tour`, `Next`. Step 3: "3 of 3 · Use filters when the club grows." Buttons: `Skip tour`, `Done`. | Either button ends it; it never returns by itself. There is no global Help control; only the S2 `?` icon restarts O1. | The job: users are added first, they get an email, and filters come later. |
| O2 | Contextual tip | S9 | The first time the marked state opens | "Press and hold to select users · drag to mark more." Button: `Got it`. | `Got it` or the first selection ends it. There is no visible control on S9 to reopen it. | The interface: a gesture that is not visible in the wireframe. |
| O3 | Example data | S7 | The first time S7 opens with no users | "Example data · Load 8 sample users to see how the grid works." Buttons: `Load examples`, `Start empty`. | Either button removes the banner; `Load examples` adds the eight sample users and `Start empty` leaves the list empty. It never returns by itself; the S7 `?` icon can show it again, but there is no global Help. | The job: sample content is not real data and the owner can choose how to begin. |

## Acceptance criteria

At least one per element, checkable by hand.

1. **O1. Given** a new owner with at least one user, **when** S2 opens for the first time, **then** three steps appear in order with "1 of 3", `Skip tour` and `Next`; the last step has `Done`, and closing with either button prevents it from returning until the owner uses Help.
2. **O2. Given** the owner has never seen the marked state, **when** S9 opens, **then** one tip with `Got it` appears next to the grid; after `Got it` or the first selection it does not come back until Help is used.
3. **O3. Given** a new club with no users, **when** S7 opens for the first time, **then** a banner says "Example data · Load 8 sample users to see how the grid works." with `Load examples` and `Start empty`; `Load examples` fills the grid with eight samples and clears the banner, while `Start empty` clears the banner and leaves the list empty. It returns only from Help.

## How to check it

The current app has **no visible global Help control, no visible Reset demo button and no visible onboarding on/off toggle**. Do not describe any of them as product UI.

- How to start again as a new user: clear the AsyncStorage keys `o1-tour-done`, `o2-tip-done` and `o3-example-hidden` and reload the app. The `resetDemo()` function in `App.jsx` clears state and returns to US2 S1, but no button calls it in the current UI.
- How to switch the onboarding off: set the AsyncStorage onboarding key to false and reload. `toggleOnboarding()` exists in `App.jsx`, but no visible control calls it. O1 can be restarted from the S2 `?` icon and O3 from the S7 `?` icon; O2 has no reopen control on S9.
