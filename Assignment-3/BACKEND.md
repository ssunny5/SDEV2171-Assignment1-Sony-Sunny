# Assignment 03 Auth Backend

## Purpose
This project is a local Node.js + Express backend for teaching authentication and protected API access.

It is intentionally simple:
- local development only
- JSON file persistence (no database)
- JWT access tokens only (no refresh token flow)
- no email workflows, social login, or forgot-password flow

## Tech Stack
- Node.js
- Express
- JavaScript (no TypeScript)
- bcrypt (password hashing)
- jsonwebtoken (JWT)
- dotenv
- cors
- nodemon (development)

## Project Structure
```text
backend/
├── package.json
├── .env.example
├── .gitignore
├── README.md
└── src/
    ├── app.js
    ├── server.js
    ├── config/
    │   └── env.js
    ├── middleware/
    │   ├── auth.js
    │   ├── errorHandler.js
    │   └── notFound.js
    ├── routes/
    │   ├── authRoutes.js
    │   └── recordRoutes.js
    ├── controllers/
    │   ├── authController.js
    │   └── recordController.js
    ├── utils/
    │   ├── db.js
    │   ├── jwt.js
    │   └── validators.js
    └── data/
        └── db.json
```

## Setup
1. Open a terminal in this folder:
   ```bash
   cd assignments/1261/assignment-03/backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` from `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Start development server:
   ```bash
   npm run dev
   ```

For production-style run (still local course use):
```bash
npm start
```

## Environment Variables
Use a `.env` file with:
- `PORT` (default in example: `4000`)
- `JWT_SECRET` (set to your own long random string)
- `JWT_EXPIRES_IN` (example: `1h`)

Example from `.env.example`:
```env
PORT=4000
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=1h
```

## Seed Data
Seed data lives in `src/data/db.json`.

Seeded user credentials:
- Email: `student1@example.com`
- Password: `Password123!`

This file also includes sample sleep entries owned by that seeded user.

## How Authentication Works (High Level)
1. User registers (`POST /auth/register`) or logs in (`POST /auth/login`).
2. API validates input and checks credentials.
3. Passwords are hashed with bcrypt before storage.
4. API returns a JWT access token and a safe user object.
5. Client sends token in `Authorization` header for protected routes.
6. Auth middleware verifies token and attaches user payload to the request.

## Authorization Header Format
Use this header on protected routes:
```http
Authorization: Bearer <token>
```

If the header is missing, malformed, expired, or invalid, the server returns `401`.

## API Endpoints
### Health
- `GET /`

### Public Auth
- `POST /auth/register`
  - body: `{ "name": string, "email": string, "password": string }`
- `POST /auth/login`
  - body: `{ "email": string, "password": string }`

### Protected Auth
- `GET /auth/me`

### Protected Sleep Entries
- `GET /sleep-entries`
- `POST /sleep-entries`
  - body: `{ "date": "YYYY-MM-DD", "bedTime": "HH:MM", "wakeTime": "HH:MM", "quality": 1-5 }`
- `PUT /sleep-entries/:id`
  - body: `{ "date": "YYYY-MM-DD", "bedTime": "HH:MM", "wakeTime": "HH:MM", "quality": 1-5 }`
- `DELETE /sleep-entries/:id`

Behaviour notes:
- users can only read/update/delete their own sleep entries
- unauthorized access to another user record returns `404` for consistency
- sleep entry shape is: `id`, `userId`, `date`, `bedTime`, `wakeTime`, `quality`
- auth responses include: `message`, `token`, `user`
- `passwordHash` is never returned in API responses

## Expo / React Native Local Networking Notes
When connecting from Expo or React Native:
- Android emulator usually needs `http://10.0.2.2:<port>`
- iOS simulator can usually use `http://localhost:<port>`
- Physical devices should use your computer's LAN IP, for example `http://192.168.x.x:<port>`

Also ensure phone/device and development machine are on the same network.

## Disclaimer
This backend is for instructional use in a local classroom/lab context. It is not production-ready and omits many features and hardening steps required for real deployments.
