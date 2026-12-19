# 1-story.md · Story 02 — Club owner manages users (CRUD)

> Part 2 story, reused from the previous assignment's UserStory2. Title announced to the teacher before starting step 2: **"Club owner manages users (CRUD)"**.

## Story

As a club owner, I want to create, list, view, edit and delete users with a specific role (athlete, coach, staff, admin), so that the club's members and their permissions are up to date.

## Prerequisites

- The owner is logged in and has selected the `Owner` role (end of Story 01).
- The club exists and already has some users when the list is opened; the empty state is also available for a new club.
- Roles available: `Athlete`, `Coach`, `Staff`, `Admin`.
- User data is available as JSON (8 records) for the components step.

## Screens of the happy path (S)

| ID | Name | Function | Controls that navigate |
|---|---|---|---|
| **S1** | Owner home | Offer the owner's main actions. | `I want to manage my users` → S2. `I want to check my profile` and `Take me to dashboard` → sections out of scope. |
| **S2** | User list | Search, filter and browse users; see who belongs to the club. | Search field + `Select Date` + `Select Role` + `Search` → filtered list or S6. A row → S4. `+ Add New User` → S3. Pagination `1 2 3 >` → next page of S2. |
| **S3** | Add user | Create a user with name, last name, email, join date and role. | `Create` → S2 when valid, E1 when invalid. |
| **S4** | User profile | Read one user's email, role and join date; reach edit/delete. | `Edit` → S5. `Delete` → S8. `Back` → S2. |
| **S5** | Edit user | Change a user's details and role, then save. | `Save changes` → S4 (E1 if validation fails). |
| **S9** | Marked users | Mark two users after a long press and reach bulk delete. | `Select all` → S10. `Delete` → S11. `+ Add New User` → S3. Long press on a tile marks it. |
| **S10** | All selected | Show all six visible users marked and the active `Select all` control. | `Delete` → S11. `+ Add New User` → S3. `Select all` toggles the marks. |
| **S11** | Delete confirmation | Ask before deleting the selected users. | `Cancel` → S9. `Confirm` → S2. |

This is 5 happy-path screens, so the Part 2 minimum of 4 is met. `S6`, `S7` and `S8` are normal edge-case states, not errors; they are listed below with the error screen `E1`.

## Errors and edge cases (E)

| ID | Name | Trigger | Result / navigation |
|---|---|---|---|
| **E1** | Validation errors | Blank name or last name, invalid or duplicate email, missing join date or role. | Inline message per field; values are kept; `Create`/`Save changes` stays on E1 until corrected, then → S2/S4. E1 is terminal: no outgoing success arrow. |
| **S6** | No results | Search term or filters return no users (for example `zzz`). | "0 resultados para «zzz»" in black + `Delete search filters` (→ S2) and `Go back` (→ S2). No red border or message. |
| **S7** | No users | The list is opened for a club with zero users. | "No users still. Add a new one!" + `+ Add New User` → S3. |
| **S8** | Delete confirmation | `Delete` on a user. | "Delete this user?"; `Cancel` above `Confirm`, both the same size. `Cancel` → S4, `Confirm` → S2. |

The former `E2`, `E3` and `E4` are now `S6`, `S7` and `S8`: they are normal states of the flow, so only `E1` remains as an error. Bulk deletion (`Mass delete current page`) is out of scope and has no screen or arrow.

## Out of scope

- Backend persistence, real emails, authentication and role enforcement in the API.
- Bulk selection UI details and `Mass delete current page` / `Edit current page` controls.
- The club's calendar, notices and other sections reachable from the owner home.

## Acceptance criteria

1. **Given** the owner is on S1, **when** they press `I want to manage my users`, **then** they see S2 with at least 5 user records loaded from JSON (8 in total), five rows per page and pagination `1 2 3 >`.
2. **Given** S2 with users, **when** they type `zzz` and press `Search`, **then** they see S6 with "0 resultados para «zzz»", `Delete search filters` and `Go back`, both leading to S2, and nothing in red.
3. **Given** a club with no users, **when** the owner opens the list, **then** they see S7 with "No users still. Add a new one!" and `+ Add New User` opens S3.
4. **Given** S3 with all fields empty, **when** they press `Create`, **then** they stay on E1 and see one message per invalid field ("Name cannot be empty.", "Last name cannot be empty.", "Invalid email; already used.", "Select a join date.", "Select a role."), while any typed value is preserved.
5. **Given** an email that already belongs to a user, **when** they press `Create`, **then** E1 shows "Invalid email; already used.".
6. **Given** a valid new user, **when** they press `Create`, **then** they return to S2 and the new user appears in the list with the chosen role.
7. **Given** a user row on S2, **when** they press it, **then** they see S4 with that user's email, role and join date; `Back` returns to S2.
8. **Given** S4, **when** they press `Edit`, change a field and press `Save changes` on S5, **then** they return to S4 with the new value shown.
9. **Given** S4, **when** they press `Delete`, **then** S8 asks "Delete this user?" before anything is removed; `Cancel` goes back to S4 and `Confirm` removes the user and returns to S2.

10. **Given** S2 with the user grid, **when** the owner long-presses two tiles, **then** S9 shows a green check on those two tiles and the note `Long press to select · drag to mark more`.
11. **Given** S9, **when** the owner presses `Select all`, **then** S10 shows all six visible tiles marked and the `Select all` circle active.
12. **Given** S10, **when** the owner presses `Delete`, **then** S11 asks `Delete selected users?` with `Cancel` above `Confirm` at the same size; `Confirm` returns to S2 and `Cancel` returns to S9.

## ID contract for steps 2 and 3

`S1, S2, S3, E1, S4, S5, S6, S7, S8` are the only screen IDs. All prompts and components must use these exact IDs. `E1` is the only error; `S6`, `S7` and `S8` are edge-case states and there are no `E2`, `E3` or `E4`.

The wireframes also use `S9 Marked users`, `S10 All selected` and `S11 Delete confirmation` for the bulk-selection flow; these three IDs were added after the original ID contract and leave `S1–S8` unchanged.
