# Onboarding Redesign: Frontend Requirements

| Item | Detail |
| :---- | :---- |
| Product | Market Watch |
| Owner | Koyejo Adinlewa, Finicky Technologies Ltd |
| Version | 0.1, draft for approval |
| Date | 30 November 2026 |
| Audience | Frontend developer (market-watch-ui) |
| Companion | Onboarding Redesign: Backend Requirements (separate document, same contract in section 8\) |

## 1\. About this document

This document describes what the interface must do for the new onboarding flow, and why. It says what must be true. How you build it is your call, within the architecture rules in section 7\.

The backend is built in parallel. Section 8 (the API contract) is the agreement with the backend developer, so you can build and test against mocks from day one. If you need a contract to change, tell the backend developer and update both documents.

## 2\. Background and goals

Today a new user fills in one page with six fields before seeing anything of the product. The new flow splits platform users into student and regular users and asks for one thing per screen, and a person who leaves can come back and continue where they stopped.

### Goals

- A signup screen that asks only for email and password, with consent on the same screen.  
- An email verification process that signs the user in after a successful verification.  
- Separate onboarding and user paths for student and regular users that each collect the right information.  
- Name and phone collected last.  
- A clean resume: closing the app mid-way and returning lands the person on the right screen.

### Non-goals (for this release)

- Student perks.  
- Phone number verification.  
- Re-accepting updated terms in future.  
- Changing user type after onboarding.  
- The payment flow and the plan details. They come from the subscription work.

## 3\. The new journey

| Step | Screen | What is saved |
| :---- | :---- | :---- |
| 1 | Sign up | Account (email & password) with user agreement to terms, acknowledgement of privacy and age confirmation (above 18\) |
| 2 | Check your email | Nothing |
| 3 | Link opened, email confirmed | Session starts |
| 4 | Who are you? | Student or regular |
| 5a | Student details | Date of birth, school, hostel/residence name, name of nearest market |
| 5b | Home address (regular) | Address, using the current form |
| 6 | Your details | First name, last name, phone, optional username |
| 7 | Choose a plan | Nothing in this release |

Between steps 6 and 7 the app asks the backend to complete onboarding. The plan screen is an offer, not a gate. Leaving it means staying on Free.

## 4\. Decisions already made

| Decision | Reason |
| :---- | :---- |
| Consent moves to the signup screen. | We must not collect an email and password before the person has agreed. |
| The tick box also confirms the person is 18 or older. | This covers all users without collecting a date of birth from everyone. |
| The verification link signs the person in. | Later steps need a signed-in user, and clicking the link proves they own the mailbox. |
| `type` means student or regular. | A student's shopping context is different from a household's. |
| Minimum age for students is 18\. | Legal position of the product owner. |
| A student's residence is stored as a normal home address. | Everything that depends on a home address keeps working. |
| The plan step comes last and never blocks. | People should see value before being asked to pay. |
| Onboarding state and full user state are kept separate. | They are two different concerns, and mixing them leaks half-finished data into the rest of the app. |

## 5\. Rules the interface must follow

- **R1. Who sees onboarding.** Only consumer accounts (role CONTRIBUTOR). Staff and admin accounts never see it.  
- **R2. One thing per screen.** Do not combine steps.  
- **R3. Consent wording.** There are 3 signup tick boxes and they are all unticked by default. The first one reads: "I confirm I am 18 or older”, the second one reads, “I agree to the Market Watch Terms of Use” and the third one reads “I acknowledge the Market Watch Privacy Policy." The Terms of Use and Privacy Policy are links that open in a new tab, so the form is not lost. Counsel will confirm the final wording.  
- **R4. Age.** A student must be 18 or older. Check this on the device for a quick message, but the backend decides. Date of birth is asked only on the student screen.  
- **R5. Student residence.** The residence name the student types becomes their home address. The student never types a state, LGA or city. Those come from the school.  
- **R6. Finished means finished.** Once onboarding is complete, the onboarding screens cannot be opened again.  
- **R7. Passwords.** Never keep the password in any store after the signup request is sent.

## 6\. Screen requirements

All screens are mobile-first, usable one-handed and on slow connections. Every submit button shows a loading state and is disabled while a request is running, so nothing is sent twice. All error messages are in plain English. They say what happened and what to do, and they never show raw server messages.

### Screen 1: Sign up

