# SDEV2171 – Sleep Tracker

**Student:** Sony Sunny  
**Course:** SDEV2171 – Mobile Application Development

## Project Overview

Sleep Tracker is a mobile application developed using React Native, Expo, and TypeScript. The application allows users to record sleep information, review sleep history, and analyze their sleep patterns.

The project has been developed incrementally through Assignments 1, 2, 3, and 4, covering mobile application development, backend integration, user authentication, and device hardware integration.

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

### Assignment 4 – Device Hardware Integration and Final App Polish

- Accelerometer integration using Expo Sensors
- Bedtime Motion Check screen
- Real-time X, Y, and Z acceleration readings
- Movement intensity classification (Low, Moderate, and High)
- Manual and automatic sampling termination
- Hardware availability and permission handling
- Sensor subscription and timer cleanup
- Foreground-only motion data collection
- Authenticated navigation for the hardware feature
- Hardware limitations and privacy considerations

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
- Expo Sensors

## Project Structure

- `sleep-tracker/` – Mobile application source code
- `Assignment-3/backend/` – Authentication and sleep entry backend
- `Assignment-3/` – Assignment 3 specifications, rubric and reflection
- `Assignment_4/` – Assignment 4 specifications, rubric and reflection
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


## Device Hardware Integration

### Bedtime Motion Check

The Bedtime Motion Check feature uses the device's accelerometer to provide additional movement context before bedtime.

Authenticated users can:

- Start and stop motion sampling.
- View real-time X, Y, and Z acceleration readings.
- View the number of collected samples.
- Receive a movement intensity classification.
- View the calculated average movement deviation.

### Sampling Configuration

| Parameter | Value |
|---|---|
| Hardware | Accelerometer |
| Library | Expo Sensors |
| Sampling interval | 100 ms |
| Sampling frequency | Approximately 10 Hz |
| Maximum sampling duration | 10 seconds |
| Measurement unit | g |
| Data storage | Temporary local memory |

### Movement Classification

| Average movement deviation | Classification |
|---|---|
| Below 0.05 g | Low |
| 0.05 g to below 0.20 g | Moderate |
| 0.20 g and above | High |

### Permission Handling and Privacy

The application checks motion permissions and hardware availability before collecting sensor data. Appropriate
error messages are displayed if the sensor is unavailable or permission is denied.

Sampling stops when the user navigates away from the screen or minimizes the application. Motion data is not permanently
stored or uploaded to the backend.

### Limitations

The accelerometer measures device movement rather than actual user activity. The movement classification thresholds
are application-defined and are not scientifically validated.

This feature provides additional bedtime movement context and does not measure sleep quality, detect sleep stages,
or diagnose sleep disorders.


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

### Assignment 4

- [Specifications](./Assignment_4/SPECS.md)
- [Rubric](./Assignment_4/RUBRIC.md)
- [Completed Reflection](./Assignment_4/REFLEC.md)

## Screenshots

Application screenshots demonstrating backend integration and sleep entry functionality are available in the [screenshots folder](./screenshots/).

## Submission

All application source code, documentation, reflection responses, and screenshots are maintained in this GitHub repository using incremental Git commits.
