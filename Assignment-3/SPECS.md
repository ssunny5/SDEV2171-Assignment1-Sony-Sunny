# Assignment 3: User Authentication and Web Service Integration

## Overview

This assignment **extends the Sleep Tracker application from Assignment 2**.

In Assignment 2, you implemented validated form behaviour, fetched remote data, and displayed statistics from backend data. In this assignment, you will extend that work by adding **user authentication, persisted sessions, and authenticated API access**.

Your application will now support:

- public user registration
- user login
- optionally persisted authenticated sessions
- protected API access using a JWT access token
- persistence of newly created sleep entries through the authenticated backend

The goal of this assignment is to transition the application from a partially connected prototype into an application that can manage **authenticated users and protected resources**.

## Scope and Boundaries

This assignment assesses content from:

- **Module 4: State Management Patterns and Feature Extension**
- **Module 5: Authentication and Secure Web Services**

This assignment builds directly on your previous work.

You **must continue using the application you created in Assignments 1 and 2**. Do not start a new project unless instructed to do so.

### Out of Scope

Do **not** include the following:

- social login providers
- forgot-password workflows
- email verification
- refresh-token flows
- device hardware features
- editing or deleting existing sleep entries
- role-based authorization
- third-party state libraries unless explicitly demonstrated in class

## Learning Outcomes Assessed

This assignment assesses the following course outcomes:

- **CO2:** Write and evaluate mobile application code
- **CO3:** Integrate advanced features such as state management, authentication, and web services into mobile applications

This scope aligns with the official course outcome for implementing a login system, consuming RESTful APIs, and managing user sessions securely.

## Existing Application Requirements

Your application must retain and continue to support the previously implemented work where appropriate, including:

- Home screen
- Sleep Log Entry screen
- Sleep Log List screen
- Sleep Statistics screen
- Navigation between screens

Previously completed functionality should continue to work unless it is intentionally replaced by an authenticated version of the same feature.

## What You Will Build

You will extend your existing Sleep Tracker so that users can:

1. Register a new account
2. Log in with an existing account
3. Persist their authenticated session across app restarts
4. Access protected sleep entry data from the backend and create new authenticated sleep entries
5. Log out and return to the unauthenticated state

## Minimum Required Implementation (Pass Standard)

To meet the requirements of this assignment, your application must demonstrate the following at minimum:

- A user can **register** or **log in** and then **log out**
- A protected request is made using `Authorization: Bearer <token>`
- The app can **fetch sleep entries** from `GET /sleep-entries`
- The app can **create a new sleep entry** using `POST /sleep-entries`
- Fetched entries are stored in **shared state** and rendered in the UI
- After creating a new entry, the shared state is **updated without requiring an immediate re-fetch**

This assignment focuses on demonstrating **authenticated API access and shared state management**, not building a full production authentication system.

## Backend Overview

**For a detailed breakdown of the provided backend, read [backend/README.md](backend/README.md).**

The backend provided for this assignment supports:

### Public Authentication Endpoints
- `POST /auth/register`
- `POST /auth/login`

### Protected Authentication Endpoint
- `GET /auth/me`

### Protected Sleep Entry Endpoint
- `GET /sleep-entries`
- `POST /sleep-entries`

Auth responses include:
- `message`
- `token`
- `user`

Protected requests must send the token using:

```http
Authorization: Bearer <token>
```

If the header is missing, malformed, expired, or invalid, the backend returns `401`.

## Networking Notes

When connecting to the local backend from React Native or Expo:

- **Android emulator** typically needs `http://10.0.2.2:<port>`
- **iOS simulator** can usually use `http://localhost:<port>`
- **Physical devices** should use your computer's LAN IP, such as `http://192.168.x.x:<port>`

Make sure the backend server is running before testing registration, login, or protected requests.

If using Android and HTTP in development, you may also need to allow cleartext traffic in the Android manifest, as was required in Assignment 2.

## Functional Requirements

Your application must meet the following requirements.

### 1. Registration Flow

Your application must include a **registration screen** or registration route.

Users must be able to:

- enter a name
- enter an email address
- enter a password
- submit the registration form