| Item | Requirement |
| :---- | :---- |
| Heading | "Create your account" |
| Sub-heading | "See what food costs before you leave for the market" |
| Email | Required, valid email, trimmed and lower-cased |
| Password | Required, at least 8 characters with one uppercase letter, one number and one symbol. Show/hide toggle. Show the rules as the person types. |
| Tick boxes | Unticked, wording in rule R3, required |
| Button | "Create account", enabled only when valid and ticked |
| Link | "Already have an account? Log in" |

Errors:

- 409: "An account with this email already exists. Log in instead."  
- Network failure: "We couldn't reach the server. Check your connection and try again."

On success, go to screen 2 with the email.

### Screen 2: Check your email

| Item | Requirement |
| :---- | :---- |
| Heading | "Check your email" |
| Body | "We sent a link to {email}. Open it on this phone or computer to continue. Can't find it? Check your spam folder." |
| Resend | "Resend email", disabled for 60 seconds after each send, with a visible countdown. On a 429 response, show "Please wait a moment before trying again." |
| Wrong email | "Wrong email? Start again" returns to screen 1 with the email filled in |

- The email shown is the email address the person typed, not a postal address.  
- Remember the email for the tab session so a reload does not break this screen. Never store the password.  
- The link may be opened on a different device. The original screen simply stays here, and the person continues where they opened the link.

### Screen 3: Opening the link

- The link opens a page that reads the token, then immediately removes it from the address bar so it is not left in browser history.  
- It shows "Confirming your email…" while the verify request runs.  
- On success, start the session and go to the person's next step (section 7).  
- If the link has expired: "This link has expired. Enter your email and we'll send a new one." (an email field plus Resend button).  
- If the link was already used: "This link has already been used. Log in to continue."  
- If the link is invalid: "This link isn't valid. Request a new one."

### Screen 4: Who are you?

| Item | Requirement |
| :---- | :---- |
| Heading | "Tell us about you" |
| Choice A | "I shop for myself or my household" |
| Choice B | "I'm a student" with the subtext "Enrolled at a Nigerian university, polytechnic or college" |
| Button | "Continue", enabled once a choice is made |

Save when the person continues. If the saved choice has not changed, skip the call.

- Back is allowed until onboarding is complete. Switching from student to regular is allowed and discards student answers, so tell the person their student details will be removed.  
- A legacy user who already has a home address and chooses student will have it replaced. Show a one-line warning before saving the student screen.

### Screen 5a: Student details

| Field | Requirement |
| :---- | :---- |
| Date of birth | Required. A native date picker is fine that does not allow selecting a date earlier than a valid 18 year old’s date. Helper text: "You must be 18 or older." |
| <!-- gdoc_comment_begin: c1 -->School<!-- gdoc_comment_end: c1 --> | Required. Leave as free text for now. Free text input |
| Residence name | Required, 2 to 200 characters. Placeholder "For example, Abuja Hostel". |
| Nearest market | Becomes available once a school is chosen. Free text input |

Under 18: "You must be 18 or older to join as a student."

- On success, go to the next step. Do not ask for consent here. It was given at signup.

### Screen 5b: Home address (regular users)

- Use the current address form and its cascading state, LGA and ward selects. It moves into the onboarding flow unchanged.  
- The terms and privacy acknowledgement no longer appears here. It happens at signup.

### Screen 6: Your details

| Field | Requirement |
| :---- | :---- |
| First name | Required, 2 to 40 characters |
| Middle name | Optional, 2 to 40 characters |
| Last name | Required, 2 to 40 characters |
| Phone number | Required, a Nigerian mobile number, for example 08012345678 |

- On submit: save the profile, then ask the backend to complete onboarding. If the backend answers that something is missing, send the person to that step.  
- Phone already in use: "This phone number is already linked to another account."  
- The wording that tells people why we collect the phone number is still to be agreed (see open question 3). Leave room for one line of helper text.

### Screen 7: Choose a plan

- Shown once, right after onboarding completes. It appears only when subscriptions are switched on. If they are off, go straight to the home screen.  
- Three plan cards: Free, Personal and Home. Free is the default and is always visible, with a "Continue with Free" button.  
- Choosing a paid plan starts the payment flow, which is outside this document. Cancelling or failing payment returns the person to this screen.  
- Plan details and prices come from the subscription work.

### Review terms screen (existing users only)

- Shown only to existing users who have no consent on record.  
- Shows the same tick box wording as screen 1, and a "Continue" button. It saves consent and moves on.

## 7\. State and routing requirements

