# 1-story.md · Story 01 — Club owner's first login

## Story

As a club owner, I want to log in for the first time using a one-time link sent to my email inbox, so that I can create my club and start managing it without a password I do not have yet.

## Prerequisites

- The person does not have an account in the app yet.
- The app knows the club brand (`SportClub`) but not the club's name, description or logo.
- The Terms & Conditions exist and can be accepted during the request.
- The one-time link is valid for 24 hours and can be opened on the same device where the request was made.

## Screens of the happy path (S)

| ID | Name | Function | Controls that navigate |
|---|---|---|---|
| **S1** | Request link | Ask for an email and accept the terms to receive a one-time link. | `Send link` → S2. `Terms & Conditions` → opens the terms text (out of scope here). |
| **S2** | Enter password | Set/enter the password after opening the link from the inbox. | `Continue` → S3. |
| **S3** | Choose role | Pick the role that describes the user (`Owner` is the relevant one for this story). | Role options → select one; `Continue` → S4. |
| **S4** | Create club | Give the club a name, a description and an optional logo. | `Create club` → S5. `Pick an image from your gallery` → system gallery (out of scope). |
| **S5** | Dashboard | Show the club's news and the main navigation after the first login. | News card → detail (out of scope). Bottom tabs → their section. Menu → side panel (out of scope). |

## Errors and edge cases (E)

| ID | Name | Trigger | Result / navigation |
|---|---|---|---|
| **E1** | Invalid link request | Empty or malformed email, or terms not accepted. | Inline messages next to the field and the checkbox; `Send link` stays on E1 until corrected, then → S2. |
| **E2** | Password too short | Password shorter than 20 characters. | Inline message under the field; `Continue` stays on E2 until corrected, then → S3. |
| **E4** | Missing club name | `Create club` pressed with an empty club name. | Inline message under the field; `Create club` stays on E4 until corrected, then → S5. |

Only the error states that appear in the reference are listed; no extra screens are invented. The former `E3` is now `E4` because `S3` is the role screen and `S4` the club form; the wireframes, prompts and app use these IDs.

## Out of scope

- Actually sending, storing or validating the email link on a server (there is no backend).
- The content of the Terms & Conditions and the gallery picker.
- Password recovery for existing users (different story).
- News detail, notifications, profile and side panel: they are only entry points from S5.

## Acceptance criteria

1. **Given** an empty email and terms not accepted, **when** the owner presses `Send link`, **then** they stay on E1 and see one message per problem, next to the control that caused it.
2. **Given** a valid email and accepted terms, **when** the owner presses `Send link`, **then** they see S2 with the "one-time link sent to your email" context.
3. **Given** a password of 19 characters, **when** the owner presses `Continue`, **then** they stay on E2 and see the minimum-length message.
4. **Given** a valid password, **when** the owner presses `Continue`, **then** they see S3 with the five roles (Regular user, Athlete, Staff, Coach, Owner).
5. **Given** `Owner` is selected on S3, **when** the owner presses `Continue`, **then** they see S4 with the club name, description and logo fields.
6. **Given** an empty club name on S4, **when** the owner presses `Create club`, **then** they stay on E4 and see "Club name is required.".
7. **Given** a filled club name, **when** the owner presses `Create club`, **then** they see S5 with three news cards, five carousel dots (the first active) and the four bottom tabs with Dashboard active.

## ID contract for steps 2 and 3

`S1, S2, S3, S4, S5, E1, E2, E4` are the only screen IDs. The wireframes, the prompts and the React components must use exactly these IDs: `S3` is **Choose role**, `S4` is **Create club**, `E4` is **Missing club name** and there is no `E3`.