When the form is submitted:

- required fields must be validated
- appropriate error messages must be shown for invalid input
- the app must send a request to `POST /auth/register`
- on success, the user should receive clear confirmation and be placed into an authenticated session

You may choose whether successful registration:
- immediately signs the user in, or
- redirects the user to the login screen using the returned information

If you choose the first option, the user should be treated as authenticated immediately after successful registration.

### 2. Login Flow

Your application must include a **login screen** or login route.

Users must be able to:

- enter an email address
- enter a password
- submit the login form

When the form is submitted:

- required fields must be validated
- appropriate error messages must be shown for invalid input
- the app must send a request to `POST /auth/login`
- on success, the returned token and user information must be stored using the session management approach demonstrated in class

The user must receive clear feedback for:
- successful login
- failed login
- invalid credentials
- server or network errors

### 3. Session Persistence (Recommended, Not Required for Minimum)

Implementing session persistence is recommended but **not required for the minimum assignment requirements**.

If implemented, your application should:

- store the access token using the persistence approach demonstrated in class
- attempt to restore the session on app launch
- optionally validate the session using `GET /auth/me`

If not implemented, users may be required to log in again each time the app starts.

### 4. Authenticated State Management

Your application must implement a shared authentication state so that authenticated API access is possible across the app.

This state should track at minimum:

- whether the user is authenticated
- the current authenticated user
- the current access token
- whether the app is restoring an existing session

This requirement is intentionally broader than Assignment 2. Assignment 3 should use the shared-state approach demonstrated in class to support auth across multiple screens, which fits the course progression from local and screen-level state into authentication and session management.

At minimum, a single shared state structure that stores the authenticated user, token, and sleep entries is sufficient.

### 5. Protected Sleep Entry API Access

Authenticated users must be able to access protected backend resources for sleep entries.

At minimum, your application must:

- send the JWT access token in the `Authorization` header
- request protected sleep entry data from `GET /sleep-entries`
- create a new sleep entry using `POST /sleep-entries`
- display fetched and newly created sleep entries in the application
- handle `401 Unauthorized` responses gracefully

If the backend indicates the token is invalid or expired, the app should:

- clear the authenticated session, or
- redirect the user back to the authentication flow with appropriate feedback

The fetched and newly created sleep entries should be available in the authenticated application area, such as:

- Sleep Log List
- Sleep Statistics
- Home dashboard

At minimum, it is sufficient to demonstrate one successful authenticated GET and one successful authenticated POST request.

### 6. Sleep Entry Persistence and Shared State

This assignment must persist newly created sleep entries through the backend.

At minimum:

- the Sleep Log Entry screen must submit new entries to the protected `POST /sleep-entries` endpoint
- successful submissions must update the application's shared sleep entry state
- the shared sleep entry state must then be used to update other relevant authenticated screens without requiring redundant immediate re-fetches

Your application should use shared state for sleep entries so that:

- data fetched from the backend can be reused across screens
- newly created entries can appear in the appropriate UI after submission
- unnecessary duplicate fetch requests can be reduced

This requirement is intentionally focused on demonstrating the transition from repeated fetch patterns (Assignment 2) to a shared state model. At minimum, updating local shared state after a successful POST request is sufficient.

### 7. Protected App Access and Logout

Your app must distinguish between authenticated and unauthenticated users.

At minimum:

- unauthenticated users must not be routed directly into the protected application area
- authenticated users must be able to access the main application area
- a logout action must be available
- logging out must clear the session from state and persistent storage

After logout, the user should return to the login or authentication flow.

## Data and Response Expectations

### Registration Request
```json
{
  "name": "Student Name",
  "email": "student@example.com",
  "password": "Password123!"
}
```

### Login Request
```json
{
  "email": "student@example.com",
  "password": "Password123!"
}
```

### Example Auth Response
```json
{
  "message": "Login successful",
  "token": "<jwt-token>",
  "user": {
    "id": 1,
    "name": "Student Name",
    "email": "student@example.com"
  }
}
```