### Architecture rules

- **Onboarding is its own domain.** It uses the public APIs of the `auth` and `user` domains. Neither of those domains depends on onboarding. The Sheriff rules need one new allowance for this.  
- **Two separate states.**  
  - The onboarding state holds a partly filled user, the current next step and the progress of each request. It is provided at the onboarding route, and it is thrown away when onboarding finishes.  
  - The full user state holds the complete user and addresses, as designed earlier. Registration no longer belongs to it.  
- **The partly filled onboarding user** has a nullable `type`, name and phone, plus flags for consent, home address and student profile. It is used only inside onboarding and is not shared. The `UserType` values (STUDENT, REGULAR) are shared, because the full user also carries them.  
- **Handoff.** When onboarding completes, load the full user, reset the onboarding state, then navigate.  
- **Services.** Calls that start a session sit with `auth`. Calls that read or change the user record sit with `user`. Observables, the `{ data: T; message: string }` shape and the shared `ApiServerError` all apply as before.

### Deciding the next screen

The next screen is always the first item below that is still missing:

1. No consent on record: review terms screen.  
2. No type: screen 4\.  
3. Student without a student profile: screen 5a.  
4. Regular user without a home address: screen 5b.  
5. Missing first name, last name or phone: screen 6\.  
6. Nothing missing: ask the backend to complete onboarding, then screen 7 or the home screen.

New users usually enter at step 2 because consent came at signup. Existing users may skip several steps because they already have a name, phone and address.

### Resuming and guarding routes

- After login, after the link is opened, and on any app reload while signed in, the app must know whether onboarding is complete. Login and verify responses carry it, and a reload reads the snapshot.  
- If onboarding is not complete, every app route redirects to the next screen. Allowed exceptions are the onboarding screens, logout and the Terms and Privacy pages.  
- If onboarding is complete, the onboarding screens redirect to the home screen.  
- Staff and admin accounts skip all of this (rule R1).

## 8\. API contract

Every response uses the existing envelope (`success`, `statusCode`, `message`, `data`, `timestamp`). The tables describe `data`. Build against mocks until the backend is ready.

| Endpoint | Request | Response data | Typical errors |
| :---- | :---- | :---- | :---- |
| `POST /api/v1/identity/users` | `{ email, password, acceptedTerms: true }` | `{ id, status, createdAt }` | 400 invalid input. 409 email belongs to a verified account. |
| Verify email (existing endpoint, shape to be confirmed) | The token from the link | What login returns today (tokens, `userId`, `status`), plus `onboardingCompletedAt` | Distinct errors for invalid, expired and already-used tokens |
| `POST /api/v1/identity/users/verification-email` | `{ email }` | `{ message }`, always success | 429 too many requests |
| `GET /api/v1/identity/users/:userId` | None | Onboarding snapshot (below) | 401, 403, 404 |
| `POST /api/v1/identity/users/:userId/consents` | `{ acceptedTerms: true }` | `{ acceptedAt }` | 400 |
| `PATCH /api/v1/identity/users/:userId/type` | `{ type: "STUDENT" or "REGULAR" }` | `{ type, updatedAt }` | 409 onboarding already complete |
| `PUT /api/v1/identity/users/:userId/student-profile` | `{ dateOfBirth: "YYYY-MM-DD", institutionId, residenceName, nearestShoppingLocationId }` | `{ addressId, updatedAt }` | 400 invalid or under 18\. 404 unknown school or market. 409 user is not a student. |
| `POST /api/v1/identity/users/:userId/addresses` | Existing contract, unchanged | Existing, unchanged | As today |
| `PATCH /api/v1/identity/users/:userId/profile` | `{ firstName, middleName?, lastName, phoneNumber }` | `{ updatedAt }` | 400 invalid. 409 phone already in use. |
| `POST /api/v1/identity/users/:userId/onboarding/complete` | None | `{ onboardingCompletedAt }` | 422 with a list of what is missing, such as `["type", "address"]` |
| `GET /api/v1/institutions?search=` | None | List of `{ id, name, state, localGovernment, city }`, up to 50 matches | 401 |
| `GET /api/v1/shopping-locations?state=&localGovernment=` | None | List of `{ id, name, type, localGovernment, city }`, same-LGA first | 401 |

Notes:

- `nearestShoppingLocationId` may be `null` when no markets are listed for the school.  
- Login also returns `onboardingCompletedAt`.  
- The date of birth is a plain date, without a time or time zone.

