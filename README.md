# SDEV2171 – Sleep Tracker

**Student:** Sony Sunny  
**Course:** SDEV2171 – Mobile Application Development

## Project Overview

Sleep Tracker is a mobile application developed using React Native, Expo, and TypeScript. The application allows users to record sleep information, review sleep history, and analyze their sleep patterns.

The project has been developed incrementally through Assignments 1, 2, and 3.

## Assignment Progress

### Assignment 1 – Mobile App Setup and Core UI

- Expo project setup
- Home dashboard
- Sleep Log Entry screen
- Sleep Statistics screen
- Application navigation
- Reusable UI components

### Assignment 2 – Forms, State Management and Backend Integration

- Sleep entry form validation
- Backend data retrieval
- Sleep Log History screen
- Dynamic sleep statistics
- Loading and error handling

### Assignment 3 – User Authentication and Web Service Integration

- User registration and login
- JWT-based authentication
- Secure session persistence using Expo SecureStore
- Protected navigation and logout
- Authenticated GET and POST requests
- Shared authentication and sleep entry state using React Context
- Automatic UI updates after creating sleep entries
- Dynamic Home dashboard
- Session restoration timeout and network error handling

## Technologies Used

- React Native
- Expo
- Expo Router
- TypeScript
- React Context
- Expo SecureStore
- Node.js
- Express.js
- JSON Web Token (JWT)

## Project Structure

- `sleep-tracker/` – Mobile application source code
- `Assignment-3/backend/` – Authentication and sleep entry backend
- `Assignment-3/` – Assignment 3 specifications, rubric and reflection
- `screenshots/` – Application screenshots

## Getting Started

### Prerequisites

- Node.js and npm
- Android Studio and Android emulator
- Expo Go

### 1. Clone the Repository

```bash
git clone https://github.com/ssunny5/SDEV2171-Assignment1-Sony-Sunny.git
cd SDEV2171-Assignment1-Sony-Sunny
```

### 2. Start the Backend

Open a terminal from the repository root.

```bash
cd Assignment-3/backend
npm ci
```

The backend includes a preconfigured .env file for local development. If it is missing, create it using the provided .env.example file as a template.

Example development configuration:

```env
PORT=4000
JWT_SECRET=local-development-secret
JWT_EXPIRES_IN=1h
```

Start the backend:

```bash
npm run dev
```

The backend will be available at:

```text
http://localhost:4000
```

Keep the backend terminal running while using the mobile application.

### 3. Start the Mobile Application

Open a separate terminal from the repository root.

```bash
cd sleep-tracker
npm ci
npx expo start
```

Press `a` to launch the application on the Android emulator.

### 4. Backend API Configuration

The application uses the API base URL defined in:

```text
sleep-tracker/src/constants/api.ts
```

The default configuration is for the Android emulator:

```typescript
export const API_BASE_URL = "http://10.0.2.2:4000";
```

For other platforms, update the API base URL as appropriate:

| Platform | Backend URL |
|---|---|
| Android Emulator | http://10.0.2.2:4000 |
| iOS Simulator | http://localhost:4000 |
| Physical Device | http://HOST_IP:4000 |

For physical device testing, replace `HOST_IP` with the development computer's local network IP address.

## Test Account

The provided backend includes a seeded account for testing.

| Field | Value |
|---|---|
| Email | student1@example.com |
| Password | Password123! |

Users can also register a new account through the application.

## Backend Endpoints

| Method | Endpoint | Authentication Required |
|---|---|---|
| POST | `/auth/register` | No |
| POST | `/auth/login` | No |
| GET | `/auth/me` | Yes |
| GET | `/sleep-entries` | Yes |
| POST | `/sleep-entries` | Yes |

## Code Verification

Run the following commands from the `sleep-tracker` directory:

```bash
npx tsc --noEmit
npx expo lint
```

## Assignment Materials

### Assignment 1

- [Specifications](./Assignment1-Specifications.md)
- [Rubric](./RUBRIC.md)

### Assignment 3

- [Specifications](./Assignment-3/SPECS.md)
- [Rubric](./Assignment-3/RUBRIC.md)
- [Backend Documentation](./Assignment-3/BACKEND.md)
- [Completed Reflection](./Assignment-3/REFLEC.md)

## Screenshots

Application screenshots demonstrating backend integration and sleep entry functionality are available in the [screenshots folder](./screenshots/).

## Submission

All application source code, documentation, reflection responses, and screenshots are maintained in this GitHub repository using incremental Git commits.