### Example Protected Sleep Entry Response
```json
[
  {
    "id": 1,
    "userId": 1,
    "date": "2025-02-10",
    "bedTime": "22:45",
    "wakeTime": "06:30",
    "quality": 4
  }
]
```

## State Management Expectations

Application state must be managed using the shared-state approach demonstrated in class.

For this assignment, students should move beyond isolated screen-level state and implement an auth-aware shared state structure that supports:

- registration and login status
- session restoration
- protected API access
- fetching protected sleep entries
- creating new protected sleep entries
- reusing sleep entry data across authenticated screens
- logout

## Implementation Expectations

This assignment is evaluated by running your application and verifying the following behaviours:

- a user can register or log in
- a user can log out
- protected sleep entry data is fetched successfully after login
- a new sleep entry can be created through the authenticated backend
- protected requests include the bearer token
- shared sleep entry state is updated after creation
- invalid sessions are handled with basic user feedback
- previously implemented screens remain functional where appropriate

## Technical Constraints

- You must continue using **React Native with Expo**
- Only tools and techniques demonstrated in class may be used
- You must use the provided local backend for authentication and protected API access
- You must use the backend endpoints for both reading and creating sleep entries in this assignment
- Do not introduce:
  - social authentication providers
  - external hosted auth services unless instructed to do so
  - device hardware features
  - refresh-token flows

## Validation and Self-Checking

Before submitting, confirm that:

- the application runs successfully
- a user can register using the backend
- a user can log in using the backend
- validation errors appear when auth input is missing or invalid
- a protected request succeeds after login
- a new sleep entry can be submitted to the protected backend successfully
- the `Authorization: Bearer <token>` header is being used correctly
- session persistence works across app reload or restart
- shared sleep entry state updates after a new entry is created
- relevant authenticated screens reflect the updated sleep entry data without unnecessary immediate duplicate fetches
- logout clears the session correctly
- unauthenticated users are prevented from directly using the protected app area
- no runtime errors occur during normal usage

You may be asked to demonstrate and explain your application during review.

## Evaluation Criteria

> Submissions must build and run in order to be graded. A submission that does not build or run may receive a grade of zero.

Evaluation will be based primarily on observable application behaviour during runtime.

| Category | Marks | Description |
|--------|------|-------------|
| Registration and Login Flows | 4 | Registration and login forms function correctly, validate input, and provide clear success/error feedback. |
| Auth State and Session Persistence | 3 | Authenticated state is managed correctly (login, logout, and token handling). Session persistence, if implemented, works correctly and restores the user on app launch. |
| Protected Sleep Entry API Integration | 4 | Protected requests are sent correctly with bearer authentication, protected sleep entries are fetched, and new sleep entries are created successfully through the backend, with results verifiable through application behaviour (entries appear after fetch and after creation). |
| Shared Sleep Entry State Management | 3 | Shared application state is used to manage sleep entries across authenticated screens. After creating a new entry, the UI updates using local state without requiring an immediate re-fetch (i.e., the new entry appears immediately after submission). |
| Protected Navigation and User Access | 1 | Unauthenticated and authenticated flows are separated correctly and logout returns the user to the auth flow. |
| Project Structure and Component Use | 1 | Project structure is clear and logical with appropriate separation of screens, shared state, and reusable components. |
| Reflection | 4 | Reflection demonstrates clear understanding of authentication, state management, and protected API access. |

**Total: 20 marks**

## Tips for Success

- Start by getting registration and login working before adding session persistence.
- Verify the backend endpoints with a REST client before debugging your app.
- Confirm your backend base URL is correct for Android emulator, iOS simulator, or physical device testing.
- Add session restoration only after basic login works.
- Implement shared authentication state before adding protected sleep entry creation.
- Fetch protected sleep entries once into shared state, then update that state after successful entry creation.
- After a successful POST request, update your shared sleep entry state directly instead of immediately re-fetching from the backend.
- Test invalid credentials and expired or missing tokens deliberately.
- Keep authentication state separate from screen-level display state where possible.
- Commit regularly as you complete each milestone.
- Focus on getting one complete end-to-end flow working (login → fetch → create → update UI) before adding advanced features.