Onboarding snapshot (`GET /api/v1/identity/users/:userId`):

```json
{
  "id": "0190example",
  "email": "ada@example.com",
  "role": "CONTRIBUTOR",
  "status": "ACTIVE",
  "type": null,
  "firstName": null,
  "middleName": null,
  "lastName": null,
  "phoneNumber": null,
  "onboardingCompletedAt": null,
  "onboarding": {
    "hasConsent": true,
    "hasHomeAddress": false,
    "hasStudentProfile": false
  }
}
```

`role` shows the `RoleKey` value.

## 9\. Error and edge-case handling

- **Offline or slow network.** Keep what the person typed, show a retry message, and never lose a half-filled form on failure.  
- **Session expired mid-way.** Send the person to login. After login, resume at the next step.  
- **Back button.** Allowed on all onboarding screens until completion, and never loses saved data.  
- **Double taps.** Buttons are disabled while a request runs.  
- **Backend says something is missing on completion.** Route to the step named in the response.  
- **Unexpected errors.** Show a friendly message and a retry. Never show stack traces or raw server text.

## 10\. Rollout and migration of existing users

- Existing consumer users have a name and phone but no type and no consent record. On their next login the guard sends them through the review terms screen and screen 4, then (for students) screen 5a or (for regular users, if they have no address) screen 5b. They skip any step they already have the data for.  
- The plan step is controlled by a single switch. Off means skip it.  
- No data in the browser needs migrating.

## 11\. Suggested delivery order

1. Types, services with mocked contracts, the onboarding state and the next-step logic.  
2. Screens 1 to 3 and the route guard. This can be tested end to end with the backend as soon as registration and verify are ready.  
3. Screens 4 and 6, then the review terms screen.  
4. Screens 5a and 5b.  
5. Screen 7 and the plan switch.

## 12\. Acceptance criteria

1. Given the signup screen, when the box is unticked, then the button is disabled.  
2. Given a successful signup, when the response arrives, then screen 2 shows the email just typed.  
3. Given screen 2, when Resend is tapped, then it is disabled for 60 seconds with a countdown.  
4. Given a valid link, when it is opened, then a session starts, the token disappears from the address bar and the person lands on their next step.  
5. Given an expired link, when it is opened, then the person can request a new one without leaving the page.  
6. Given a used link, when it is opened, then the person is told to log in.  
7. Given a new user on screen 4, when they choose student and continue, then screen 5a opens. When they choose regular, then screen 5b opens.  
8. Given the student form, when the date of birth makes the person under 18, then the message appears and nothing is submitted.  
9. Given a school chosen, when the market list loads, then it shows only markets for that school's state, with the same LGA first.  
10. Given no markets for a school, when the student continues, then the form still submits.  
11. Given screen 6 completed, when the backend completes onboarding, then the full user is loaded, the onboarding state is cleared and the plan screen (or home) opens.  
12. Given a user who closes the app after screen 4, when they return, then they land on screen 5a or 5b.  
13. Given an existing user with a name and phone, when they log in, then they see only the review terms screen and screen 4, plus an address step if they have no address.  
14. Given a completed user, when they open an onboarding URL, then they are sent home.  
15. Given a staff account, when it logs in, then it goes straight to its normal screen.  
16. Given subscriptions switched off, when onboarding completes, then the plan screen is skipped.

## 13\. Open questions

| \# | Question | Default until answered |
| :---- | :---- | :---- |
| 1 | What is the exact route and shape of the existing verify-email link? | Frontend developer confirms with the backend developer |
| 2 | What if a school has no listed markets? | The market field is optional only in that case |
| 3 | What should we tell people the phone number is for? | Leave space for one line of helper text. Copy to be agreed. |
| 4 | Counsel to confirm the tick-box wording | Use the wording in rule R3 |
| 5 | What are the plan names, features and prices? | Placeholder cards until the subscription work lands |
| 6 | A nearest market in another state is allowed by the backend. A school near a state border may need it. | The picker shows the school's state only |

## 14\. Glossary

| Term | Meaning |
| :---- | :---- |
| Shopping location | A place to shop: a market, supermarket, mall and so on. Curated by admins. |
| Market list | A shopping list for one trip to a shopping location. It is not a list of markets. |
| Onboarding | The steps from signup to first use of the app. It finishes when the backend completes it. |
| HOME address | The address where a user lives. One per free user. |
| Session | The tokens that keep a user signed in. |
