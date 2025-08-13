# TodoApp

A full-stack Todo application built with **React Native (Expo)** for the frontend and **Node.js/Express** with **PostgreSQL** for the backend..

---

## Featuress

- User authentication (signup & login)
- Onboarding screens
- Category selection and creation
- Add, view, and manage tasks by category
- Calendar, Focus, and Profile tabs
- Modern UI with Expo Router

---

## Project Structure

```
Todoapp/
  app/                # React Native (Expo) app source
    (auth)/           # Authentication screens
    (tabs)/           # Main tab screens (Tasks, Calendar, Focus, Profile)
    category/         # Category selection and creation
    onboarding/       # Onboarding screens
    ...
  assets/             # Images and fonts
  components/         # Reusable components
  constants/          # App constants (e.g. API endpoints)
  backend/            # Node.js/Express backend
    database/         # Database connection
    functions/        # API route handlers
    ...
```

---

## Getting Started

### 1. **Backend**

- Install dependencies:
  ```bash
  cd backend
  npm install
  ```
- Set up your PostgreSQL database using `database-schema.sql` and `db-seed.sql`.
- Start the backend server:
  ```bash
  node index.js
  ```
- The backend runs on `http://localhost:3000` by default.

### 2. **Frontend (Expo App)**

- Install dependencies:
  ```bash
  cd ..
  npm install
  ```
- Start the Expo app:
  ```bash
  npx expo start
  ```
- Update `constants/endpoint.ts` with your backend IP if running on a device.

---

## Environment Variables

- Place any sensitive keys (e.g. database credentials) in a `.env` file (not committed).

---

## Database

- PostgreSQL schema and seed data are in `backend/database-schema.sql` and `backend/db-seed.sql`.

---

## Contributing

Pull requests are welcome! For major changes, please open an issue first.

---